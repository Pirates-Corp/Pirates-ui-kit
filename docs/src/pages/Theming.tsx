import themeSource from '../theme.ts?raw';
import { CodeBlock } from '../lib/code';
import { DocPage, Example, PropsTable, Section } from '../lib/doc';

const keys: [string, string, string][] = [
  ['colors.white', 'Button', 'Icon colour on buttons that have a variant'],
  ['icon.color', 'Button', 'Icon colour on the default button'],
  ['button.default', 'Button', 'Style object for buttons with no variant'],
  ['button.<variant>', 'Button', 'One style object per variant name you use'],
  ['font', 'Typography', 'Style object spread onto every text element'],
  ['card.backgroundColor', 'Card', 'Background of a regular card'],
  ['layoutCard.backgroundColor', 'Card', 'Background when layout is set'],
  ['checkBox.color', 'Checkbox', 'Label text colour'],
  ['textbox.label', 'Textbox, Datebox, Dropdown', 'Style object for field labels'],
  ['textbox.input', 'Textbox, Datebox', 'Style object for the input element'],
  ['dropdown.color', 'Dropdown', 'Text colour of control, value and options'],
  ['dropdown.backgroundColor', 'Dropdown', 'Background of control, menu and options'],
  ['dropdown.isFocused', 'Dropdown', 'Background of the focused option'],
  ['snackBar.success | error | info', 'Snackbar', 'Style object for each variant'],
  ['snackBar.icon.color', 'Snackbar', 'Default icon colour'],
];

export default function Theming() {
  return (
    <DocPage
      title="Theming"
      importName="ThemeProvider"
      description="ThemeProvider holds a light and a dark theme and passes the active one to every component below it. Switch toggles between the two."
    >
      <Section title="Setup">
        <CodeBlock
          code={`import { ThemeProvider } from 'pirates-ui-kit';

<ThemeProvider themeValues={{ light, dark }}>
  <App />
</ThemeProvider>`}
        />
        <p>
          The provider starts in light mode. Render a{' '}
          <a href="#/switch">Switch</a> anywhere inside it to let users toggle.
        </p>
      </Section>

      <Section title="Theme shape">
        <p>
          A theme is a plain object, and these are the keys the components
          read. Style objects go straight to React&#8217;s <code>style</code>{' '}
          prop, so any CSS property works in them.
        </p>
        <div className="props-table">
          <table>
            <thead>
              <tr>
                <th>Key</th>
                <th>Used by</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              {keys.map(([key, usedBy, purpose]) => (
                <tr key={key}>
                  <td>
                    <code className="prop-name">{key}</code>
                  </td>
                  <td>{usedBy}</td>
                  <td>{purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Complete example theme">
        <p>This site runs on the theme below. Copy it as a starting point.</p>
        <CodeBlock label="theme.ts" code={themeSource} />
      </Section>

      <Section title="Examples">
        <Example
          file="theme/Scoped"
          title="Nested provider"
          description="A second provider applies a different theme to one part of the page. It needs only the keys its children read."
        />
      </Section>

      <Section title="Props">
        <PropsTable
          rows={[
            {
              name: 'themeValues',
              type: '{ light: Theme; dark: Theme }',
              required: true,
              description: 'The two themes. The provider’s dark-mode state picks one.',
            },
            {
              name: 'children',
              type: 'ReactNode',
              description: 'The part of the app that uses the theme.',
            },
          ]}
        />
      </Section>
    </DocPage>
  );
}
