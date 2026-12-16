import { CodeBlock } from '../lib/code';
import { Callout, DocPage, Section } from '../lib/doc';

const components: [string, string, string][] = [
  ['button', 'Button', 'themed button with variants and icons'],
  ['card', 'Card', 'surface for grouping content'],
  ['checkbox', 'Checkbox', 'labelled checkbox'],
  ['datebox', 'Datebox', 'labelled date input'],
  ['dropdown', 'Dropdown', 'themed react-select'],
  ['icon', 'Icon', 'built-in SVG icon set'],
  ['radiobutton', 'Radiobutton', 'single choice in a group'],
  ['snackbar', 'Snackbar', 'timed toast message'],
  ['svgheading', 'Svgheading', 'icon with a label'],
  ['switch', 'Switch', 'light/dark toggle'],
  ['textbox', 'Textbox', 'labelled text input'],
  ['typography', 'Typography', 'themed headings and text'],
  ['theming', 'ThemeProvider', 'supplies the theme'],
];

export default function GettingStarted() {
  return (
    <DocPage
      title="Getting started"
      description="Pirates UI Kit is a small set of themeable React components: form inputs, buttons, cards, a snackbar and an icon set. Every component takes its colours from a theme you supply, with light and dark modes."
    >
      <Section title="Install">
        <CodeBlock label="shell" code="npm install pirates-ui-kit react-select" />
        <p>
          The kit needs <code>react</code> and <code>react-dom</code> 18.{' '}
          <code>react-select</code> is used by <a href="#/dropdown">Dropdown</a>.
        </p>
      </Section>

      <Section title="Base styles">
        <p>
          Component sizes are written in <code>rem</code> on a 10px base, and
          text uses the <code>--font-family</code> CSS variable. Add this to
          your global stylesheet:
        </p>
        <CodeBlock
          label="css"
          code={`html {
  font-size: 62.5%; /* 1rem = 10px */
}

:root {
  --font-family: 'Inter', system-ui, sans-serif;
}`}
        />
      </Section>

      <Section title="Wrap your app">
        <p>
          Every component reads its colours from <code>ThemeProvider</code>, so
          the provider must sit above them in the tree. Pass a{' '}
          <code>light</code> and a <code>dark</code> theme. See{' '}
          <a href="#/theming">Theming</a> for the full shape.
        </p>
        <CodeBlock
          code={`import { createRoot } from 'react-dom/client';
import { ThemeProvider } from 'pirates-ui-kit';
import { themeValues } from './theme';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider themeValues={themeValues}>
    <App />
  </ThemeProvider>
);`}
        />
        <Callout tone="warn" title="Without a provider">
          Outside a <code>ThemeProvider</code> the theme is empty, and
          components throw when they read keys such as{' '}
          <code>theme.button.default</code>.
        </Callout>
      </Section>

      <Section title="Use a component">
        <CodeBlock
          code={`import { Button, Switch } from 'pirates-ui-kit';

export default function Toolbar() {
  return (
    <header>
      <Button variant="primary" iconRightName="plus">New member</Button>
      <Switch />
    </header>
  );
}`}
        />
      </Section>

      <Section title="Components">
        <p>Everything the package exports:</p>
        <ul className="doc-list">
          {components.map(([id, name, blurb]) => (
            <li key={id}>
              <a href={`#/${id}`}>{name}</a>: {blurb}
            </li>
          ))}
        </ul>
      </Section>
    </DocPage>
  );
}
