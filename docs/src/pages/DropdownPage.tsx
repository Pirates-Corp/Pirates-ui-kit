import { DocPage, Example, PropsTable, Section, ThemeKeys } from '../lib/doc';

export default function DropdownPage() {
  return (
    <DocPage
      title="Dropdown"
      importName="Dropdown"
      description={
        <>
          A labelled select built on{' '}
          <a href="https://react-select.com/props" target="_blank" rel="noreferrer">
            react-select
          </a>{' '}
          and styled from your theme. It accepts every react-select prop.
        </>
      }
    >
      <Section title="Examples">
        <Example
          file="dropdown/Basic"
          title="Single select"
          description="Options are { value, label } objects. onChange receives the selected option."
          previewStyle={{ minHeight: '24rem', alignItems: 'flex-start' }}
        />
        <Example
          file="dropdown/Multi"
          title="Multi select"
          description="With isMulti, onChange receives an array of options."
          previewStyle={{ minHeight: '26rem', alignItems: 'flex-start' }}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          rows={[
            { name: 'label', type: 'ReactNode', description: 'Label shown above the select.' },
            { name: 'options', type: '{ value; label }[]', description: 'The choices.' },
            {
              name: 'value',
              type: 'Option | Option[] | null',
              description: 'Selected option(s) when controlled.',
            },
            { name: 'onChange', type: '(option) => void', description: 'Called with the new selection.' },
            { name: 'width', type: 'string', defaultValue: "'24.8rem'", description: 'Width of the control.' },
            {
              name: 'height',
              type: 'string',
              defaultValue: "'20px'",
              description: 'Height of the control. react-select keeps a 38px minimum.',
            },
            { name: 'containerClassName', type: 'string', description: 'Extra class on the wrapper.' },
            {
              name: '...rest',
              type: 'react-select Props',
              description: 'isMulti, isClearable, isSearchable, placeholder, isDisabled and so on.',
            },
          ]}
        />
        <ThemeKeys
          keys={['dropdown.color', 'dropdown.backgroundColor', 'dropdown.isFocused', 'textbox.label']}
        />
      </Section>
    </DocPage>
  );
}
