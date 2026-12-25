"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Usuario = { id: string; name: string; email: string; role: string };

export default function PanelUsuario() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const guardado = localStorage.getItem("usuario");
    if (!token || !guardado) {
      router.replace("/login");
      return;
    }
    setUsuario(JSON.parse(guardado));
  }, [router]);

  function cerrarSesion() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    router.replace("/login");
  }

  if (!usuario) return null;

  return (
    <main className="min-h-screen bg-neutral-950 p-8 text-white">
      <h1 className="text-3xl font-bold">Hola, {usuario.name}</h1>
      <p className="mt-2 text-neutral-400">{usuario.email}</p>
      <button
        onClick={cerrarSesion}
        className="mt-6 rounded bg-yellow-600 px-4 py-2 font-semibold text-black"
      >
        Cerrar sesión
      </button>
    </main>
  );
}