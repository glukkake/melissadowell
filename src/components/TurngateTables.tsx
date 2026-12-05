import s from "./TurngateTables.module.css";

/* ------------------------------------------------------------------ *
 * The four table types, as a visual comparison for the Turngate case
 * study. Each card pairs a representative mini-rendering (built to the
 * real styling rules: Neutral 200 headers, zebra, 32/56px densities,
 * orange-pinned rows, link-styled list rows) with its purpose and the
 * rules that set it apart. Turngate's system is light-theme, so the
 * cards stay on a white canvas regardless of the page theme, matching
 * the design-system exhibit. All sample data is fabricated.
 * ------------------------------------------------------------------ */

type TagStyle = { bg: string; fg: string };
const SEV = {
  severe: { bg: "#FBE1D6", fg: "#DC3602" },
  high: { bg: "#FCE9D7", fg: "#AA611E" },
  med: { bg: "#FBF3D1", fg: "#B0890B" },
  low: { bg: "#E8EDFD", fg: "#003FC0" },
} as const;

function Tag({ style, children }: { style: TagStyle; children: React.ReactNode }) {
  return (
    <span className={s.tag} style={{ background: style.bg, color: style.fg }}>
      {children}
    </span>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={`${s.toggle}${on ? ` ${s.toggleOn}` : ""}`}
      role="img"
      aria-label={on ? "On" : "Off"}
    >
      <span className={s.knob} />
    </span>
  );
}

function Kebab() {
  return (
    <span className={s.kebab} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

/* ---- Mini renderings ---- */

function WidgetMini() {
  return (
    <div className={s.frameSm}>
      <table className={`${s.mt} ${s.mtWidget}`}>
        <thead>
          <tr>
            <th>Source</th>
            <th>Events</th>
            <th>Last seen</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Okta</td>
            <td>1,204</td>
            <td>2m ago</td>
          </tr>
          <tr>
            <td>Google Workspace</td>
            <td>980</td>
            <td>5m ago</td>
          </tr>
          <tr>
            <td>AWS</td>
            <td>412</td>
            <td>11m ago</td>
          </tr>
          <tr>
            <td>GitHub</td>
            <td>86</td>
            <td>22m ago</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function DataMini() {
  return (
    <div className={s.frameSm}>
      <div className={s.controlBar}>
        <span className={s.search}>Search events</span>
        <span className={s.ctrlChips}>
          <span className={s.ctrlChip}>Filters</span>
          <span className={s.ctrlChip}>Columns</span>
          <span className={s.ctrlChip}>Density</span>
          <span className={s.ctrlChip}>Export</span>
        </span>
      </div>
      <div className={s.scrollX}>
        <table className={`${s.mt} ${s.mtData}`}>
          <thead>
            <tr>
              <th>Actor</th>
              <th>Source</th>
              <th>Action</th>
              <th>Severity</th>
              <th>IP</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            <tr className={s.pinned}>
              <td className={s.strong}>svc-ci-runner</td>
              <td>AWS</td>
              <td>AssumeRole · prod</td>
              <td>
                <Tag style={SEV.severe}>Severe</Tag>
              </td>
              <td className={s.mono}>10.0.0.4</td>
              <td className={s.mono}>14:02</td>
            </tr>
            <tr>
              <td className={s.strong}>a.okafor</td>
              <td>Okta</td>
              <td>MFA reset</td>
              <td>
                <Tag style={SEV.high}>High</Tag>
              </td>
              <td className={s.mono}>10.0.0.9</td>
              <td className={s.mono}>13:58</td>
            </tr>
            <tr>
              <td className={s.strong}>j.chen</td>
              <td>GitHub</td>
              <td>Repo made public</td>
              <td>
                <Tag style={SEV.med}>Med</Tag>
              </td>
              <td className={s.mono}>10.0.1.2</td>
              <td className={s.mono}>13:51</td>
            </tr>
            <tr>
              <td className={s.strong}>m.realname</td>
              <td>Google Workspace</td>
              <td>Drive shared externally</td>
              <td>
                <Tag style={SEV.low}>Low</Tag>
              </td>
              <td className={s.mono}>10.0.2.7</td>
              <td className={s.mono}>13:47</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={s.pager}>
        <span className={s.pagerGhost}>‹</span>
        <span className={s.pageOn}>1</span>
        <span>2</span>
        <span>3</span>
        <span className={s.pagerGhost}>…</span>
        <span>›</span>
      </div>
    </div>
  );
}

function InteractiveMini() {
  return (
    <div className={s.frameSm}>
      <table className={`${s.mt} ${s.mtInteractive}`}>
        <thead>
          <tr>
            <th>Detection</th>
            <th>Source</th>
            <th>Status</th>
            <th aria-label="Action" />
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className={s.strong}>Impossible travel</td>
            <td>Okta</td>
            <td>
              <Toggle on />
            </td>
            <td className={s.actionCell}>
              <Kebab />
            </td>
          </tr>
          <tr>
            <td className={s.strong}>New admin grant</td>
            <td>Google Workspace</td>
            <td>
              <Toggle on />
            </td>
            <td className={s.actionCell}>
              <Kebab />
            </td>
          </tr>
          <tr>
            <td className={s.strong}>Public repo created</td>
            <td>GitHub</td>
            <td>
              <Toggle on={false} />
            </td>
            <td className={s.actionCell}>
              <Kebab />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function ListMini() {
  const items = [
    { label: "Prod AssumeRole spikes", meta: "12 results" },
    { label: "External Drive shares", meta: "8 results" },
    { label: "MFA resets this week", meta: "5 results" },
    { label: "New public repositories", meta: "3 results" },
  ];
  return (
    <div className={s.frameSm}>
      <ul className={s.list}>
        {items.map((it) => (
          <li key={it.label} className={s.listRow}>
            <span className={s.listLabel}>{it.label}</span>
            <span className={s.listMeta}>{it.meta}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---- Cards ---- */

type TableType = {
  n: string;
  key: string;
  title: string;
  purpose: string;
  rules: string[];
  used: string;
  Mini: () => React.JSX.Element;
};

const TYPES: TableType[] = [
  {
    n: "01",
    key: "widget",
    title: "Widget table",
    purpose: "A few rows on a dashboard, read-only.",
    rules: [
      "Medium 32px rows",
      "Hover to sort, nothing else",
      "Fits on screen, never scrolls, no pagination",
    ],
    used: "Trends, alert details, AI analytics",
    Mini: WidgetMini,
  },
  {
    n: "02",
    key: "data",
    title: "Data table",
    purpose: "Large grids you investigate, filter, and page through.",
    rules: [
      "32px rows, user-adjustable density",
      "Always-on control panel, pagination with an overflow warning",
      "Zebra striping; pinned rows flagged in orange",
    ],
    used: "The heat map",
    Mini: DataMini,
  },
  {
    n: "03",
    key: "interactive",
    title: "Interactive table",
    purpose: "Moderate grids you edit in place.",
    rules: [
      "Fixed 56px rows for toggles, tags, and controls",
      "In-line editing and an action column",
      "No show/hide or column pinning",
    ],
    used: "Detections, alerts, user management",
    Mini: InteractiveMini,
  },
  {
    n: "04",
    key: "list",
    title: "List table",
    purpose: "Lists and grids of links dressed as a table.",
    rules: [
      "Not a real table: link-styled rows",
      "Hover backgrounds, no zebra, bottom borders",
      "No controls, vertical scroll only",
    ],
    used: "Query Builder, saved queries",
    Mini: ListMini,
  },
];

export function TurngateTables() {
  return (
    <section className={s.wrap} aria-label="The four table types">
      {TYPES.map(({ n, key, title, purpose, rules, used, Mini }) => (
        <article key={key} className={s.card}>
          <div className={s.sample}>
            <Mini />
          </div>
          <div className={s.spec}>
            <p className={s.kicker}>
              <span className={s.num}>{n}</span> {title}
            </p>
            <p className={s.purpose}>{purpose}</p>
            <ul className={s.rules}>
              {rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className={s.used}>
              <span className={s.usedLabel}>Used in</span> {used}
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}
