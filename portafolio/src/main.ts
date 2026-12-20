import { Component, signal } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { PdfViewer } from "./pdf-viewer";
import { DraggableFab } from "./draggable-fab";

type Topic = "Todos" | "Frontend" | "Backend y datos" | "IA";
type MediaAsset = { title: string; url: string; kind: "pdf" | "image" | "video" };
// Only reviewed, same-site assets belong here; never accept a URL from chat or query parameters.
const mediaAssets: Record<string, MediaAsset> = {
  cvEs: { title: "CV 2027 · Español", url: "/cv/CV_2027_Donato_Aquino_Barrios.pdf", kind: "pdf" },
  cvEn: { title: "CV 2027 · English", url: "/cv/CV_2027_Donato_Aquino_Barrios_EN.pdf", kind: "pdf" },
  portrait: { title: "Donato Aquino Barrios · Foto profesional", url: "/images/donato-aquino.jpg", kind: "image" },
};

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, FormsModule, PdfViewer, DraggableFab],
  template: `
    <a class="skip" href="#contenido">Saltar al contenido</a>
    <header class="topbar shell">
      <a class="wordmark" href="#inicio" aria-label="Donato Aquino, inicio"
        ><span class="monogram">DA<span>↗</span></span
        ><span
          >DONATO AQUINO<span class="brand-sub">DESARROLLO & DATOS</span></span
        ></a
      >
      <nav aria-label="Navegación principal">
        <a href="#proyectos">Proyectos</a><a href="#experiencia">Experiencia</a
        ><a href="#herramientas">Stack</a
        ><a class="nav-contact" href="#contacto">Hablemos <span>↗</span></a>
      </nav>
    </header>
    <main id="contenido">
      <section id="inicio" class="hero shell">
        <div class="hero-art" aria-hidden="true"></div>
        <div class="hero-copy">
          <div class="eyebrow">
            <span class="live-dot"></span> DESARROLLADOR FULL STACK · MÉXICO
          </div>
          <h1>Del dato<br />al <span class="gradient">producto.</span></h1>
          <p class="hero-lead">
            Interfaces claras. Sistemas conectados.<br />Datos que trabajan a tu
            favor.
          </p>
          <p class="hero-intro">
            Soy <strong>Donato Aquino Barrios</strong>. Desarrollo soluciones
            con Angular, .NET y SQL; conecto procesos, información e
            inteligencia artificial.
          </p>
          <div class="actions">
            <a class="button primary" href="#proyectos"
              >Explorar proyectos <span>↘</span></a
            ><a
              class="text-link"
              href="/cv/CV_2027_Donato_Aquino_Barrios.pdf"
              (click)="openMedia('cvEs', $event)"
              aria-haspopup="dialog"
              >Ver CV · Español ↗</a
            >
          </div>
          <div class="hero-meta">
            <span>⌁ Angular & SQL · +5 años</span
            ><span>◎ Remoto / home office</span>
          </div>
        </div>
        <aside class="profile-card">
          <div class="profile-top">
            <span class="tiny-label">PERFIL / 01</span
            ><span class="status-light">EN LÍNEA LOCAL</span>
          </div>
          <button class="portrait-preview" type="button" (click)="openMedia('portrait')" aria-label="Ampliar foto de Donato Aquino Barrios" aria-haspopup="dialog"><img
            class="portrait"
            src="/images/donato-aquino.jpg"
            alt="Donato Aquino Barrios"
            width="460"
            height="460"
          /></button>
          <div class="profile-bottom">
            <div>
              <strong>Donato Aquino</strong
              ><span>Full Stack · Datos · IA aplicada</span>
            </div>
            <span class="profile-arrow">↗</span>
          </div>
          <div class="profile-code">
            <span>const enfoque =</span> 'construir, comprobar, mejorar';
          </div>
        </aside>
      </section>
      <div class="stack-strip">
        <div class="shell">
          <span>ANGULAR</span><i>✦</i><span>.NET / MVC</span><i>✦</i
          ><span>SQL SERVER</span><i>✦</i><span>TERADATA</span><i>✦</i
          ><span>AZURE</span><i>✦</i><span>IA APLICADA</span>
        </div>
      </div>
      <section id="proyectos" class="section shell">
        <div class="section-heading">
          <div>
            <p class="eyebrow">01 / ESPECIALIDADES</p>
            <h2>
              Experiencia que se puede<br /><span class="muted">poner en práctica.</span>
            </h2>
          </div>
          <p class="section-note">
            Experiencia y herramientas documentadas en mi CV.<br />Sin divulgar información de clientes.
          </p>
        </div>
        <div class="tabs" role="group" aria-label="Filtrar proyectos">
          @for (tab of topics; track tab) {
            <button
              type="button"
              [class.active]="topic() === tab"
              [attr.aria-pressed]="topic() === tab"
              (click)="topic.set(tab)"
            >
              {{ tab }}
            </button>
          }
        </div>
        <div class="project-grid">
          @if (topic() === "Todos" || topic() === "Frontend") {
            <article class="project-card">
              <div class="project-visual">
                <div class="mock-toolbar"><span class="mini-logo">⌘</span><span>Desarrollo de interfaces</span><span class="mock-chip">Angular</span></div>
                <div class="specialty-visual">Interfaces claras.<br /><strong>Experiencias conectadas.</strong></div>
                <div class="mock-caption"><span>Angular Material · PrimeNG</span><span>Tailwind CSS</span></div>
              </div>
              <div class="project-body"><span class="project-number">01 / FRONTEND</span><h3>Del requerimiento<br />a la interfaz.</h3>
                <p>Experiencia en sistemas empresariales, comercio electrónico y portales con roles, catálogos, capacitación y reportes.</p>
                <div class="tags"><span>Angular</span><span>TypeScript</span><span>RxJS</span></div>
                <button class="project-link" (click)="openMedia('cvEs')">Consultar experiencia <span>↗</span></button>
              </div>
            </article>
          }
          @if (topic() === "Todos" || topic() === "Backend y datos") {
            <article class="project-card">
              <div class="project-visual code-visual">
                <div class="mock-toolbar"><span class="file-dot"></span><span>Integración y datos</span><span class="mock-chip">.NET + SQL</span></div>
                <div class="specialty-visual">APIs REST → ETL<br /><strong>SQL Server · Teradata</strong></div>
                <div class="code-status">Data Warehouse · Optimización de consultas</div>
              </div>
              <div class="project-body"><span class="project-number">02 / BACKEND Y DATOS</span><h3>Información que<br />sí se conecta.</h3>
                <p>Desarrollo de APIs .NET, procesos ETL con SSIS/DTSX y trabajo con SQL Server, Teradata y Data Warehouse.</p>
                <div class="tags"><span>C# / .NET</span><span>T-SQL</span><span>SSIS</span></div>
                <button class="project-link" (click)="openMedia('cvEs')">Ver trayectoria <span>↗</span></button>
              </div>
            </article>
          }
          @if (topic() === "Todos" || topic() === "IA") {
            <article class="project-card">
              <div class="project-visual assistant-visual">
                <div class="mock-toolbar"><span class="spark">✦</span><span>Donato · Asistente de IA</span></div>
                <div class="specialty-visual">Tu consulta.<br /><strong>Mi experiencia, explicada.</strong></div>
                <div class="source-line">Texto y voz generados con IA · Perfil profesional</div>
              </div>
              <div class="project-body"><span class="project-number">03 / IA APLICADA</span><h3>Conversemos sobre<br />lo que puedo aportar.</h3>
                <p>Consulta mi experiencia, herramientas y servicios con el asistente del portafolio, basado en información profesional aprobada.</p>
                <div class="tags"><span>OpenAI API</span><span>Contexto</span><span>Voz</span></div>
                <button class="project-link" (click)="openDemo('assistant')">Hablar con Donato <span>↗</span></button>
              </div>
            </article>
          }
        </div>
      </section>
      <section id="experiencia" class="section experience-section">
        <div class="shell experience-layout">
          <div>
            <p class="eyebrow">02 / EXPERIENCIA</p>
            <h2>
              Desarrollar.<br />Conectar.<br /><span class="gradient"
                >Resolver.</span
              >
            </h2>
            <p class="experience-intro">
              Más de cinco años en Angular y SQL. Aproximadamente dos años
              integrando IA a nivel intermedio.
            </p>
            <a
              class="text-link"
              href="/cv/CV_2027_Donato_Aquino_Barrios_EN.pdf"
              (click)="openMedia('cvEn', $event)"
              aria-haspopup="dialog"
              >CV · English ↗</a
            >
          </div>
          <div class="timeline">
            <article>
              <span class="timeline-dot"></span>
              <p class="tiny-label">2019 — ACTUALIDAD</p>
              <h3>Analista SQL / Full Stack Developer</h3>
              <h4>BSD Enterprise</h4>
              <p>
                Sistemas empresariales con Angular y .NET; ETL, Data Warehouse,
                Teradata, optimización SQL y participación en despliegues.
              </p>
            </article>
            <article>
              <span class="timeline-dot"></span>
              <p class="tiny-label">ACTUALIDAD</p>
              <h3>Desarrollo independiente</h3>
              <p>
                Comercio electrónico, portales con roles y permisos,
                capacitación, reportes, servicios programados e integración de
                asistentes con IA.
              </p>
            </article>
            <article>
              <span class="timeline-dot"></span>
              <p class="tiny-label">2016 — 2019</p>
              <h3>Desarrollo de software</h3>
              <h4>Xalapa Systems</h4>
              <p>
                Aplicaciones web y móviles híbridas, backend e integración de
                datos.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="herramientas" class="section shell">
        <div class="section-heading">
          <div>
            <p class="eyebrow">03 / HERRAMIENTAS</p>
            <h2>
              La tecnología,<br /><span class="muted"
                >al servicio de la solución.</span
              >
            </h2>
          </div>
        </div>
        <div class="skills-grid">
          @for (group of skillGroups; track group.name) {
            <article class="skill-group">
              <span class="skill-icon">{{ group.icon }}</span>
              <h3>{{ group.name }}</h3>
              <p>{{ group.text }}</p>
            </article>
          }
        </div>
        <div class="method-note">
          <span>✦</span>
          <p>
            <strong>IA como herramienta de desarrollo.</strong> Codex e
            incorporación de Claude para apoyar análisis, implementación,
            revisión y documentación. Integración de modelos mediante API; sin
            atribuir entrenamiento de modelos fundacionales ni certificaciones
            no documentadas.
          </p>
        </div>
      </section>
      <section id="contacto" class="section contact-section shell">
        <p class="eyebrow">04 / SIGUIENTE CONVERSACIÓN</p>
        <h2>¿Construimos<br /><span class="gradient">algo útil?</span></h2>
        <p>
          Desarrollo frontend y backend, integración de APIs, datos y
          automatización.<br />Disponible para conversar sobre oportunidades
          remotas.
        </p>
        <div class="actions">
          <a
            class="button primary"
            href="https://www.linkedin.com/in/donato-aquino-barrios-82096a58/"
            target="_blank"
            rel="noopener noreferrer"
            >Conectar en LinkedIn ↗</a
          ><a
            class="button secondary"
            href="https://github.com/donato-aquino-bsd"
            target="_blank"
            rel="noopener noreferrer"
            >Explorar GitHub ↗</a
          >
        </div>
        <nav class="profile-links" aria-label="Perfiles profesionales de Donato">
          <a href="https://github.com/donato-aquino-bsd" target="_blank" rel="noopener noreferrer"><span>GitHub</span><small>Código y documentación ↗</small></a>
          <a href="https://www.linkedin.com/in/donato-aquino-barrios-82096a58/" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><small>Trayectoria profesional ↗</small></a>
          <a href="https://torre.ai/donatoaquinobarrios" target="_blank" rel="noopener noreferrer"><span>Torre</span><small>Experiencia y habilidades ↗</small></a>
          <a href="https://www.workana.com/freelancer/5fcfcebb6b9312049c8748bb80bacdef" target="_blank" rel="noopener noreferrer"><span>Workana</span><small>Servicios profesionales ↗</small></a>
        </nav>
        <p class="language-note">
          Español nativo · Inglés de lectura intermedia, sin dominio
          conversacional.
        </p>
      </section>
    </main>
    <footer class="shell">
      <span>© {{ year }} Donato Aquino Barrios</span
      ><span>Angular + .NET · Portafolio local</span
      ><a href="#inicio">Volver arriba ↑</a>
    </footer>

    <span id="robot-move-help" class="visually-hidden">Arrastra el robot para moverlo. Con teclado usa las flechas; Inicio restaura su posición.</span>
    @if (!demo() && !media()) {
      <button class="assistant-fab" draggableFab type="button" (click)="openDemo('assistant')"
        aria-label="Abrir Donato, asistente de IA" aria-haspopup="dialog" aria-describedby="robot-move-help">
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
          <path d="M24 8V4M21 4h6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
          <rect x="8" y="12" width="32" height="27" rx="10" fill="#142b3b" stroke="currentColor" stroke-width="2" />
          <path d="M7 22H4v9h3M41 22h3v9h-3" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          <rect x="13" y="18" width="22" height="12" rx="5" fill="#09151f" />
          <circle cx="19" cy="24" r="2.5" fill="currentColor" /><circle cx="29" cy="24" r="2.5" fill="currentColor" />
          <path d="M19 34h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span>Donato<small>Asistente de IA</small></span>
      </button>
    }

    @if (media(); as asset) {
      <div class="dialog-backdrop media-backdrop" (click)="closeMedia()">
        <section class="media-dialog" role="dialog" aria-modal="true" aria-labelledby="media-title"
          (click)="$event.stopPropagation()" (keydown)="dialogKeydown($event)">
          <header>
            <div><span class="tiny-label">DOCUMENTOS Y MATERIAL PROFESIONAL</span><h2 id="media-title">{{ asset.title }}</h2></div>
            <button type="button" class="close" (click)="closeMedia()" aria-label="Cerrar visor">×</button>
          </header>
          <nav class="media-toolbar" aria-label="Controles del visor">
            <button type="button" (click)="toggleMediaFullscreen()">Pantalla completa</button>
            <a [href]="asset.url" target="_blank" rel="noopener noreferrer">Abrir aparte ↗</a>
            <a [href]="asset.url" download>Descargar ↓</a>
          </nav>
          <div class="media-stage">
            @switch (asset.kind) {
              @case ('pdf') { <portfolio-pdf [url]="asset.url" /> }
              @case ('image') { <img [src]="asset.url" [alt]="asset.title" class="media-image" /> }
              @case ('video') { <video [src]="asset.url" controls playsinline preload="metadata" [attr.aria-label]="asset.title"></video> }
            }
          </div>
          <p class="media-help">{{ mediaNotice() || 'Si tu navegador no muestra el archivo, puedes abrirlo aparte o descargarlo. En documentos PDF, utiliza las flechas y el zoom; puedes desplazar la página con el dedo.' }}</p>
        </section>
      </div>
    }

    @if (demo()) {
      <div class="dialog-backdrop assistant-backdrop" (click)="closeDemo()">
        <section class="demo-dialog assistant-dialog" role="dialog" aria-modal="true" aria-labelledby="demo-title" (click)="$event.stopPropagation()" (keydown)="dialogKeydown($event)">
          <header><div class="assistant-identity"><span class="ai-avatar" aria-hidden="true">⌘</span><div><span class="tiny-label">DONATO AQUINO BARRIOS</span><h2 id="demo-title">Donato <span class="ai-label">Asistente de IA</span></h2></div></div><button class="close" (click)="closeDemo()" aria-label="Cerrar asistente">×</button></header>
          <div class="assistant-scroll" aria-label="Conversación con Donato">
            <div class="ai-context-strip"><span class="context-dot" aria-hidden="true"></span><span>CONTEXTO PROFESIONAL</span><code aria-hidden="true">pregunta → contexto → respuesta</code></div>
            <div class="chat-history" aria-live="polite">
              @for (message of conversation(); track $index) {
                <div class="chat-message" [class.from-user]="message.role === 'user'">
                  <small>{{ message.role === 'user' ? 'TU CONSULTA' : 'DONATO · ASISTENTE DE IA' }}</small><p>{{ message.text }}</p>
                  @if (message.source) { <span class="source-line">Fuente: {{ message.source }}</span> }
                  @if (message.answerId) { <button type="button" class="listen-answer" (click)="playSpeech(message.answerId)">Escuchar respuesta</button> }
                </div>
              }
            </div>
          </div>
          <div class="assistant-footer">
            @if (assistantPanel() === 'settings') {
              <section id="assistant-settings" class="assistant-options" aria-label="Preferencias del asistente">
                <div class="options-title"><strong>Preferencias</strong><button type="button" (click)="assistantPanel.set(null)" aria-label="Cerrar preferencias">×</button></div>
                <label>Idioma de respuesta y voz<select [ngModel]="locale()" (ngModelChange)="setLocale($event)"><option value="es-MX">Español · México</option><option value="en-US">English · United States</option></select></label>
                <label>Voz<select [ngModel]="voice()" (ngModelChange)="setVoice($event)"><option value="cedar">Cedar · Predeterminada</option><option value="coral">Coral</option></select></label>
                <label>Velocidad<select [ngModel]="speechRate()" (ngModelChange)="setSpeechRate($event)"><option [ngValue]="0.75">Pausada · 0.75×</option><option [ngValue]="1">Normal · 1×</option><option [ngValue]="1.25">Ágil · 1.25×</option></select></label>
                <button type="button" class="reset-preferences" (click)="resetPreferences()">Restablecer valores iniciales</button>
              </section>
            }
            @if (assistantPanel() === 'terms') {
              <section id="assistant-terms" class="assistant-options" aria-label="Uso y privacidad del asistente">
                <div class="options-title"><strong>Uso y privacidad</strong><button type="button" (click)="assistantPanel.set(null)" aria-label="Cerrar condiciones">×</button></div>
                <p>Donato es un asistente de IA, no la persona. Su voz es generada por IA y responde sobre información profesional aprobada.</p>
                <p>Las consultas y el contexto reciente se procesan mediante OpenAI. No escribas datos sensibles. Las respuestas pueden contener errores; confirma con Donato cualquier dato relevante.</p>
                <p>No acepta contratos, envía mensajes ni realiza gestiones. Usa los perfiles profesionales para contactar a Donato.</p>
                <p>Sólo se recuerdan en este navegador tus preferencias de idioma, voz, velocidad y lectura. La conversación no se guarda de forma persistente en el portafolio. El audio reciente y las respuestas se conservan temporalmente en memoria para reproducirlos.</p>
              </section>
            }
            @if (audioUrl()) { <div class="ai-audio-card"><span class="audio-emblem" aria-hidden="true">◈</span><div><span class="audio-caption">VOZ GENERADA CON IA</span><audio id="assistant-audio" [src]="audioUrl()" preload="metadata" [muted]="audioMuted()" (loadedmetadata)="updateAudioState($event)" (timeupdate)="updateAudioState($event)" (play)="updateAudioState($event)" (pause)="updateAudioState($event)" (ended)="updateAudioState($event)"></audio>
                <div class="blue-audio-player" role="group" aria-label="Reproductor de voz de Donato">
                  <button type="button" class="audio-play" (click)="togglePlayback()" [attr.aria-label]="audioPlaying() ? 'Pausar voz' : 'Reproducir voz'">{{ audioPlaying() ? 'Ⅱ' : '▶' }}</button>
                  <span class="audio-time">{{ audioTime(audioCurrent()) }} / {{ audioTime(audioDuration()) }}</span>
                  <input type="range" class="audio-seek" min="0" [max]="audioDuration() || 0" step="0.1" [value]="audioCurrent()" (input)="seekAudio($event)" aria-label="Avance de la voz" [attr.aria-valuetext]="audioTime(audioCurrent()) + ' de ' + audioTime(audioDuration())" />
                  <button type="button" class="audio-mute" (click)="toggleMute()" [attr.aria-pressed]="audioMuted()" [attr.aria-label]="audioMuted() ? 'Activar sonido' : 'Silenciar voz'">{{ audioMuted() ? '◌' : '♫' }}</button>
                </div></div></div> }
            @if (audioNotice()) { <p class="source-line" role="status">{{ audioNotice() }}</p> }
            <form class="assistant-form" (ngSubmit)="askAssistant()">
              <label for="question">¿Qué te gustaría conocer sobre mi experiencia?</label>
              <div><input id="question" name="question" maxlength="500" [(ngModel)]="question" placeholder="Escribe tu pregunta sobre mi experiencia…" required /><button class="button primary" type="submit" [disabled]="busy()">{{ busy() ? 'Consultando…' : 'Enviar ↗' }}</button></div>
            </form>
            <nav class="assistant-bottom-controls" aria-label="Herramientas del asistente">
              <button type="button" (click)="toggleVoice()" [attr.aria-pressed]="voiceEnabled()">{{ voiceEnabled() ? '◉ Voz activada' : '◌ Voz desactivada' }}</button>
              <button type="button" (click)="stopAudio()" aria-label="Detener audio">■ Detener</button>
              <button type="button" (click)="togglePanel('settings')" [attr.aria-expanded]="assistantPanel() === 'settings'" aria-controls="assistant-settings">⚙ Preferencias</button>
              <button type="button" (click)="togglePanel('terms')" [attr.aria-expanded]="assistantPanel() === 'terms'" aria-controls="assistant-terms">Condiciones</button>
              @if (speechBusy()) { <span class="speech-status" role="status">Preparando voz…</span> }
            </nav>
          </div>
        </section>
      </div>
    }
  `,
})
class App {
  readonly media = signal<MediaAsset | null>(null);
  readonly mediaNotice = signal("");
  readonly year = new Date().getFullYear();
  readonly topics: Topic[] = ["Todos", "Frontend", "Backend y datos", "IA"];
  readonly topic = signal<Topic>("Todos");
  readonly demo = signal<string | null>(null);
  readonly voiceEnabled = signal(true);
  readonly assistantPanel = signal<'settings' | 'terms' | null>(null);
  readonly locale = signal('es-MX');
  readonly voice = signal('cedar');
  readonly speechRate = signal(1);
  private readonly syncViewport = () => document.documentElement.style.setProperty('--assistant-vh', (window.visualViewport?.height ?? window.innerHeight) + 'px');
  readonly speechBusy = signal(false);
  readonly audioUrl = signal('');
  readonly audioNotice = signal('');
  readonly audioPlaying = signal(false);
  readonly audioCurrent = signal(0);
  readonly audioDuration = signal(0);
  readonly audioMuted = signal(false);
  private speechRequest?: AbortController;
  private chatRequest?: AbortController;
  private readonly audioCache = new Map<string, string>();
  readonly busy = signal(false);
  question = "";
  readonly conversation = signal<
    { role: string; text: string; source?: string; answerId?: string }[]
  >([
    {
      role: "assistant",
      text: "Hola, soy Donato, el asistente de IA del portafolio de Donato Aquino Barrios. Mi voz es generada por inteligencia artificial. Puedo contarte sobre su experiencia, habilidades y servicios. ¿En qué puedo ayudarte?",
      source: "Perfil profesional aprobado",
      answerId: "portfolio-greeting",
    },
  ]);
  private lastTrigger: HTMLElement | null = null;
  readonly skillGroups = [
    {
      name: "Frontend",
      icon: "⌘",
      text: "Angular · TypeScript · RxJS · Angular Material · PrimeNG · Tailwind CSS · HTML / CSS / SCSS",
    },
    {
      name: "Backend",
      icon: "{ }",
      text: "C# · .NET / ASP.NET MVC · Entity Framework Core · APIs REST · Node.js · PHP",
    },
    {
      name: "Datos & DWH",
      icon: "▥",
      text: "SQL Server · Teradata · T-SQL · PostgreSQL · MySQL · SSIS / DTSX · SQL Server Agent",
    },
    {
      name: "Nube & entrega",
      icon: "↗",
      text: "Azure · máquinas virtuales · Docker · Git / GitHub · CI/CD · Windows / Linux · Postman",
    },
    {
      name: "IA & automatización",
      icon: "✦",
      text: "OpenAI API · Codex · incorporación de Claude · contexto · conocimiento · Python · PowerShell",
    },
    {
      name: "Colaboración",
      icon: "◎",
      text: "Slack · Linear · Visual Studio / VS Code · documentación · Excel · respaldos y recuperación",
    },
  ];
  constructor() {
    try {
      const prefs = JSON.parse(localStorage.getItem('donato-assistant-preferences') || '{}');
      if (['es-MX','en-US'].includes(prefs.locale)) this.locale.set(prefs.locale);
      if (['cedar','coral'].includes(prefs.voice)) this.voice.set(prefs.voice);
      if ([0.75,1,1.25].includes(prefs.rate)) this.speechRate.set(prefs.rate);
      if (typeof prefs.voiceEnabled === 'boolean') this.voiceEnabled.set(prefs.voiceEnabled);
      this.updateGreeting();
    } catch { /* A disabled store never prevents the conversation. */ }
    this.syncViewport();
    window.visualViewport?.addEventListener('resize',this.syncViewport);
    window.addEventListener('resize',this.syncViewport);
  }
  private savePreferences() {
    try { localStorage.setItem('donato-assistant-preferences',JSON.stringify({locale:this.locale(),voice:this.voice(),rate:this.speechRate(),voiceEnabled:this.voiceEnabled()})); } catch { /* Preferences remain usable for this visit. */ }
  }
  private updateGreeting() {
    const greeting = this.locale() === 'en-US'
      ? 'Hello, I am Donato, the AI assistant for Donato Aquino Barrios’s portfolio. My voice is generated by artificial intelligence. I can tell you about his experience, skills and professional services. How can I help you?'
      : 'Hola, soy Donato, el asistente de IA del portafolio de Donato Aquino Barrios. Mi voz es generada por inteligencia artificial. Puedo contarte sobre su experiencia, habilidades y servicios. ¿En qué puedo ayudarte?';
    this.conversation.update(rows => rows.map(row => row.answerId === 'portfolio-greeting' ? {...row,text:greeting} : row));
  }
  private resetPlayerForPreference() { this.stopAudio(); this.audioUrl.set(''); this.savePreferences(); }
  setLocale(value: string) { if (['es-MX','en-US'].includes(value)) { this.locale.set(value); this.updateGreeting(); this.resetPlayerForPreference(); } }
  setVoice(value: string) { if (['cedar','coral'].includes(value)) { this.voice.set(value); this.resetPlayerForPreference(); } }
  setSpeechRate(value: number) { if ([0.75,1,1.25].includes(value)) { this.speechRate.set(value); this.resetPlayerForPreference(); } }
  resetPreferences() { this.locale.set('es-MX'); this.voice.set('cedar'); this.speechRate.set(1); this.voiceEnabled.set(true); this.audioMuted.set(false); this.updateGreeting(); this.resetPlayerForPreference(); }
  togglePanel(panel: 'settings' | 'terms') { this.assistantPanel.update(current => current === panel ? null : panel); }
  private scrollConversation() { setTimeout(() => { const scroll = document.querySelector('.assistant-scroll'); if (scroll) scroll.scrollTop = scroll.scrollHeight; }); }
  ngOnDestroy() { this.stopAudio(); this.chatRequest?.abort(); window.visualViewport?.removeEventListener('resize',this.syncViewport); window.removeEventListener('resize',this.syncViewport); for (const url of this.audioCache.values()) URL.revokeObjectURL(url); }
  // Guarda el disparador del modal para devolver el foco y mantiene las demostraciones separadas de los datos personales.
  openMedia(id: string, event?: Event) {
    if (!Object.hasOwn(mediaAssets, id)) return;
    event?.preventDefault();
    this.lastTrigger = (event?.currentTarget ?? document.activeElement) as HTMLElement;
    this.mediaNotice.set("");
    this.media.set(mediaAssets[id]);
    document.body.style.overflow = "hidden";
    setTimeout(() => document.querySelector<HTMLButtonElement>('.media-dialog .close')?.focus());
  }
  closeMedia() {
    this.media.set(null);
    document.body.style.overflow = "";
    if (document.fullscreenElement?.classList.contains("media-dialog")) void document.exitFullscreen().catch(() => {});
    setTimeout(() => {
      if (this.lastTrigger?.isConnected) this.lastTrigger.focus();
      else document.querySelector<HTMLButtonElement>('.assistant-fab')?.focus();
    });
  }
  async toggleMediaFullscreen() {
    const dialog = document.querySelector<HTMLElement>(".media-dialog");
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (dialog?.requestFullscreen) await dialog.requestFullscreen();
      else this.mediaNotice.set("Tu navegador no ofrece pantalla completa aquí. Puedes usar Abrir aparte.");
    } catch { this.mediaNotice.set("No se pudo ampliar a pantalla completa. El visor sigue disponible aquí o en Abrir aparte."); }
  }
  openDemo(name: string) {
    this.lastTrigger = document.activeElement as HTMLElement;
    this.assistantPanel.set(null);
    this.demo.set(name);
    if (name === "assistant" && this.voiceEnabled()) void this.playSpeech("portfolio-greeting");
    document.body.style.overflow = "hidden";
    setTimeout(() =>
      document.querySelector<HTMLButtonElement>(".demo-dialog .close")?.focus(),
    );
  }
  closeDemo() {
    this.stopAudio();
    this.assistantPanel.set(null);
    this.chatRequest?.abort();
    this.demo.set(null);
    document.body.style.overflow = "";
    setTimeout(() => {
      if (this.lastTrigger?.isConnected) this.lastTrigger.focus();
      else document.querySelector<HTMLButtonElement>('.assistant-fab')?.focus();
    });
  }
  // Mantiene la navegación de teclado dentro del diálogo y permite cerrarlo sin desplazar el foco al fondo.
  dialogKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      if (this.assistantPanel()) { this.assistantPanel.set(null); return; }
      if (this.media()) this.closeMedia();
      else this.closeDemo();
      return;
    }
    if (event.key !== "Tab") return;
    const controls = Array.from(
      (event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>(
        "button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),audio[controls]",
      ),
    );
    const first = controls[0],
      last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
  updateAudioState(event: Event) {
    const audio = event.target as HTMLAudioElement;
    this.audioPlaying.set(!audio.paused && !audio.ended);
    this.audioCurrent.set(audio.currentTime || 0);
    this.audioDuration.set(Number.isFinite(audio.duration) ? audio.duration : 0);
  }
  audioTime(value: number) {
    const seconds = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  }
  togglePlayback() {
    const audio = document.querySelector<HTMLAudioElement>('#assistant-audio');
    if (!audio) return;
    if (audio.paused) void audio.play().catch(() => this.audioNotice.set('No se pudo reproducir el audio. Prueba Escuchar respuesta.'));
    else audio.pause();
  }
  seekAudio(event: Event) {
    const audio = document.querySelector<HTMLAudioElement>('#assistant-audio');
    const value = Number((event.target as HTMLInputElement).value);
    if (audio && Number.isFinite(audio.duration) && Number.isFinite(value)) audio.currentTime = Math.max(0, Math.min(value, audio.duration));
  }
  toggleMute() {
    const audio = document.querySelector<HTMLAudioElement>('#assistant-audio');
    if (audio) { audio.muted = !audio.muted; this.audioMuted.set(audio.muted); }
  }
  toggleVoice() {
    this.voiceEnabled.update(value => !value);
    this.savePreferences();
    if (!this.voiceEnabled()) this.stopAudio();
  }
  stopAudio() {
    this.speechRequest?.abort();
    document.querySelector<HTMLAudioElement>('#assistant-audio')?.pause();
    this.speechBusy.set(false);
  }
  async playSpeech(answerId: string) {
    this.stopAudio();
    this.audioNotice.set('');
    this.audioCurrent.set(0);
    this.audioDuration.set(0);
    const controller = new AbortController();
    this.speechRequest = controller;
    this.speechBusy.set(true);
    try {
      const cacheKey = [answerId,this.locale(),this.voice(),this.speechRate()].join('|');
      let url = this.audioCache.get(cacheKey);
      if (!url) {
        const response = await fetch('/api/assistant/speech', {method:'POST', headers:{'Content-Type':'application/json'},body:JSON.stringify({answerId,locale:this.locale(),voice:this.voice(),rate:this.speechRate()}),signal:controller.signal});
        if (!response.ok) {
          const error = await response.json().catch(() => null);
          throw new Error(error?.error || 'La voz no está disponible por ahora. Puedes leer la respuesta.');
        }
        const blob = await response.blob();
        if (!blob.type.startsWith('audio/') || !blob.size) throw new Error('No se recibió un audio válido.');
        url = URL.createObjectURL(blob);
        if (this.audioCache.size >= 4) {
          const oldest = this.audioCache.keys().next().value!;
          URL.revokeObjectURL(this.audioCache.get(oldest)!);
          this.audioCache.delete(oldest);
        }
        this.audioCache.set(cacheKey,url);
      }
      if (controller.signal.aborted || !this.demo()) return;
      this.audioUrl.set(url);
      setTimeout(() => {
        if (controller.signal.aborted || !this.demo()) return;
        const audio = document.querySelector<HTMLAudioElement>('#assistant-audio');
        if (audio) { audio.currentTime = 0; void audio.play().catch(() => this.audioNotice.set('Pulsa reproducir en el audio para escuchar.')); }
      });
    } catch (error) {
      if (!controller.signal.aborted) this.audioNotice.set(error instanceof Error ? error.message : 'La voz no está disponible. La respuesta escrita sigue aquí.');
    } finally { if (this.speechRequest === controller) this.speechBusy.set(false); }
  }
  async askAssistant() {
    const text = this.question.trim();
    if (!text || this.busy()) return;
    const history = this.conversation().filter(row => row.answerId !== 'portfolio-greeting').slice(-6).map(({role,text}) => ({role,text}));
    this.question = '';
    this.busy.set(true);
    const controller = new AbortController();
    this.chatRequest = controller;
    this.conversation.update(rows => [...rows.slice(-11),{role:'user',text}]);
    this.scrollConversation();
    try {
      const response = await fetch('/api/assistant/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:text,history,locale:this.locale()}),signal:controller.signal});
      const answer = await response.json().catch(() => null);
      if (!response.ok) throw new Error(answer?.error || 'Se alcanzó el límite de consultas. Puedes seguir revisando el CV.');
      this.conversation.update(rows => [...rows,{role:'assistant',text:answer.answer,source:answer.source,answerId:answer.answerId}]);
      this.scrollConversation();
      if (this.voiceEnabled() && this.demo()) void this.playSpeech(answer.answerId);
    } catch (error) {
      if (!controller.signal.aborted) this.conversation.update(rows => [...rows,{role:'assistant',text:error instanceof Error ? error.message : 'No se pudo completar la consulta. Puedes consultar el CV y los perfiles.'}]);
    } finally { if (this.chatRequest === controller) this.busy.set(false); }
  }
}
bootstrapApplication(App).catch((error) => console.error(error));
