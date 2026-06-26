import { useState } from "react";
import "./App.css";
import logo from "./images/logo.png";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ServiciosDetalle from "./Pages/src/ServiciosDetalle";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const WHATSAPP_URL = "https://wa.me/5491131807064";

  const goTop = () => {
    document.getElementById("top")?.scrollIntoView({
      behavior: "smooth",
    });
    setMenuOpen(false);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <div id="top"></div>
              <header className="header">
                <div className="brand" onClick={goTop}>
                  <div className="logo-icon">
                    <img src={logo} alt="Vibra y Transforma" />
                  </div>

                  <div className="brand-text">
                    Vibra y<br />
                    Transforma
                  </div>
                </div>

                <button
                  className="menu-toggle"
                  aria-label="Abrir menú"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  <span></span>
                  <span></span>
                  <span></span>
                </button>

                <nav className={`nav ${menuOpen ? "open" : ""}`}>
                  <a href="#top" onClick={() => setMenuOpen(false)}>
                    Inicio
                  </a>

                  <a href="#sobre-mi" onClick={() => setMenuOpen(false)}>
                    Sobre mí
                  </a>

                  <a href="#servicios" onClick={() => setMenuOpen(false)}>
                    Servicios
                  </a>

                  <a href="#testimonios" onClick={() => setMenuOpen(false)}>
                    Testimonios
                  </a>

                  <a href="#faq" onClick={() => setMenuOpen(false)}>
                    FAQ
                  </a>

                  <a href="#contacto" onClick={() => setMenuOpen(false)}>
                    Contacto
                  </a>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mobile-agenda"
                    onClick={() => setMenuOpen(false)}
                  >
                    Quiero agendar
                  </a>
                </nav>

                <a
                  className="header-btn"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Quiero agendar
                </a>
              </header>

              <main>
                <section id="inicio" className="hero">
                  <div className="hero-text">
                    <h1>
                      <span>Vibra</span>
                      <span>Transforma</span>
                    </h1>

                    <div className="decor-line">
                      <span></span>
                      <b>♡</b>
                      <span></span>
                    </div>

                    <p className="script">Vive tu mejor versión.</p>

                    <p className="description">
                      Herramientas y acompañamiento para elevar tu energía,
                      liberar bloqueos y crear la vida que deseas.
                    </p>

                    <div className="hero-buttons">
                      <button
                        className="btn-primary"
                        onClick={() =>
                          document
                            .getElementById("servicios")
                            ?.scrollIntoView({ behavior: "smooth" })
                        }
                      >
                        Descubre más 🪷
                      </button>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary"
                      >
                        Quiero agendar 🗓
                      </a>
                    </div>
                  </div>

                  <div className="hero-image"></div>
                </section>

                <section className="benefits">
                  <div className="benefit">
                    <div className="benefit-icon">🪷</div>
                    <h3>Eleva tu energía</h3>
                    <p>Conecta con tu esencia y propósito.</p>
                  </div>

                  <div className="benefit">
                    <div className="benefit-icon">♡</div>
                    <h3>Libera bloqueos</h3>
                    <p>Suelta lo que ya no te permite avanzar.</p>
                  </div>

                  <div className="benefit">
                    <div className="benefit-icon">☼</div>
                    <h3>Transforma tu vida</h3>
                    <p>Crea nuevos hábitos y realidades.</p>
                  </div>

                  <div className="benefit">
                    <div className="benefit-icon">✧</div>
                    <h3>Vive en equilibrio</h3>
                    <p>Cuerpo, mente, alma y espíritu en armonía.</p>
                  </div>
                </section>

                <section id="sobre-mi" className="about">
                  <div className="about-content">
                    <div className="about-logo-box">
                      <img src={logo} alt="Vibra y Transforma" />
                    </div>

                    <div className="about-text">
                      <h2>Hola, soy Vanesa</h2>
                      <p>
                        Acompaño a personas a liberar bloqueos, elevar su
                        energía y reconectar con su esencia.
                      </p>
                      <p>
                        Durante años busqué respuestas afuera hasta comprender
                        que la verdadera transformación comienza dentro de uno
                        mismo.
                      </p>
                      <p>
                        Hoy acompaño procesos de cambio mediante limpiezas
                        energéticas, tarot evolutivo, mesa cuántica y otras
                        herramientas de conexión espiritual.
                      </p>
                      <p>
                        Mi misión es ayudarte a recuperar tu poder personal,
                        sanar aquello que ya no te permite avanzar y recordar
                        quién sos realmente.
                      </p>
                    </div>
                  </div>

                  <div className="about-cta">
                    <div>
                      <h2>Si llegaste hasta acá, no fue casualidad</h2>
                    </div>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="about-button"
                    >
                      Quiero comenzar mi proceso
                    </a>
                  </div>
                </section>

                <section id="servicios" className="services">
                  <h2>Mis servicios</h2>

                  <div className="services-grid">
                    <div className="service-card">
                      <div className="service-image limpieza"></div>

                      <div className="service-icon">🪷</div>

                      <h3>Limpiezas Energéticas</h3>
                      <h4>Integral con Péndulo</h4>

                      <p>
                        Armonización profunda y liberación de energías para
                        personas, lugares y mascotas.
                      </p>

                      <ul className="service-list">
                        <li>Personas: chakras, aura y emociones.</li>
                        <li>Lugares: hogares, negocios y espacios.</li>
                        <li>Mascotas: equilibrio energético y bienestar.</li>
                      </ul>

                      {/* Corregido: Se cambió <a> por <Link> */}
                      <Link
                        className="service-button"
                        to="/servicios#limpiezas"
                      >
                        Ver más información
                      </Link>
                    </div>

                    <div className="service-card">
                      <div className="service-image mesa"></div>

                      <div className="service-icon">✺</div>

                      <h3>Mesa Cuántica</h3>
                      <h4>Abre Caminos</h4>

                      <p>
                        Sesión profunda para trabajar un tema específico que
                        quieras transformar.
                      </p>

                      <div className="service-tags">
                        <span>Salud</span>
                        <span>Amor</span>
                        <span>Trabajo</span>
                        <span>Dinero</span>
                        <span>Abundancia</span>
                        <span>y más...</span>
                      </div>

                      {/* Corregido: Se cambió <a> por <Link> */}
                      <Link className="service-button" to="/servicios#mesa">
                        Ver más información
                      </Link>
                    </div>

                    <div className="service-card">
                      <div className="service-image tarot"></div>

                      <div className="service-icon">🃏</div>

                      <h3>Lectura de Tarot</h3>
                      <h4>Evolutivo</h4>

                      <p>
                        Lecturas profundas para comprender tu presente <br />y
                        abrir nuevas posibilidades.
                      </p>

                      <ul className="service-list">
                        <li>Relaciones y vínculos.</li>
                        <li>Trabajo y propósito.</li>
                        <li>Decisiones importantes.</li>
                        <li>Procesos personales.</li>
                      </ul>

                      {/* Corregido: Se cambió <a> por <Link> */}
                      <Link className="service-button" to="/servicios#tarot">
                        Ver más información
                      </Link>
                    </div>
                  </div>
                </section>

                <section id="testimonios" className="testimonials">
                  <h2>Experiencias de transformación</h2>

                  <div className="testimonial-grid">
                    <div className="testimonial-card">
                      <p>
                        &ldquo;La limpieza energética me ayudó a liberar una
                        carga emocional que venía sosteniendo desde hacía años.
                        Sentí un cambio inmediato y una profunda sensación de
                        paz.&rdquo;
                      </p>

                      <h4>María G.</h4>
                      <span>Limpieza Energética Integral</span>
                    </div>

                    <div className="testimonial-card">
                      <p>
                        &ldquo;La lectura me dio claridad sobre una situación
                        que no lograba comprender. Me fui con respuestas
                        concretas y mucha tranquilidad.&rdquo;
                      </p>

                      <h4>Laura M.</h4>
                      <span>Tarot Terapéutico</span>
                    </div>

                    <div className="testimonial-card">
                      <p>
                        &ldquo;Pude entender el propósito de un vínculo
                        importante en mi vida y encontrar paz en el proceso. Fue
                        una experiencia transformadora.&rdquo;
                      </p>

                      <h4>Carolina R.</h4>
                      <span>Lectura Vincular</span>
                    </div>
                  </div>
                </section>

                <section id="faq" className="faq">
                  <h2>Preguntas frecuentes</h2>

                  <div className="faq-list">
                    <div className="faq-item">
                      <h3>¿Las sesiones son presenciales o a distancia?</h3>
                      <p>
                        Las sesiones se realizan a distancia. La energía no
                        necesita presencia física para ser trabajada.
                      </p>
                    </div>

                    <div className="faq-item">
                      <h3>¿Qué recibo después de la sesión?</h3>
                      <p>
                        Recibís una devolución completa con el trabajo
                        realizado, mensajes canalizados y recomendaciones para
                        sostener el proceso.
                      </p>
                    </div>

                    <div className="faq-item">
                      <h3>¿Necesito tener experiencia previa?</h3>
                      <p>
                        No. Solo necesitás abrirte al proceso y elegir el
                        servicio que más resuene con tu momento actual.
                      </p>
                    </div>

                    <div className="faq-item">
                      <h3>¿Cómo reservo mi sesión?</h3>
                      <p>
                        Podés escribirme por WhatsApp y coordinamos juntas el
                        servicio, día y forma de entrega.
                      </p>
                    </div>
                  </div>
                </section>

                <section id="contacto" className="contact">
                  <h2>¿Lista para comenzar tu transformación?</h2>

                  <p className="contact-subtitle">
                    Estoy aquí para acompañarte en tu proceso.
                  </p>

                  <a
                    className="contact-button"
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Agendar por WhatsApp
                  </a>
                </section>

                <a
                  className="whatsapp"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                >
                  <svg viewBox="0 0 32 32" width="38" height="38" fill="white">
                    <path d="M16.01 3C8.83 3 3 8.82 3 15.99c0 2.3.6 4.54 1.74 6.5L3 29l6.66-1.7A12.92 12.92 0 0 0 16.01 29C23.18 29 29 23.18 29 15.99 29 8.82 23.18 3 16.01 3Zm0 23.8c-2.02 0-3.98-.54-5.7-1.56l-.4-.24-3.95 1.01 1.05-3.84-.26-.4a10.77 10.77 0 0 1-1.56-5.58c0-5.96 4.85-10.8 10.82-10.8 5.96 0 10.8 4.84 10.8 10.8 0 5.97-4.84 10.81-10.8 10.81Zm5.93-8.08c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.52-.16-.74.16-.22.32-.85 1.04-1.04 1.26-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.86-1.6-1.92-1.8-2.24-.19-.32-.02-.5.14-.66.15-.15.32-.38.48-.57.16-.2.22-.32.32-.54.11-.22.06-.4-.03-.57-.08-.16-.74-1.78-1.02-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.11 1.32 3.33c.16.22 2.28 3.48 5.52 4.88.77.33 1.38.53 1.85.68.78.25 1.48.21 2.04.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38Z" />
                  </svg>
                </a>
              </main>
            </>
          }
        />

        <Route path="/servicios" element={<ServiciosDetalle />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
