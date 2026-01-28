import { Link } from "react-router";

export function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF5E0] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-[#087167] mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-700 mb-4">Página no encontrada</h2>
        <p className="text-gray-600 mb-8">
          Lo sentimos, la página que buscas no existe.
        </p>
        <Link
          to="/"
          className="bg-[#E68B67] text-white px-8 py-3 rounded-full hover:bg-[#d67a56] transition-colors font-bold inline-block"
        >
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
}