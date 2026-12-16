import { DocPage, Example, PropsTable, Section, ThemeKeys } from '../lib/doc';

export default function TextboxPage() {
  return (
    <DocPage
      title="Textbox"
      importName="Textbox"
      description="A labelled text input. Native input attributes are passed through, so it works in plain HTML forms."
    >
      <Section title="Examples">
        <Example file="textbox/Basic" title="Controlled" />
        <Example
          file="textbox/Form"
          title="In a form"
          description="required, minLength, name and autoComplete work as they do on a normal input."
        />
      </Section>

      <Section title="Props">
        <PropsTable
          rows={[
            { name: 'label', type: 'string', description: 'Label shown above the input.' },
            {
              name: 'type',
              type: 'string',
              defaultValue: "'text'",
              description: 'Input type. The kit styles text and password.',
            },
            { name: 'placeholder', type: 'string', description: 'Placeholder text.' },
            { name: 'value', type: 'string', description: 'Current value when controlled.' },
            {
              name: 'onChange',
              type: 'FormEventHandler<HTMLInputElement>',
              description: 'Read the new value from e.currentTarget.value.',
            },
            { name: 'required', type: 'boolean', description: 'Marks the field as required.' },
            { name: 'containerClassName', type: 'string', description: 'Extra class on the wrapper.' },
            { name: '...rest', type: 'HTMLProps<HTMLInputElement>', description: 'Any other input attribute.' },
          ]}
        />
        <ThemeKeys keys={['textbox.label', 'textbox.input']} />
      </Section>
    </DocPage>
  );
}
