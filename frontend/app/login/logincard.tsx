"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

type Tipo = "usuario" | "empresa";

export default function LoginCard() {
  const router = useRouter();
  const [tipo, setTipo] = useState<Tipo>("usuario");
  const [verClave, setVerClave] = useState(false);
  const [mensaje, setMensaje] = useState("");

  function cambiarTipo(nuevo: Tipo) {
    setTipo(nuevo);
    setMensaje("");
  }

  async function enviarUsuario(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const correo = String(datos.get("correo") ?? "").trim();
    const clave = String(datos.get("contrasena") ?? "");
    if (!correo || !clave) {
      setMensaje("Completa tu correo electrónico y contraseña.");
      return;
    }

    setMensaje("Verificando...");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: correo, password: clave }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMensaje(
          Array.isArray(data.message)
            ? data.message[0]
            : (data.message ?? "No se pudo iniciar sesión.")
        );
        return;
      }
      localStorage.setItem("token", data.accessToken);
      localStorage.setItem("usuario", JSON.stringify(data.user));
      router.push("/panel-usuario");
    } catch {
      setMensaje("No se pudo conectar con el servidor.");
    }
  }

  function enviarEmpresa(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const campos = ["nombre_empresa", "nit", "correo", "contrasena"];
    const completo = campos.every((c) => String(datos.get(c) ?? "").trim());
    if (!completo) {
      setMensaje("Completa todos los campos del formulario empresarial.");
      return;
    }
    // TODO: llamar al backend (POST /auth/login-empresa)
    setMensaje("El sistema de acceso está en desarrollo.");
  }

  return (
    <section className="tarjeta-login">
      <div className="marca-login">
        <span className="logo-simbolo">CN</span>
        <span className="logo-texto">
          CONTADURÍA
          <br />
          <strong>NICOLEY</strong>
        </span>
      </div>

      <div className="pestanas" role="tablist" aria-label="Tipo de acceso">
        <button
          type="button"
          className={`pestana ${tipo === "usuario" ? "activa" : ""}`}
          id="pestana-usuario"
          role="tab"
          aria-selected={tipo === "usuario"}
          aria-controls="formulario-usuario"
          onClick={() => cambiarTipo("usuario")}
        >
          Usuario
        </button>
        <button
          type="button"
          className={`pestana ${tipo === "empresa" ? "activa" : ""}`}
          id="pestana-empresa"
          role="tab"
          aria-selected={tipo === "empresa"}
          aria-controls="formulario-empresa"
          onClick={() => cambiarTipo("empresa")}
        >
          Empresa
        </button>
      </div>

      <div className="contenedor-formularios">
        {tipo === "usuario" ? (
          <div
            id="formulario-usuario"
            className="panel-formulario activo"
            role="tabpanel"
            aria-labelledby="pestana-usuario"
          >
            <p className="mensaje-intro">
              Inicia sesión como usuario para crear tu empresa y comenzar a
              gestionar tu contabilidad.
            </p>

            <form onSubmit={enviarUsuario} noValidate>
              <label className="campo">
                <span aria-hidden="true">✉</span>
                <input
                  type="email"
                  name="correo"
                  placeholder="Correo electrónico"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="campo">
                <span aria-hidden="true">♙</span>
                <input
                  type={verClave ? "text" : "password"}
                  name="contrasena"
                  placeholder="Contraseña"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="mostrar-contrasena"
                  aria-label={verClave ? "Ocultar contraseña" : "Mostrar contraseña"}
                  onClick={() => setVerClave((v) => !v)}
                >
                  ◉
                </button>
              </label>

              <div className="opciones-formulario">
                <label>
                  <input type="checkbox" name="recordar" /> aceptar terminos y
                  condiciones
                </label>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setMensaje(
                      "El proceso de recuperación de contraseña se implementará más adelante."
                    );
                  }}
                >
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              <button type="submit" className="boton-dorado boton-login">
                Iniciar sesión →
              </button>
            </form>

            <div className="separador">
              <span></span>
              <small>o</small>
              <span></span>
            </div>

            <button
              type="button"
              className="boton-contorno"
              onClick={() =>
                setMensaje(
                  "El formulario de registro de usuario se construirá en el siguiente apartado."
                )
              }
            >
              Crear una cuenta
            </button>

            <p className="texto-empresa">
              ¿Ya tienes una cuenta de empresa?{" "}
              <button type="button" onClick={() => cambiarTipo("empresa")}>
                Ingresar como empresa →
              </button>
            </p>
          </div>
        ) : (
          <div
            id="formulario-empresa"
            className="panel-formulario panel-empresa"
            role="tabpanel"
            aria-labelledby="pestana-empresa"
          >
            <div className="encabezado-formulario encabezado-empresa">
              <span className="etiqueta-formulario">REGISTRO DE EMPRESA</span>
              <h2>Bienvenido a tu empresa</h2>
              <p>
                Completa la información de tu empresa para acceder a nuestra
                plataforma de gestión contable.
              </p>
            </div>

            <form onSubmit={enviarEmpresa} noValidate>
              <div className="campo-formulario campo-empresa">
                <span className="icono-campo" aria-hidden="true">▦</span>
                <input
                  type="text"
                  name="nombre_empresa"
                  placeholder="Nombre de la empresa"
                  aria-label="Nombre de la empresa"
                  autoComplete="organization"
                  required
                />
              </div>

              <div className="campo-formulario campo-empresa">
                <span className="icono-campo" aria-hidden="true">▤</span>
                <input
                  type="text"
                  name="nit"
                  placeholder="NIT de la empresa"
                  aria-label="NIT de la empresa"
                  autoComplete="off"
                  required
                />
              </div>

              <div className="campo-formulario campo-empresa">
                <span className="icono-campo" aria-hidden="true">✉</span>
                <input
                  type="email"
                  name="correo"
                  placeholder="Correo empresarial"
                  aria-label="Correo empresarial"
                  autoComplete="username"
                  required
                />
              </div>

              <div className="campo-formulario campo-empresa">
                <span className="icono-campo" aria-hidden="true">♙</span>
                <input
                  type="password"
                  name="contrasena"
                  placeholder="Contraseña"
                  aria-label="Contraseña empresarial"
                  autoComplete="current-password"
                  required
                />
              </div>

              <button type="submit" className="boton-acceso boton-empresa">
                Iniciar sesión como empresa <span aria-hidden="true">→</span>
              </button>
            </form>

            <div className="pie-empresa">
              <span className="linea-decorativa"></span>
              <p>¿Aún no tienes una cuenta?</p>
              <span className="linea-decorativa"></span>
            </div>

            <p className="nota-empresarial">
              Primero inicia sesión con tu cuenta de usuario para realizar el
              proceso de registro empresarial.
            </p>

            <button
              type="button"
              className="enlace-volver-usuario"
              onClick={() => cambiarTipo("usuario")}
            >
              Iniciar sesión como usuario
            </button>
          </div>
        )}
      </div>

      <p className="mensaje-estado" role="status">
        {mensaje}
      </p>
    </section>
  );
}