import { DocPage, Example, PropsTable, Section, ThemeKeys } from '../lib/doc';

export default function DateboxPage() {
  return (
    <DocPage
      title="Datebox"
      importName="Datebox"
      description="A labelled native date input. The calendar icon is inverted in dark mode so it stays visible."
    >
      <Section title="Examples">
        <Example
          file="datebox/Basic"
          title="Controlled with limits"
          description="value is an ISO date string (YYYY-MM-DD). min and max limit the picker."
        />
      </Section>

      <Section title="Props">
        <PropsTable
          rows={[
            { name: 'label', type: 'string', description: 'Label shown above the input.' },
            { name: 'value', type: 'string', description: 'Date as YYYY-MM-DD.' },
            {
              name: 'onChange',
              type: 'FormEventHandler<HTMLInputElement>',
              description: 'Read the new value from e.currentTarget.value.',
            },
            { name: 'min / max', type: 'string', description: 'Earliest and latest allowed dates.' },
            { name: 'containerClassName', type: 'string', description: 'Extra class on the wrapper.' },
            {
              name: '...rest',
              type: 'HTMLProps<HTMLInputElement>',
              description: 'Any other input attribute. type is always "date".',
            },
          ]}
        />
        <ThemeKeys keys={['textbox.label', 'textbox.input']} />
      </Section>
    </DocPage>
  );
}
