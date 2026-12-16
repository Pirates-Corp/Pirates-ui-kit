import { ComponentType, CSSProperties, ReactNode, useState } from 'react';
import { CodeBlock, CopyButton } from './code';

// Every file in src/examples is both rendered (live preview) and shown as
// source, so the code on the page is always the code that runs.
const modules = import.meta.glob<{ default: ComponentType }>(
  '../examples/**/*.tsx',
  { eager: true }
);
const sources = import.meta.glob<string>('../examples/**/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export const slug = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export function DocPage({
  title,
  description,
  importName,
  children,
}: {
  title: string;
  description: ReactNode;
  importName?: string;
  children: ReactNode;
}) {
  return (
    <article className="doc-page">
      <header className="doc-page__header">
        <h1>{title}</h1>
        <p className="doc-lede">{description}</p>
        {importName && (
          <CodeBlock
            label="import"
            code={`import { ${importName} } from 'pirates-ui-kit';`}
          />
        )}
      </header>
      {children}
    </article>
  );
}

export function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const id = slug(title);
  return (
    <section className="doc-section" aria-labelledby={id}>
      <h2 id={id}>
        <a href={`#${id}`} onClick={(e) => scrollToId(e, id)}>
          {title}
        </a>
      </h2>
      {children}
    </section>
  );
}

function scrollToId(e: React.MouseEvent, id: string) {
  // The URL hash is used for routing, so in-page anchors scroll manually.
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export function Example({
  file,
  title,
  description,
  previewStyle,
}: {
  file: string;
  title: string;
  description?: ReactNode;
  previewStyle?: CSSProperties;
}) {
  const key = `../examples/${file}.tsx`;
  const Demo = modules[key]?.default;
  const source = sources[key];
  const [showCode, setShowCode] = useState(true);

  if (!Demo || source === undefined) {
    return <p className="doc-error">Missing example: {file}</p>;
  }

  return (
    <div className="example">
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      <div className="example__card">
        <div className="example__preview" style={previewStyle}>
          <Demo />
        </div>
        <div className="example__toolbar">
          <button
            type="button"
            className="doc-btn"
            aria-expanded={showCode}
            onClick={() => setShowCode((v) => !v)}
          >
            {showCode ? 'Hide code' : 'Show code'}
          </button>
          <CopyButton text={source.trim()} />
        </div>
        {showCode && <CodeBlock code={source} bare />}
      </div>
    </div>
  );
}

export type PropRow = {
  name: string;
  type: string;
  defaultValue?: string;
  required?: boolean;
  description: ReactNode;
};

export function PropsTable({ rows, note }: { rows: PropRow[]; note?: ReactNode }) {
  return (
    <>
      <div className="props-table">
        <table>
          <thead>
            <tr>
              <th>Prop</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <td>
                  <code className="prop-name">{row.name}</code>
                  {row.required && <span className="badge">required</span>}
                </td>
                <td>
                  <code className="prop-type">{row.type}</code>
                </td>
                <td>{row.defaultValue ? <code>{row.defaultValue}</code> : '—'}</td>
                <td>{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="doc-muted">{note}</p>}
    </>
  );
}

export function ThemeKeys({ keys }: { keys: string[] }) {
  return (
    <p className="doc-muted">
      Theme keys read:{' '}
      {keys.map((k, i) => (
        <span key={k}>
          {i > 0 && ', '}
          <code>{k}</code>
        </span>
      ))}
    </p>
  );
}

export function Callout({
  tone = 'info',
  title,
  children,
}: {
  tone?: 'info' | 'warn';
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className={`callout callout--${tone}`} role="note">
      {title && <strong>{title}</strong>}
      <div>{children}</div>
    </div>
  );
}
