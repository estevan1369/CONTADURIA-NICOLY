import Link from "next/link";
import LoginCard from "./logincard";
import "./login.css";

export const metadata = {
  title: "Contaduría Nicoley",
};

function Logo() {
  return (
    <Link href="/" className="logo">
      <span className="logo-simbolo">CN</span>
      <span className="logo-texto">
        CONTADURÍA
        <br />
        <strong>NICOLEY</strong>
      </span>
    </Link>
  );
}

export default function LoginPage() {
  return (
    <>
      <header className="encabezado">
        <Logo />
        <p className="lema">Tu contabilidad, nuestro compromiso.</p>
      </header>

      <main>
        {/* ===== FORMULARIO ===== */}
        <section className="portada" id="formulario">
          <div className="presentacion">
            <p className="etiqueta">TU ALIADO EN LA GESTIÓN CONTABLE DIGITAL</p>

            <h1>
              Bienvenido a
              <br />
              <span>Contaduría Nicoley</span>
            </h1>

            <p className="descripcion">
              La plataforma contable digital diseñada para que las microempresas
              gestionen su información financiera de forma fácil, segura y
              eficiente.
            </p>

            <div className="caracteristicas">
              <article className="caracteristica">
                <span className="icono">♢</span>
                <h3>Seguro</h3>
                <p>Tus datos siempre protegidos.</p>
              </article>
              <article className="caracteristica">
                <span className="icono">ϟ</span>
                <h3>Rápido</h3>
                <p>Gestiona tu contabilidad en pocos pasos.</p>
              </article>
              <article className="caracteristica">
                <span className="icono">↗</span>
                <h3>Para múltiples microempresas</h3>
                <p>Una sola plataforma, muchas posibilidades.</p>
              </article>
            </div>

            <a href="#informacion" className="boton-dorado">
              Conoce más →
            </a>
          </div>

          <LoginCard />
        </section>

        <section className="informacion" id="informacion">
          <article>
            <span className="icono">◎</span>
            <div>
              <h2>Gestión organizada</h2>
              <p>Organiza y consulta la información contable de tu negocio.</p>
            </div>
          </article>
          <article>
            <span className="icono">♧</span>
            <div>
              <h2>Uso intuitivo</h2>
              <p>Navega por las funciones de forma clara y sencilla.</p>
            </div>
          </article>
          <article>
            <span className="icono">⌁</span>
            <div>
              <h2>Decisiones informadas</h2>
              <p>Consulta tus datos para comprender mejor el negocio.</p>
            </div>
          </article>
        </section>

        {/* ===== NOSOTROS ===== */}
        <section id="nosotros" className="seccion-nosotros">
          <div className="nosotros-portada">
            <div className="nosotros-contenido">
              <span className="etiqueta-seccion">NOSOTROS</span>
              <h2>¿Quiénes somos?</h2>
              <p>
                En Contaduría Nicoley creemos que la contabilidad digital puede
                transformar la forma en que las microempresas gestionan sus
                finanzas. Somos una plataforma diseñada para brindar soluciones
                contables simples, seguras y eficientes, adaptadas a las
                necesidades de cada negocio.
              </p>
            </div>
          </div>

          <div className="nosotros-tarjetas">
            <article className="tarjeta-nosotros">
              <div className="icono-nosotros" aria-hidden="true">♙</div>
              <h3>Nuestra misión</h3>
              <p>
                Brindar soluciones tecnológicas que faciliten la gestión
                contable de las microempresas, promoviendo la organización, el
                cumplimiento fiscal y el crecimiento sostenible de sus negocios.
              </p>
            </article>

            <article className="tarjeta-nosotros">
              <div className="icono-nosotros" aria-hidden="true">✥</div>
              <h3>Nuestra visión</h3>
              <p>
                Ser la plataforma líder en gestión contable digital para
                microempresas, reconocida por su confiabilidad, innovación y
                apoyo constante a los emprendedores.
              </p>
            </article>

            <article className="tarjeta-nosotros">
              <div className="icono-nosotros" aria-hidden="true">▤</div>
              <h3>Nuestros valores</h3>
              <ul>
                <li>Responsabilidad</li>
                <li>Transparencia</li>
                <li>Compromiso</li>
                <li>Innovación</li>
                <li>Cercanía</li>
              </ul>
            </article>
          </div>

          <div className="nosotros-banner">
            <div className="banner-titulo">
              <div className="banner-icono" aria-hidden="true">↗</div>
              <h3>
                Más que una plataforma,
                <br />
                somos un aliado en tu crecimiento.
              </h3>
            </div>
            <div className="banner-texto">
              <p>
                En Contaduría Nicoley no solo llevamos números, creamos
                oportunidades para que tu negocio crezca con seguridad y
                confianza.
              </p>
            </div>
          </div>
        </section>

        {/* ===== CÓMO FUNCIONA ===== */}
        <section id="como-funciona" className="seccion-como-funciona">
          <div className="funciona-portada">
            <div className="funciona-contenido">
              <span className="funciona-etiqueta">CÓMO FUNCIONA</span>
              <h2>
                ¿Cómo utilizar <span>Contaduría Nicoley?</span>
              </h2>
              <p>
                Nuestra plataforma es fácil de usar y está diseñada para que
                puedas gestionar tu información contable en pocos pasos. Sigue
                este proceso y comienza a aprovechar todos sus beneficios.
              </p>
            </div>
          </div>

          <div className="funciona-pasos">
            <article className="paso-card">
              <div className="paso-icono" aria-hidden="true">♙</div>
              <span className="paso-numero">1</span>
              <h3>Regístrate</h3>
              <p>Crea tu cuenta personal con tu correo y contraseña.</p>
            </article>
            <article className="paso-card">
              <div className="paso-icono" aria-hidden="true">♧</div>
              <span className="paso-numero">2</span>
              <h3>Crea tu empresa</h3>
              <p>
                Una vez dentro, añade tu empresa a la plataforma y completa su
                información.
              </p>
            </article>
            <article className="paso-card">
              <div className="paso-icono" aria-hidden="true">▤</div>
              <span className="paso-numero">3</span>
              <h3>Gestiona tu contabilidad</h3>
              <p>
                Registra tus ingresos, gastos, facturas y demás movimientos
                contables.
              </p>
            </article>
            <article className="paso-card">
              <div className="paso-icono" aria-hidden="true">↗</div>
              <span className="paso-numero">4</span>
              <h3>Consulta y analiza</h3>
              <p>Accede a reportes y estados financieros en tiempo real.</p>
            </article>
          </div>

          <div className="funciona-banner">
            <div className="funciona-banner-icono" aria-hidden="true">♙</div>
            <div className="funciona-banner-texto">
              <h3>Todo en un solo lugar</h3>
              <p>
                Controla tu información, cumple con tus obligaciones fiscales y
                toma mejores decisiones para el crecimiento de tu negocio.
              </p>
            </div>
            <a href="#formulario" className="funciona-boton">
              Comenzar ahora <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        {/* ===== INFORMACIÓN ===== */}
        <section id="mas-informacion" className="seccion-informacion">
          <div className="informacion-superior">
            <div className="informacion-intro">
              <span className="informacion-etiqueta">INFORMACIÓN</span>
              <h2>
                La contabilidad digital <span>como solución real</span>
              </h2>
              <p>
                En Contaduría Nicoley entendemos los desafíos que enfrentan las
                microempresas: la falta de tiempo, el desconocimiento contable y
                la dificultad para llevar un registro ordenado y seguro de sus
                finanzas. Por eso, desarrollamos una plataforma que centraliza,
                simplifica y automatiza la gestión contable.
              </p>
            </div>

            <div className="informacion-destacados">
              <article className="informacion-card-principal">
                <div className="informacion-icono" aria-hidden="true">♧</div>
                <div>
                  <h3>La problemática</h3>
                  <p>
                    Muchas microempresas no cuentan con un registro contable
                    digital, lo que genera errores, pérdida de información,
                    incumplimiento fiscal y dificultades para crecer.
                  </p>
                </div>
              </article>
              <article className="informacion-card-principal">
                <div className="informacion-icono" aria-hidden="true">↗</div>
                <div>
                  <h3>Nuestra solución</h3>
                  <p>
                    Ofrecemos una plataforma intuitiva, segura y accesible,
                    donde las microempresas pueden llevar su contabilidad de
                    forma digital, con el respaldo de herramientas tecnológicas.
                  </p>
                </div>
              </article>
            </div>
          </div>

          <div className="informacion-beneficios">
            <article className="beneficio-card">
              <div className="informacion-icono" aria-hidden="true">♡</div>
              <div>
                <h3>¿Por qué elegirnos?</h3>
                <p>
                  Seguridad, facilidad de uso, soporte constante y una
                  plataforma diseñada para ti.
                </p>
              </div>
            </article>
            <article className="beneficio-card">
              <div className="informacion-icono" aria-hidden="true">♙</div>
              <div>
                <h3>¿A quién está dirigida?</h3>
                <p>
                  Microempresas, emprendedores y pequeños negocios que buscan
                  organizar sus finanzas.
                </p>
              </div>
            </article>
            <article className="beneficio-card">
              <div className="informacion-icono" aria-hidden="true">▥</div>
              <div>
                <h3>¿Qué beneficios obtienes?</h3>
                <p>
                  Ahorro de tiempo, control financiero, cumplimiento fiscal y
                  crecimiento sostenible.
                </p>
              </div>
            </article>
          </div>

          <div id="contacto" className="informacion-contacto">
            <div className="contacto-icono" aria-hidden="true">▣</div>
            <div className="contacto-mensaje">
              <h3>Estamos aquí para ayudarte</h3>
              <p>
                Si tienes alguna duda o necesitas más información, contáctanos.
                Será un gusto atenderte.
              </p>
            </div>
            <div className="contacto-datos">
              <a href="tel:+573001234567" className="contacto-dato">
                <span aria-hidden="true">☎</span>
                <span>+57 300 123 4567</span>
              </a>
              <a href="mailto:contaduria.nicoley@gmail.com" className="contacto-dato">
                <span aria-hidden="true">✉</span>
                <span>contaduria.nicoley@gmail.com</span>
              </a>
              <div className="contacto-dato">
                <span aria-hidden="true">⌖</span>
                <span>Palmira, Valle del Cauca, Colombia</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="pie-pagina">
        <Logo />
        <div className="contacto">
          <p>Correo: contacto@contadurianicoley.com</p>
          <p>Ubicación: Palmira, Valle del Cauca</p>
        </div>
        <p className="copyright">
          © 2026 Contaduría Nicoley. Todos los derechos reservados.
        </p>
      </footer>
    </>
  );
}