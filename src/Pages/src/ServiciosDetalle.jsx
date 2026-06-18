import "./ServiciosDetalle.css";
import logo from "../images/logo.png";

const WHATSAPP_URL = "https://wa.me/5491131807064";

function ServiciosDetalle() {
  return (
    <main className="detalle-page">
      <header className="detalle-header">
        <a href="/" className="detalle-brand">
          <div className="detalle-logo">
            <img src={logo} alt="Vibra y Transforma" />
          </div>

          <div className="detalle-brand-text">
            Vibra y<br />
            Transforma
          </div>
        </a>

        <a href="/" className="detalle-home-btn">
          Volver al inicio
        </a>
      </header>

      <section id="limpiezas" className="detalle-card">
        <div className="detalle-image limpieza"></div>

        <div className="detalle-content">
          <h2>Limpiezas Energéticas</h2>
          <h3>Integrales con Péndulo</h3>

          <p>
            Un trabajo energético profundo orientado a elevar tu vibración,
            liberar bloqueos y recuperar el equilibrio necesario para avanzar
            con mayor bienestar en tu vida.
          </p>

          <div className="detalle-info-grid">
            <div className="info-box">
              <h4>¿Para quién está dirigida?</h4>
              <ul>
                <li>
                  Para personas que sienten cansancio, pesadez o falta de
                  energía sin una causa aparente.
                </li>
                <li>
                  Cuando sentís que las cosas no fluyen como te gustaría a pesar
                  de tus esfuerzos.
                </li>
                <li>
                  Para adultos o niños con dificultades para descansar o
                  conciliar el sueño.
                </li>
                <li>
                  Para quienes atraviesan enfermedades, duelos, separaciones o
                  cambios importantes.
                </li>
                <li>
                  Para hogares, negocios o espacios que necesitan armonización
                  energética.
                </li>
                <li>
                  Para mascotas que requieren acompañamiento energético y
                  equilibrio.
                </li>
              </ul>
            </div>

            <div className="info-box">
              <h4>¿Qué se trabaja?</h4>
              <ul>
                <li>
                  Limpieza de energías densas, bloqueantes o de baja vibración.
                </li>
                <li>Armonización de chakras y centros energéticos.</li>
                <li>Limpieza y fortalecimiento del aura.</li>
                <li>
                  Identificación y liberación de bloqueos emocionales o
                  personales.
                </li>
                <li>Protección y fortalecimiento del campo energético.</li>
                <li>
                  Elevación de la vibración para favorecer bienestar y
                  equilibrio.
                </li>
              </ul>
            </div>

            <div className="info-box">
              <h4>¿Qué recibís?</h4>
              <ul>
                <li>Una devolución escrita y completamente personalizada.</li>
                <li>
                  El detalle de los bloqueos y desequilibrios detectados durante
                  la limpieza.
                </li>
                <li>
                  Información sobre los aspectos energéticos trabajados en la
                  sesión.
                </li>
                <li>
                  Recomendaciones para sostener los cambios y continuar
                  fortaleciendo tu energía.
                </li>
                <li>
                  Un informe que podrás consultar siempre que lo necesites para
                  acompañar tu proceso.
                </li>
              </ul>
            </div>

            <div className="info-box valor-box">
              <h4>Valor</h4>
              <div className="valor-grande">$45.000</div>
              <span className="modalidad-box">100% a distancia</span>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="detalle-btn"
              >
                Reservar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="mesa" className="detalle-card">
        <div className="detalle-image mesa"></div>

        <div className="detalle-content">
          <h2>Mesa Cuántica</h2>
          <h3>Abre Caminos</h3>

          <p>
            Una sesión energética enfocada en transformar una situación
            específica de tu vida, identificando bloqueos y potenciando nuevas
            posibilidades para avanzar hacia el objetivo deseado.
          </p>

          <div className="detalle-info-grid">
            <div className="info-box">
              <h4>¿Para quién está dirigida?</h4>
              <ul>
                <li>
                  Para quienes sienten que una situación está estancada y no
                  logran avanzar.
                </li>
                <li>
                  Cuando deseás generar cambios en amor, trabajo, dinero, salud
                  o relaciones.
                </li>
                <li>
                  Para personas que atraviesan momentos de incertidumbre o
                  transición.
                </li>
                <li>
                  Cuando sentís que repetís patrones o situaciones que no podés
                  resolver.
                </li>
                <li>
                  Para quienes buscan potenciar oportunidades y abrir nuevos
                  caminos.
                </li>
              </ul>
            </div>

            <div className="info-box">
              <h4>¿Qué se trabaja?</h4>
              <ul>
                <li>
                  Identificación de bloqueos energéticos relacionados con el
                  objetivo elegido.
                </li>
                <li>
                  Limpieza y armonización de energías que interfieren en el
                  proceso.
                </li>
                <li>Potenciación de recursos y oportunidades disponibles.</li>
                <li>Reprogramación energética orientada al cambio deseado.</li>
                <li>
                  Apertura de caminos para favorecer el movimiento y la
                  evolución de la situación.
                </li>
              </ul>
            </div>

            <div className="info-box">
              <h4>¿Qué recibís?</h4>
              <ul>
                <li>Una devolución escrita y completamente personalizada.</li>
                <li>
                  El detalle de los bloqueos detectados y el trabajo energético
                  realizado.
                </li>
                <li>
                  Información sobre los aspectos que requieren mayor atención o
                  fortalecimiento.
                </li>
                <li>
                  Recomendaciones para acompañar y sostener los cambios
                  trabajados durante la sesión.
                </li>
              </ul>
            </div>

            <div className="info-box valor-box">
              <h4>Valor</h4>
              <div className="valor-grande">$50.000</div>
              <span className="modalidad-box">100% a distancia</span>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="detalle-btn"
              >
                Reservar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="tarot" className="detalle-card">
        <div className="detalle-image tarot"></div>

        <div className="detalle-content">
          <h2>Lectura de Tarot</h2>
          <h3>Evolutivo</h3>

          <p>
            El Tarot Evolutivo te permite observar una situación desde una nueva
            perspectiva, comprender qué aprendizajes están presentes y descubrir
            posibilidades que quizás hoy no estás viendo.
          </p>

          <div className="detalle-info-grid">
            <div className="info-box">
              <h4>¿Para quién está dirigida?</h4>
              <ul>
                <li>
                  Para quienes atraviesan una situación que les genera dudas o
                  incertidumbre.
                </li>
                <li>
                  Cuando necesitás una mirada diferente sobre un vínculo,
                  proyecto o decisión importante.
                </li>
                <li>
                  Para momentos de cambio, cierres de ciclo o nuevos comienzos.
                </li>
                <li>
                  Para personas interesadas en su desarrollo personal y
                  espiritual.
                </li>
                <li>
                  Cuando sentís que necesitás ordenar ideas y conectar con tu
                  intuición.
                </li>
              </ul>
            </div>

            <div className="info-box">
              <h4>¿Cómo funciona la consulta?</h4>
              <ul>
                <li>
                  Elegís el tema que deseás consultar: amor, trabajo, dinero,
                  relaciones o cualquier situación que necesites comprender
                  mejor.
                </li>
                <li>
                  Realizo una lectura general para analizar el contexto, las
                  energías presentes y los aspectos más relevantes del tema.
                </li>
                <li>
                  La consulta incluye además 3 preguntas específicas para
                  profundizar en aquello que más te interesa.
                </li>
                <li>
                  El objetivo es brindarte información y una nueva perspectiva
                  para que puedas tomar tus propias decisiones con mayor
                  seguridad.
                </li>
              </ul>
            </div>

            <div className="info-box">
              <h4>¿Qué recibís?</h4>
              <ul>
                <li>
                  Una devolución escrita y personalizada para que puedas
                  consultarla siempre que lo necesites.
                </li>
                <li>
                  La interpretación completa de la lectura general realizada
                  sobre tu tema.
                </li>
                <li>
                  El análisis detallado de las 3 preguntas que hayas elegido
                  realizar.
                </li>
                <li>
                  Una guía práctica para comprender mejor tu situación actual y
                  las posibilidades disponibles para vos.
                </li>
              </ul>
            </div>

            <div className="info-box valor-box">
              <h4>Valor</h4>
              <div className="valor-grande">$20.000</div>
              <span className="modalidad-box">100% a distancia</span>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="detalle-btn"
              >
                Reservar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ServiciosDetalle;
