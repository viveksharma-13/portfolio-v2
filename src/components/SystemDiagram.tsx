import type { Diagram, DiagramNode, Side } from "@/content/projects";
import styles from "./SystemDiagram.module.css";

const NODE_W = 150;
const NODE_H = 60;

const LEGEND = [
  { kind: "client", label: "Client / state" },
  { kind: "service", label: "Service" },
  { kind: "queue", label: "Queue" },
  { kind: "store", label: "Store" },
  { kind: "external", label: "External" },
] as const;

type Point = [number, number];

function anchor(n: DiagramNode, side: Side): Point {
  const w = n.w ?? NODE_W;
  const h = n.h ?? NODE_H;
  switch (side) {
    case "t":
      return [n.x + w / 2, n.y];
    case "b":
      return [n.x + w / 2, n.y + h];
    case "l":
      return [n.x, n.y + h / 2];
    case "r":
      return [n.x + w, n.y + h / 2];
  }
}

const horizontal = (s: Side) => s === "l" || s === "r";

/** Orthogonal elbow routing between two anchors. */
function route(a: Point, b: Point, fromSide: Side, toSide: Side): Point[] {
  const [ax, ay] = a;
  const [bx, by] = b;
  if (horizontal(fromSide) && horizontal(toSide)) {
    if (ay === by) return [a, b];
    const mx = Math.round((ax + bx) / 2);
    return [a, [mx, ay], [mx, by], b];
  }
  if (!horizontal(fromSide) && !horizontal(toSide)) {
    if (ax === bx) return [a, b];
    let my = Math.round((ay + by) / 2);
    if (fromSide === "b" && toSide === "b") my = Math.max(ay, by) + 24;
    if (fromSide === "t" && toSide === "t") my = Math.min(ay, by) - 24;
    return [a, [ax, my], [bx, my], b];
  }
  if (horizontal(fromSide)) return [a, [bx, ay], b];
  return [a, [ax, by], b];
}

/** Label sits at the middle of the longest segment. */
function labelPosition(points: Point[]) {
  let best = { len: -1, x: 0, y: 0, vertical: false };
  for (let i = 0; i < points.length - 1; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const len = Math.abs(x2 - x1) + Math.abs(y2 - y1);
    if (len > best.len) best = { len, x: (x1 + x2) / 2, y: (y1 + y2) / 2, vertical: x1 === x2 };
  }
  return best;
}

export function SystemDiagram({ id, diagram, index }: { id: string; diagram: Diagram; index: string }) {
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));
  const figureId = `diagram-${id}`;
  const markerId = `${figureId}-arrow`;
  const markerAccentId = `${figureId}-arrow-accent`;

  // Hovering a node highlights the edges that touch it. Pure CSS (:has), no client JS.
  const hoverCss = diagram.nodes
    .map(
      (n) =>
        `#${figureId}:has([data-node="${n.id}"]:hover) [data-edge~="${n.id}"]{--edge:var(--accent);opacity:1}` +
        `#${figureId}:has([data-node="${n.id}"]:hover) [data-edge~="${n.id}"] path:first-child{marker-end:url(#${markerAccentId})}`,
    )
    .join("");

  return (
    <figure id={figureId} className={styles.figure} aria-labelledby={`${figureId}-caption`}>
      <style>{hoverCss}</style>
      <div className={styles.head}>
        <span className={`label ${styles.figIndex}`}>Fig. {index}</span>
        <figcaption id={`${figureId}-caption`} className={styles.caption}>
          {diagram.title}
        </figcaption>
        <span className={styles.scrollHint} aria-hidden="true">
          Scroll →
        </span>
      </div>

      <div className={styles.scroller} tabIndex={0} role="region" aria-label={`${diagram.title} (diagram, scrolls sideways on small screens)`}>
        <svg
          className={styles.svg}
          viewBox={`0 0 ${diagram.width} ${diagram.height}`}
          role="img"
          aria-label={`Architecture diagram: ${diagram.title}. The steps are listed below.`}
        >
          <defs>
            <marker id={markerId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" className={styles.arrow} />
            </marker>
            <marker id={markerAccentId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" className={styles.arrowAccent} />
            </marker>
          </defs>

          {diagram.groups?.map((g) => (
            <g key={g.label} className={styles.group}>
              <rect x={g.x} y={g.y} width={g.w} height={g.h} rx="10" />
              <text x={g.x + 12} y={g.y + 17}>
                {g.label}
              </text>
            </g>
          ))}

          {diagram.edges.map((e, i) => {
            const from = byId.get(e.from);
            const to = byId.get(e.to);
            if (!from || !to) return null;
            const fromSide = e.fromSide ?? "r";
            const toSide = e.toSide ?? "l";
            const pts = route(anchor(from, fromSide), anchor(to, toSide), fromSide, toSide);
            const d = "M" + pts.map((p) => p.join(" ")).join(" L");
            const lp = e.label ? labelPosition(pts) : null;
            return (
              <g key={`${e.from}-${e.to}`} className={styles.edge} data-edge={`${e.from} ${e.to}`}>
                <path d={d} className={e.dashed ? styles.dashed : undefined} markerEnd={`url(#${markerId})`} />
                <path d={d} pathLength={100} className={styles.signal} style={{ animationDelay: `${i * -0.45}s` }} />
                {lp && (
                  <text
                    x={lp.vertical ? lp.x + 7 : lp.x}
                    y={lp.vertical ? lp.y + 3 : lp.y - 7}
                    textAnchor={lp.vertical ? "start" : "middle"}
                    className={styles.edgeLabel}
                  >
                    {e.label}
                  </text>
                )}
              </g>
            );
          })}

          {diagram.nodes.map((n) => {
            const w = n.w ?? NODE_W;
            const h = n.h ?? NODE_H;
            const cx = n.x + w / 2;
            return (
              <g key={n.id} className={styles.node} data-node={n.id} data-kind={n.kind}>
                <rect x={n.x} y={n.y} width={w} height={h} rx="7" />
                {n.kind === "store" && <path d={`M${n.x + 8} ${n.y + 8} H${n.x + w - 8}`} className={styles.storeLine} />}
                <text x={cx} y={n.sub ? n.y + h / 2 - 3 : n.y + h / 2 + 4} textAnchor="middle" className={styles.nodeLabel}>
                  {n.label}
                </text>
                {n.sub && (
                  <text x={cx} y={n.y + h / 2 + 14} textAnchor="middle" className={styles.nodeSub}>
                    {n.sub}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className={styles.legend} aria-hidden="true">
        {LEGEND.filter((k) => diagram.nodes.some((n) => n.kind === k.kind)).map((k) => (
          <span key={k.kind} data-kind={k.kind}>
            {k.label}
          </span>
        ))}
      </div>

      <ol className={styles.steps} role="list" aria-label="Execution path">
        {diagram.steps.map((s, i) => (
          <li key={i}>
            <span className={styles.stepIndex} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
