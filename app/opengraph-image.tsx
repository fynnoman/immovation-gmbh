import { ImageResponse } from "next/og";

export const alt = "Immovation GmbH in Gründung · Hausmeisterservice, Reinigung und Hausverwaltung im Saarland";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f6f2ec", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="46" height="52" viewBox="0 0 158 178">
            <rect x="0" y="0" width="37" height="38" fill="#8a5a32" />
            <polygon points="0,48 37,48 37,110 127,2 158,22 34,178 0,148" fill="#8a5a32" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, color: "#17110c", letterSpacing: -1.5 }}>Immovation</div>
            <div style={{ fontSize: 16, color: "#6e6156", letterSpacing: 4 }}>GMBH IN GRÜNDUNG</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, color: "#17110c", letterSpacing: -3.5, lineHeight: 1 }}>Gebäudedienste,</div>
          <div style={{ fontSize: 84, color: "#8a5a32", letterSpacing: -3.5, lineHeight: 1.05 }}>auf die Verlass ist.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "2px solid #17110c", paddingTop: 24, fontSize: 26, color: "#4a3d33" }}>
          <div>Hausmeisterservice · Reinigung · Hausverwaltung</div>
          <div style={{ color: "#8a5a32" }}>Saarland</div>
        </div>
      </div>
    ),
    size,
  );
}
