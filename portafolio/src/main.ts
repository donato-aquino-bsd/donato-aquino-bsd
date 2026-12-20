import { Component, computed, signal } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

type Order = {
  id: number;
  client: string;
  status: string;
  amount: number;
  region: string;
};
type Topic = "Todos" | "Frontend" | "Backend y datos" | "IA";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, FormsModule],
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
              target="_blank"
              rel="noopener"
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
          <img
            class="portrait"
            src="/images/donato-aquino.jpg"
            alt="Donato Aquino Barrios"
            width="460"
            height="460"
          />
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
            <p class="eyebrow">01 / TRABAJO SELECCIONADO</p>
            <h2>
              Ideas que se pueden<br /><span class="muted">explorar.</span>
            </h2>
          </div>
          <p class="section-note">
            Casos demostrativos inspirados en capacidades reales.<br />Datos
            ficticios. Sin información de clientes.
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
            <article class="project-card dashboard-card">
              <div class="project-visual">
                <div class="mock-toolbar">
                  <span class="mini-logo">⌘</span
                  ><span>Control de operaciones</span
                  ><span class="mock-chip">Angular</span>
                </div>
                <div class="mock-kpis">
                  <div><small>Pedidos demo</small><strong>06</strong></div>
                  <div><small>Flujo</small><strong>3 etapas</strong></div>
                </div>
                <div class="mini-chart" aria-hidden="true">
                  @for (height of bars; track $index) {
                    <span [style.height.%]="height"></span>
                  }
                </div>
                <div class="mock-caption">
                  <span>Filtros reactivos</span
                  ><span>Interfaz adaptable ↗</span>
                </div>
              </div>
              <div class="project-body">
                <span class="project-number">01 / FRONTEND</span>
                <h3>Una operación,<br />una vista clara.</h3>
                <p>
                  Panel Angular con filtros, indicadores y una tabla que
                  responde a lo que necesitas consultar.
                </p>
                <div class="tags">
                  <span>Angular</span><span>TypeScript</span
                  ><span>Signals</span>
                </div>
                <button class="project-link" (click)="openDemo('dashboard')">
                  Explorar demostración <span>↗</span>
                </button>
              </div>
            </article>
          }
          @if (topic() === "Todos" || topic() === "Backend y datos") {
            <article class="project-card">
              <div class="project-visual code-visual">
                <div class="mock-toolbar">
                  <span class="file-dot"></span><span>operaciones.sql</span
                  ><span class="mock-chip">.NET + SQL</span>
                </div>
                <pre><span class="syntax">SELECT</span> Estado,
       <span class="syntax">COUNT</span>(*) AS Pedidos,
       <span class="syntax">SUM</span>(Importe) AS Total
<span class="syntax">FROM</span> #PedidosDemo
<span class="syntax">WHERE</span> Region = &#64;Region
<span class="syntax">GROUP BY</span> Estado;</pre>
                <div class="code-status">
                  <span class="live-dot"></span> Datos acotados · consulta
                  reproducible
                </div>
              </div>
              <div class="project-body">
                <span class="project-number">02 / BACKEND Y DATOS</span>
                <h3>Información que<br />sí se conecta.</h3>
                <p>
                  API .NET con filtros y validación; ejemplo SQL Server para
                  agregación y paginación de datos.
                </p>
                <div class="tags">
                  <span>C# / .NET</span><span>REST</span><span>T-SQL</span>
                </div>
                <button class="project-link" (click)="openDemo('data')">
                  Ver API y consulta <span>↗</span>
                </button>
              </div>
            </article>
          }
          @if (topic() === "Todos" || topic() === "IA") {
            <article class="project-card">
              <div class="project-visual assistant-visual">
                <div class="mock-toolbar">
                  <span class="spark">✦</span><span>Donato · Asistente de IA</span
                  ><span class="mock-chip">Demo local</span>
                </div>
                <div class="bubble user">¿Cómo funciona el proceso?</div>
                <div class="bubble bot">
                  <span class="spark">✦</span>
                  <div>
                    Una respuesta sustentada.<br /><small
                      >Conocimiento → contexto → respuesta</small
                    >
                  </div>
                </div>
                <div class="source-line">
                  ↳ Fuente identificada · Sin inventar datos
                </div>
              </div>
              <div class="project-body">
                <span class="project-number">03 / IA APLICADA</span>
                <h3>Automatizar con<br />criterio.</h3>
                <p>
                  Un flujo de consulta que distingue información disponible de
                  lo que necesita revisión humana.
                </p>
                <div class="tags">
                  <span>Conocimiento</span><span>Contexto</span
                  ><span>Trazabilidad</span>
                </div>
                <button class="project-link" (click)="openDemo('assistant')">
                  Probar flujo de conocimiento <span>↗</span>
                </button>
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
              target="_blank"
              rel="noopener"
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

    @if (!demo()) {
      <button class="assistant-fab" type="button" (click)="openDemo('assistant')"
        aria-label="Abrir Donato, asistente de IA — demostración local" aria-haspopup="dialog">
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
          <path d="M24 8V4M21 4h6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
          <rect x="8" y="12" width="32" height="27" rx="10" fill="#142b3b" stroke="currentColor" stroke-width="2" />
          <path d="M7 22H4v9h3M41 22h3v9h-3" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          <rect x="13" y="18" width="22" height="12" rx="5" fill="#09151f" />
          <circle cx="19" cy="24" r="2.5" fill="currentColor" /><circle cx="29" cy="24" r="2.5" fill="currentColor" />
          <path d="M19 34h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
        <span>Donato<small>Asistente de IA · Demo</small></span>
      </button>
    }

    @if (demo()) {
      <div class="dialog-backdrop" (click)="closeDemo()">
        <section
          class="demo-dialog"
          role="dialog"
          aria-modal="true"
          [attr.aria-labelledby]="'demo-title'"
          (click)="$event.stopPropagation()"
          (keydown)="dialogKeydown($event)"
        >
          <header>
            <div>
              <span class="tiny-label">LABORATORIO / DATOS FICTICIOS</span>
              <h2 id="demo-title">
                {{
                  demo() === "dashboard"
                    ? "Control de operaciones"
                    : demo() === "data"
                      ? "API y consulta SQL"
                      : "Donato · Asistente de IA"
                }}
              </h2>
            </div>
            <button
              class="close"
              (click)="closeDemo()"
              aria-label="Cerrar demostración"
            >
              ×
            </button>
          </header>
          <div class="demo-content">
            @if (demo() !== "assistant") {
              <p class="demo-notice">
                {{
                  apiConnected()
                    ? "API .NET local conectada"
                    : "Vista de datos ficticios; API local no conectada"
                }}
                · Sin datos de clientes.
              </p>
              <div class="demo-controls">
                <label
                  >Estado<select
                    [ngModel]="orderStatus()"
                    (ngModelChange)="orderStatus.set($event)"
                  >
                    <option value="Todos">Todos</option>
                    <option>Completado</option>
                    <option>En proceso</option>
                    <option>Pendiente</option>
                  </select></label
                ><label
                  >Buscar<input
                    type="search"
                    placeholder="Nombre del cliente demo"
                    [ngModel]="search()"
                    (ngModelChange)="search.set($event)"
                /></label>
              </div>
              <div class="demo-metrics">
                <div>
                  <small>Pedidos visibles</small
                  ><strong>{{ visibleOrders().length }}</strong>
                </div>
                <div>
                  <small>Importe ficticio</small
                  ><strong>{{
                    total() | currency: "MXN" : "symbol" : "1.0-0"
                  }}</strong>
                </div>
                <div><small>Estados</small><strong>3</strong></div>
              </div>
              <div class="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Folio</th>
                      <th>Cliente ficticio</th>
                      <th>Región</th>
                      <th>Estado</th>
                      <th>Importe</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (order of visibleOrders(); track order.id) {
                      <tr>
                        <td>#{{ order.id }}</td>
                        <td>{{ order.client }}</td>
                        <td>{{ order.region }}</td>
                        <td>
                          <span class="status-pill">{{ order.status }}</span>
                        </td>
                        <td>
                          {{
                            order.amount | currency: "MXN" : "symbol" : "1.0-0"
                          }}
                        </td>
                      </tr>
                    } @empty {
                      <tr>
                        <td colspan="5">
                          No hay coincidencias con estos filtros.
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
              @if (demo() === "data") {
                <h3>Diseño de la consulta</h3>
                <p>
                  El script SQL usa únicamente una tabla temporal de
                  demostración. La API de este sitio calcula sobre fixtures en
                  memoria; no está conectada a una base de clientes.
                </p>
                <pre class="sql-sample">{{ sqlSample }}</pre>
                <a
                  class="text-link"
                  href="/examples/operaciones-demo.sql"
                  download
                  >Descargar ejemplo T-SQL ↓</a
                >
                <p class="source-line">
                  API: GET /api/demo/orders?status=Completado · filtros y límite
                  de resultados en servidor.
                </p>
              }
            } @else {
              <p class="demo-notice">
                Demostración de recuperación de conocimiento local. No usa un
                modelo generativo ni consume API de IA.
              </p>
              <div class="chat-history" aria-live="polite">
                @for (message of conversation(); track $index) {
                  <div
                    class="chat-message"
                    [class.from-user]="message.role === 'user'"
                  >
                    <small>{{
                      message.role === "user"
                        ? "TU CONSULTA"
                        : "RESPUESTA CON FUENTE"
                    }}</small>
                    <p>{{ message.text }}</p>
                    @if (message.source) {
                      <span class="source-line"
                        >Fuente: {{ message.source }}</span
                      >
                    }
                  </div>
                }
              </div>
              <form class="assistant-form" (ngSubmit)="askAssistant()">
                <label for="question"
                  >Consulta sobre el proceso, los datos o el alcance</label
                >
                <div>
                  <input
                    id="question"
                    name="question"
                    maxlength="500"
                    [(ngModel)]="question"
                    placeholder="¿Se utilizan datos reales?"
                    required
                  /><button
                    class="button primary"
                    type="submit"
                    [disabled]="busy()"
                  >
                    {{ busy() ? "Consultando…" : "Consultar ↗" }}
                  </button>
                </div>
              </form>
              <p class="source-line">
                Si falta evidencia, el flujo reconoce la limitación y propone
                revisión humana.
              </p>
            }
          </div>
        </section>
      </div>
    }
  `,
})
class App {
  readonly year = new Date().getFullYear();
  readonly topics: Topic[] = ["Todos", "Frontend", "Backend y datos", "IA"];
  readonly topic = signal<Topic>("Todos");
  readonly bars = [24, 40, 33, 52, 45, 68, 60, 76, 69, 84, 78, 96];
  readonly demo = signal<string | null>(null);
  readonly apiConnected = signal(false);
  readonly orderStatus = signal("Todos");
  readonly search = signal("");
  readonly orders = signal<Order[]>([
    {
      id: 1001,
      client: "Estudio Norte",
      region: "Norte",
      status: "Completado",
      amount: 12400,
    },
    {
      id: 1002,
      client: "Proyecto Sur",
      region: "Sur",
      status: "En proceso",
      amount: 8600,
    },
    {
      id: 1003,
      client: "Taller Centro",
      region: "Centro",
      status: "Pendiente",
      amount: 5400,
    },
    {
      id: 1004,
      client: "Estudio Costa",
      region: "Sur",
      status: "Completado",
      amount: 15200,
    },
    {
      id: 1005,
      client: "Proyecto Uno",
      region: "Norte",
      status: "En proceso",
      amount: 9200,
    },
    {
      id: 1006,
      client: "Taller Nuevo",
      region: "Centro",
      status: "Completado",
      amount: 7800,
    },
  ]);
  readonly visibleOrders = computed(() =>
    this.orders().filter(
      (o) =>
        (this.orderStatus() === "Todos" || o.status === this.orderStatus()) &&
        o.client
          .toLocaleLowerCase("es")
          .includes(this.search().toLocaleLowerCase("es")),
    ),
  );
  readonly total = computed(() =>
    this.visibleOrders().reduce((sum, o) => sum + o.amount, 0),
  );
  readonly busy = signal(false);
  question = "";
  readonly conversation = signal<
    { role: string; text: string; source?: string }[]
  >([
    {
      role: "assistant",
      text: "Consulta cómo se revisa un requerimiento, qué datos utiliza esta demo o qué incluye su alcance.",
      source: "Base de demostración local",
    },
  ]);
  private lastTrigger: HTMLElement | null = null;
  readonly sqlSample =
    "SELECT Estado, COUNT(*) AS Pedidos, SUM(Importe) AS Total\nFROM #PedidosDemo\nWHERE (@Region IS NULL OR Region = @Region)\nGROUP BY Estado;";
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
    void this.loadOrders();
  }
  // Guarda el disparador del modal para devolver el foco y mantiene las demostraciones separadas de los datos personales.
  openDemo(name: string) {
    this.lastTrigger = document.activeElement as HTMLElement;
    this.demo.set(name);
    document.body.style.overflow = "hidden";
    setTimeout(() =>
      document.querySelector<HTMLButtonElement>(".demo-dialog .close")?.focus(),
    );
  }
  closeDemo() {
    this.demo.set(null);
    document.body.style.overflow = "";
    this.lastTrigger?.focus();
  }
  // Mantiene la navegación de teclado dentro del diálogo y permite cerrarlo sin desplazar el foco al fondo.
  dialogKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      this.closeDemo();
      return;
    }
    if (event.key !== "Tab") return;
    const controls = Array.from(
      (event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>(
        "button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled)",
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
  // Consulta únicamente el endpoint de demostración; el fallback visual se identifica como desconectado.
  async loadOrders() {
    try {
      const response = await fetch("/api/demo/orders");
      if (!response.ok) return;
      const data = await response.json();
      if (!Array.isArray(data.items)) return;
      this.orders.set(data.items);
      this.apiConnected.set(true);
    } catch {
      this.apiConnected.set(false);
    }
  }
  // Conserva un hilo acotado de la demo y muestra expresamente cuando el backend local no está disponible.
  async askAssistant() {
    const text = this.question.trim();
    if (!text || this.busy()) return;
    this.question = "";
    this.busy.set(true);
    this.conversation.update((rows) => [
      ...rows.slice(-7),
      { role: "user", text },
    ]);
    try {
      const response = await fetch("/api/demo/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      if (!response.ok) throw new Error("api-unavailable");
      const answer = await response.json();
      this.conversation.update((rows) => [
        ...rows,
        { role: "assistant", text: answer.answer, source: answer.source },
      ]);
    } catch {
      this.conversation.update((rows) => [
        ...rows,
        {
          role: "assistant",
          text: "La API local no está disponible. Inicia la tarea de .NET para probar la consulta; no se ha generado una respuesta de IA.",
        },
      ]);
    } finally {
      this.busy.set(false);
    }
  }
}
bootstrapApplication(App).catch((error) => console.error(error));
