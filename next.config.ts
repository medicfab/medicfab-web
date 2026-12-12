import type { NextConfig } from "next";

/** Cabeceras de seguridad que se envían en todas las páginas. */
const securityHeaders = [
  // Evita que otros sitios muestren MEDIC FAB dentro de un marco (clickjacking).
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Impide que el navegador "adivine" tipos de archivo.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // No envía la dirección completa de la página a sitios externos.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // El sitio no usa cámara, micrófono ni ubicación.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  // Fuerza HTTPS en visitas futuras.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  // No revela qué tecnología usa el servidor.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
