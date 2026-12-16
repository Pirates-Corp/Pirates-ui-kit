import { DocPage, Example, Section } from '../lib/doc';

export default function SwitchPage() {
  return (
    <DocPage
      title="Switch"
      importName="Switch"
      description="A sun/moon button that toggles the nearest ThemeProvider between its light and dark themes."
    >
      <Section title="Examples">
        <Example
          file="switch/Basic"
          title="Theme toggle"
          description="Try it: it switches this whole site, like the button in the header."
        />
      </Section>

      <Section title="Props">
        <p className="doc-muted">
          Switch takes no props. It must be rendered inside a ThemeProvider.
        </p>
      </Section>
    </DocPage>
  );
}
