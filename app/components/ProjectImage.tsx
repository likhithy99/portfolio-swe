import type { ProjectImage as Img } from "../data/portfolio";

/** Screenshots fill the frame; charts and diagrams are shown whole on a matching background. */
export default function ProjectImage({
  img,
  title,
  eager = false,
  zoom = false,
}: {
  img?: Img;
  title: string;
  eager?: boolean;
  /** in small tiles, zoom diagrams to their middle so the boxes stay readable */
  zoom?: boolean;
}) {
  if (!img) {
    return (
      <div className="w-full h-full flex items-center justify-center p-8" style={{ background: "var(--surface-2)" }}>
        <span className="chrome text-3xl font-semibold uppercase text-center">{title}</span>
      </div>
    );
  }
  const isDiagram = img.src.startsWith("/projects/") && img.fit === "contain" && !/reviews|shap/.test(img.src);
  const fit = zoom && isDiagram ? "cover" : img.fit;
  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ background: img.fit === "contain" ? (isDiagram ? "#0b0d12" : "#fff") : "var(--surface-2)" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img.src}
        alt={img.caption}
        loading={eager ? "eager" : "lazy"}
        className="w-full h-full block"
        style={{
          objectFit: fit,
          objectPosition: zoom && isDiagram ? "center 55%" : "top center",
          padding: fit === "contain" && !isDiagram ? "4%" : 0,
        }}
      />
    </div>
  );
}
