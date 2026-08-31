import "./App.css";
import logo from "./images/logo.png";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const WHATSAPP_URL = "https://wa.me/5491124757346";

  const goTop = () => {
    document.getElementById("top")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <div id="top"></div>

              {/* =====================================================
                  HEADER
              ===================================================== */}

              <header className="header">
                <div className="brand" onClick={goTop}>
                  <div className="logo-icon">
                    <img src={logo} alt="Vibra y Transforma" />
                  </div>

                  <div className="brand-text">
                    Vibra y
                    <br />
                    Transforma
                  </div>
                </div>

                <a
                  className="header-btn"
                  href={WHATSAPP_URL}
                  aria-label="Agendar constelación por WhatsApp"
                  target="_blank"
                  rel="noreferrer"
                >
                  Quiero agendar
                </a>
              </header>

              <main>
                {/* =====================================================
                    HERO
                ===================================================== */}

                <section id="inicio" className="hero">
                  <div className="hero-overlay"></div>

                  <div className="hero-content">
                    <h1 className="hero-title">
                      <span className="hero-title-main">Constelaciones</span>

                      <span className="hero-title-main">familiares</span>

                      <span className="hero-title-accent">con tarot</span>
                    </h1>

                    <div className="decor-line">
                      <span></span>
                      <b>♡</b>
                      <span></span>
                    </div>

                    <p className="hero-highlight">
                      Descubrí qué hay detrás
                      <br />
                      de eso que <strong>hoy te frena.</strong>
                    </p>

                    <p className="hero-description">
                      Una sesión individual para mirar el origen del bloqueo,
                      ordenarlo y generar un nuevo movimiento en tu vida.
                    </p>

                    <div className="hero-benefits">
                      <div className="hero-benefit">
                        <svg viewBox="0 0 24 24">
                          <rect x="3" y="6" width="13" height="12" rx="2" />

                          <path d="M16 10l5-3v10l-5-3z" />
                        </svg>

                        <p>
                          Online por
                          <br />
                          WhatsApp
                        </p>
                      </div>

                      <div className="hero-benefit">
                        <svg viewBox="0 0 24 24">
                          <circle cx="12" cy="7" r="4" />

                          <path d="M5 21v-2a7 7 0 0114 0v2" />
                        </svg>

                        <p>
                          1 tema por
                          <br />
                          sesión
                        </p>
                      </div>

                      <div className="hero-benefit">
                        <svg viewBox="0 0 24 24">
                          <rect x="5" y="10" width="14" height="11" rx="2" />

                          <path d="M8 10V7a4 4 0 018 0v3" />
                        </svg>

                        <p>
                          100%
                          <br />
                          confidencial
                        </p>
                      </div>
                    </div>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="hero-cta"
                    >
                      <svg
                        className="hero-cta-icon"
                        viewBox="0 0 32 32"
                        aria-hidden="true"
                      >
                        <path d="M16.01 3C8.83 3 3 8.82 3 15.99c0 2.3.6 4.54 1.74 6.5L3 29l6.66-1.7A12.92 12.92 0 0 0 16.01 29C23.18 29 29 23.18 29 15.99 29 8.82 23.18 3 16.01 3Zm0 23.8c-2.02 0-3.98-.54-5.7-1.56l-.4-.24-3.95 1.01 1.05-3.84-.26-.4a10.77 10.77 0 0 1-1.56-5.58c0-5.96 4.85-10.8 10.82-10.8 5.96 0 10.8 4.84 10.8 10.8 0 5.97-4.84 10.81-10.8 10.81Zm5.93-8.08c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.52-.16-.74.16-.22.32-.85 1.04-1.04 1.26-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.86-1.6-1.92-1.8-2.24-.19-.32-.02-.5.14-.66.15-.15.32-.38.48-.57.16-.2.22-.32.32-.54.11-.22.06-.4-.03-.57-.08-.16-.74-1.78-1.02-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.11 1.32 3.33c.16.22 2.28 3.48 5.52 4.88.77.33 1.38.53 1.85.68.78.25 1.48.21 2.04.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38Z" />
                      </svg>
                      QUIERO AGENDAR MI SESIÓN
                    </a>
                  </div>
                </section>

                {/* =====================================================
                    QUÉ PODEMOS CONSTELAR
                ===================================================== */}

                <section className="temas-constelar">
                  <div className="temas-container">
                    <div className="temas-heading">
                      <h2>
                        Podemos constelar
                        <span>todos los temas que te importan</span>
                      </h2>

                      <div className="temas-linea">
                        <span></span>
                        <b>♡</b>
                        <span></span>
                      </div>

                      <p>
                        Algunos de los más frecuentes, pero el límite lo ponés
                        vos.
                      </p>
                    </div>

                    <div className="temas-grid">
                      <article className="tema-card">
                        <div className="tema-icono">♡</div>

                        <h3>Lealtades familiares</h3>

                        <p>
                          Cargas, mandatos y patrones que heredamos sin darnos
                          cuenta.
                        </p>
                      </article>

                      <article className="tema-card">
                        <div className="tema-icono">♥</div>

                        <h3>Amor y relaciones</h3>

                        <p>
                          Conflictos, vínculos que se repiten o relaciones que
                          no lográs soltar.
                        </p>
                      </article>

                      <article className="tema-card">
                        <div className="tema-icono">▣</div>

                        <h3>Problemas laborales</h3>

                        <p>
                          Trabas para avanzar, conflictos, cambios, jefes,
                          compañeros o proyectos.
                        </p>
                      </article>

                      <article className="tema-card">
                        <div className="tema-icono">↻</div>

                        <h3>Historias que se repiten</h3>

                        <p>
                          Situaciones que vivís una y otra vez sin entender por
                          qué.
                        </p>
                      </article>

                      <article className="tema-card">
                        <div className="tema-icono">♙</div>

                        <h3>Autoestima y merecimiento</h3>

                        <p>
                          Creencias que te frenan, sensación de no ser
                          suficiente o de no merecer.
                        </p>
                      </article>

                      <article className="tema-card">
                        <div className="tema-icono">✿</div>

                        <h3>Salud y emociones</h3>

                        <p>
                          Síntomas, emociones intensas o duelos que necesitan
                          ser mirados.
                        </p>
                      </article>
                    </div>

                    <div className="temas-cierre">
                      <p>
                        Se puede constelar cualquier tema que hoy te duela, te
                        confunda o te frene.
                      </p>

                      <strong>
                        El trabajo siempre busca orden, comprensión y un nuevo
                        movimiento.
                      </strong>
                    </div>
                  </div>
                </section>

                {/* =====================================================
                    TU SESIÓN, DE PRINCIPIO A FIN
                ===================================================== */}

                <section className="descubrir-section">
                  <div className="descubrir-container">
                    {/* COLUMNA IZQUIERDA */}

                    <div className="descubrir-intro">
                      <h2>
                        Tu sesión,
                        <br />
                        <em>de principio a fin</em>
                      </h2>

                      <p>
                        Un proceso guiado para mirar lo que hoy necesitás,
                        comprender qué hay detrás y generar
                        <strong> un nuevo movimiento.</strong>
                      </p>
                    </div>

                    {/* COLUMNA DERECHA */}

                    <div className="descubrir-content">
                      {/* 01 */}

                      <article className="descubrir-item">
                        <div className="descubrir-icon">♡</div>

                        <div>
                          <h4>Traés un tema</h4>

                          <p>
                            Elegís una situación concreta que hoy quieras mirar.
                            No necesitás preparar preguntas ni saber de Tarot.
                          </p>
                        </div>
                      </article>

                      {/* 02 */}

                      <article className="descubrir-item">
                        <div className="descubrir-icon">✦</div>

                        <div>
                          <h4>Las cartas nos muestran el origen</h4>

                          <p>
                            A través de preguntas que yo hago y de los Arcanos
                            Mayores vamos representando personas, vínculos o
                            elementos relacionados con tu tema.
                          </p>
                        </div>
                      </article>

                      {/* 03 */}

                      <article className="descubrir-item">
                        <div className="descubrir-icon">↻</div>

                        <div>
                          <h4>Observamos qué aparece</h4>

                          <p>
                            Vamos viendo qué personas, vínculos, patrones,
                            emociones o situaciones aparecen durante el proceso.
                          </p>
                        </div>
                      </article>

                      {/* 04 */}

                      <article className="descubrir-item">
                        <div className="descubrir-icon">✧</div>

                        <div>
                          <h4>Movemos y ordenamos</h4>

                          <p>
                            Observamos qué lugar ocupa cada elemento y qué
                            necesita ordenarse hasta llegar al cierre de la
                            constelación.
                          </p>
                        </div>
                      </article>

                      {/* 05 */}

                      <article className="descubrir-item">
                        <div className="descubrir-icon">✎</div>

                        <div>
                          <h4>Recibís un resumen de lo trabajado</h4>

                          <p>
                            Al finalizar te envío un resumen de la sesión para
                            que puedas volver a leer lo que apareció, los
                            movimientos realizados y el cierre del proceso.
                          </p>
                        </div>
                      </article>
                    </div>
                  </div>

                  {/* CIERRE */}

                  <div className="descubrir-cierre">
                    <span className="descubrir-cierre-star">✦</span>

                    <div className="descubrir-cierre-text">
                      <h3>
                        No buscamos culpables.
                        <em> Buscamos comprender.</em>
                      </h3>

                      <div className="descubrir-cierre-line">
                        <span></span>
                        <b>♡</b>
                        <span></span>
                      </div>

                      <p>
                        Cuando podemos ver de dónde viene algo,
                        <strong>
                          podemos empezar a relacionarnos con eso de una manera
                          diferente.
                        </strong>
                      </p>
                    </div>

                    <span className="descubrir-cierre-star">✦</span>
                  </div>
                </section>

                {/* =====================================================
                    INFORMACIÓN DE LA SESIÓN + PRECIO
                ===================================================== */}

                <section className="sesion-section">
                  <div className="sesion-container">
                    <div className="sesion-heading">
                      <h2>
                        Todo lo que necesitás
                        <em> saber antes de empezar</em>
                      </h2>
                    </div>

                    <div className="sesion-content">
                      {/* COLUMNA IZQUIERDA */}

                      <div className="sesion-details">
                        {/* ONLINE */}

                        <article className="sesion-item">
                          <div className="sesion-icon">▣</div>

                          <div className="sesion-item-text">
                            <h3>100% online</h3>

                            <p>
                              Nos encontramos por videollamada desde donde
                              estés.
                            </p>
                          </div>
                        </article>

                        {/* TEMA */}

                        <article className="sesion-item">
                          <div className="sesion-icon">✦</div>

                          <div className="sesion-item-text">
                            <h3>1 tema por sesión</h3>

                            <p>
                              Trabajamos una situación concreta para darle el
                              espacio y la profundidad que necesita.
                            </p>
                          </div>
                        </article>

                        {/* PREPARACIÓN */}

                        <article className="sesion-item">
                          <div className="sesion-icon">☾</div>

                          <div className="sesion-item-text">
                            <h3>No necesitás preparar nada</h3>

                            <p>
                              No necesitás saber de Tarot ni preparar preguntas
                              antes de la sesión.
                            </p>
                          </div>
                        </article>

                        {/* CONFIDENCIAL */}

                        <article className="sesion-item">
                          <div className="sesion-icon">♡</div>

                          <div className="sesion-item-text">
                            <h3>Individual y confidencial</h3>

                            <p>
                              Es un espacio privado, cuidado y completamente
                              para vos.
                            </p>
                          </div>
                        </article>

                        {/* ARCANOS */}

                        <article className="sesion-item">
                          <div className="sesion-icon">✧</div>

                          <div className="sesion-item-text">
                            <h3>Solo permitite escuchar tu historia</h3>

                            <p>
                              Las cartas acompañan mostrando el origen del tema
                              que viniste a trabajar
                            </p>
                          </div>
                        </article>

                        {/* NOTA */}
                      </div>

                      {/* =====================================================
                          TARJETA DERECHA
                      ===================================================== */}

                      <div className="sesion-card">
                        <div className="sesion-card-image"></div>

                        <div className="sesion-card-overlay"></div>

                        <div className="sesion-card-content">
                          <h3>
                            CONSTELACIÓN
                            <br />
                            CON TAROT
                          </h3>

                          <div className="sesion-price">
                            <span className="sesion-price-label">
                              Valor de la sesión
                            </span>

                            <span className="sesion-price-before">$65.000</span>

                            <strong className="sesion-price-current">
                              $49.999
                            </strong>

                            <span className="sesion-price-note">
                              Precio especial · sesión individual
                            </span>
                          </div>

                          <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="sesion-button"
                          >
                            QUIERO AGENDAR
                            <br />
                            MI CONSTELACIÓN
                            <span>→</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* =====================================================
                    CONTACTO FINAL
                ===================================================== */}

                <section id="contacto" className="contact">
                  <div className="contact-inner">
                    <h2>
                      ¿Lista para comenzar
                      <br />
                      <em>tu transformación?</em>
                    </h2>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-button"
                    >
                      <svg
                        className="contact-whatsapp-icon"
                        viewBox="0 0 32 32"
                        aria-hidden="true"
                      >
                        <path d="M16.01 3C8.83 3 3 8.82 3 15.99c0 2.3.6 4.54 1.74 6.5L3 29l6.66-1.7A12.92 12.92 0 0 0 16.01 29C23.18 29 29 23.18 29 15.99 29 8.82 23.18 3 16.01 3Zm0 23.8c-2.02 0-3.98-.54-5.7-1.56l-.4-.24-3.95 1.01 1.05-3.84-.26-.4a10.77 10.77 0 0 1-1.56-5.58c0-5.96 4.85-10.8 10.82-10.8 5.96 0 10.8 4.84 10.8 10.8 0 5.97-4.84 10.81-10.8 10.81Zm5.93-8.08c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.52-.16-.74.16-.22.32-.85 1.04-1.04 1.26-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.86-1.6-1.92-1.8-2.24-.19-.32-.02-.5.14-.66.15-.15.32-.38.48-.57.16-.2.22-.32.32-.54.11-.22.06-.4-.03-.57-.08-.16-.74-1.78-1.02-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.11 1.32 3.33c.16.22 2.28 3.48 5.52 4.88.77.33 1.38.53 1.85.68.78.25 1.48.21 2.04.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38Z" />
                      </svg>
                      QUIERO AGENDAR MI CONSTELACIÓN
                    </a>
                  </div>
                </section>
                {/* =====================================================
    FOOTER
===================================================== */}
                <footer className="footer">
                  © 2026 Vibra y Transforma · Todos los derechos reservados.
                </footer>

                {/* =====================================================
                    WHATSAPP FLOTANTE
                ===================================================== */}

                <a
                  className="whatsapp"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                >
                  <svg viewBox="0 0 32 32" width="38" height="38" fill="white">
                    <path d="M16.01 3C8.83 3 3 8.82 3 15.99c0 2.3.6 4.54 1.74 6.5L3 29l6.66-1.7A12.92 12.92 0 0 0 16.01 29C23.18 29 29 23.18 29 15.99 29 8.82 23.18 3 16.01 3Z" />
                  </svg>
                </a>
              </main>
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
