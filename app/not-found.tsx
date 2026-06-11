import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="es">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "4rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>404</h1>
        <p style={{ color: "#4a5068" }}>Page not found · Página no encontrada · Página não encontrada</p>
        <p style={{ marginTop: "1.5rem" }}>
          <Link href="/es" style={{ color: "#e0594e", marginRight: "1rem" }}>Inicio</Link>
          <Link href="/pt" style={{ color: "#e0594e" }}>Início</Link>
        </p>
      </body>
    </html>
  );
}
