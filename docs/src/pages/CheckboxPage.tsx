import { DocPage, Example, PropsTable, Section, ThemeKeys } from '../lib/doc';

export default function CheckboxPage() {
  return (
    <DocPage
      title="Checkbox"
      importName="Checkbox"
      description="A labelled checkbox with a round custom indicator. Clicking the label toggles it."
    >
      <Section title="Examples">
        <Example
          file="checkbox/Basic"
          title="Controlled"
          description="Pass checked together with onChange. Leave both out for an uncontrolled checkbox, and use defaultChecked to set its starting state."
        />
        <Example
          file="checkbox/Group"
          title="Group"
          description="Several checkboxes sharing one array of values."
        />
      </Section>

      <Section title="Props">
        <PropsTable
          rows={[
            { name: 'label', type: 'string', description: 'Text shown next to the indicator.' },
            { name: 'checked', type: 'boolean', description: 'Checked state when controlled.' },
            {
              name: 'onChange',
              type: 'ChangeEventHandler<HTMLInputElement>',
              description: 'Called when the user toggles it.',
            },
            { name: 'id', type: 'string', defaultValue: "''", description: 'id of the input.' },
            { name: 'containerClassName', type: 'string', description: 'Extra class on the wrapping label.' },
            {
              name: 'style',
              type: 'CSSProperties',
              description: 'Applied to the wrapping label, merged over the theme colour.',
            },
            {
              name: '...rest',
              type: 'InputHTMLAttributes',
              description: 'Any other input attribute (name, value, disabled...).',
            },
          ]}
        />
        <ThemeKeys keys={['checkBox.color']} />
      </Section>
    </DocPage>
  );
}
