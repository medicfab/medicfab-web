import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Imagen al compartir medicfab.com en WhatsApp, Facebook, etc. */
export const alt =
  "MEDIC FAB – Insumos médicos y odontológicos originales con envíos a todo el Perú";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logo-icono.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const product = await readFile(
    join(process.cwd(), "public/vitamina-c-pascorbin-2.jpg"),
  );
  const productSrc = `data:image/jpeg;base64,${product.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background:
          "radial-gradient(circle at 85% 70%, #1e4b7a 0%, #0f2a4d 45%, #0b1f3a 100%)",
        color: "white",
        padding: "60px 70px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 700,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logoSrc} width={88} height={96} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 54, fontWeight: 800 }}>
              MEDIC&nbsp;<span style={{ color: "#4ade80" }}>FAB</span>
            </div>
            <div style={{ fontSize: 18, letterSpacing: 3, opacity: 0.85 }}>
              DISTRIBUIDORA MÉDICA Y ODONTOLÓGICA
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.1 }}>
            Insumos médicos y odontológicos
          </div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#4ade80",
            }}
          >
            de las mejores marcas
          </div>
          <div style={{ fontSize: 28, marginTop: 24, opacity: 0.9 }}>
            Productos originales · Envíos a todo el Perú
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            background: "#16a34a",
            borderRadius: 999,
            padding: "14px 30px",
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          www.medicfab.com
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "flex-end",
        }}
      >
        <img
          src={productSrc}
          width={330}
          height={358}
          alt=""
          style={{
            borderRadius: 24,
            border: "8px solid white",
            transform: "rotate(3deg)",
          }}
        />
      </div>
    </div>,
    size,
  );
}
