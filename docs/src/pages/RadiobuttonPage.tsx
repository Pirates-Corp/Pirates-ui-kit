import { Callout, DocPage, Example, PropsTable, Section } from '../lib/doc';

export default function RadiobuttonPage() {
  return (
    <DocPage
      title="Radiobutton"
      importName="Radiobutton"
      description="One choice in a group. Render one per option with the same group name, and keep the selection in state."
    >
      <Section title="Examples">
        <Example file="radiobutton/Basic" title="Group" />
      </Section>

      <Section title="Props">
        <PropsTable
          rows={[
            {
              name: 'group',
              type: 'string',
              required: true,
              description: 'Shared name for every option in the group.',
            },
            {
              name: 'value',
              type: 'string',
              required: true,
              description: 'Option value, also shown as its label.',
            },
            { name: 'checked', type: 'boolean', required: true, description: 'Whether this option is selected.' },
            {
              name: 'handleClick',
              type: 'MouseEventHandler<HTMLInputElement>',
              required: true,
              description: 'Called on click. Read the value from e.currentTarget.value.',
            },
          ]}
        />
        <Callout tone="warn" title="Current limitations">
          Only these four props are supported. The label text isn&#8217;t
          linked to the input, so clicking the text doesn&#8217;t select the
          option. React logs a warning about <code>checked</code> without{' '}
          <code>onChange</code>, which you can ignore.
        </Callout>
      </Section>
    </DocPage>
  );
}
