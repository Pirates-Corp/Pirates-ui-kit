import { Callout, DocPage, Example, PropsTable, Section, ThemeKeys } from '../lib/doc';

export default function ButtonPage() {
  return (
    <DocPage
      title="Button"
      importName="Button"
      description="A themed button. Variants come from your theme, icons from the built-in icon set, and native button attributes are passed through."
    >
      <Section title="Examples">
        <Example file="button/Basic" title="Basic" />
        <Example
          file="button/Variants"
          title="Variants"
          description="variant picks a style object from theme.button. Add a key there to create a new variant."
        />
        <Example
          file="button/WithIcons"
          title="With icons"
          description="Pass any Icon name. Icons are white on variant buttons and use theme.icon.color on the default button."
        />
        <Example
          file="button/NativeProps"
          title="Native props and overrides"
          description="type, disabled, aria-* and event handlers go to the underlying button. style is merged over the theme style."
        />
      </Section>

      <Section title="Props">
        <PropsTable
          rows={[
            { name: 'children', type: 'ReactNode', description: 'Button label.' },
            {
              name: 'variant',
              type: 'string',
              defaultValue: 'default',
              description: 'Key under theme.button to style with.',
            },
            {
              name: 'iconRightName',
              type: 'string',
              description: 'Icon name. Currently rendered before the label.',
            },
            {
              name: 'iconLeftName',
              type: 'string',
              description: 'Icon name. Currently rendered after the label.',
            },
            { name: 'className', type: 'string', description: 'Extra class added to the button.' },
            { name: 'style', type: 'CSSProperties', description: 'Merged over the theme style.' },
            {
              name: '...rest',
              type: 'HTMLProps<HTMLButtonElement>',
              description: 'Any other button attribute or event handler.',
            },
          ]}
        />
        <ThemeKeys keys={['button.default', 'button.<variant>', 'colors.white', 'icon.color']} />
        <Callout tone="warn" title="Icon placement">
          In the current implementation the icon props are swapped:{' '}
          <code>iconRightName</code> shows on the left and{' '}
          <code>iconLeftName</code> on the right.
        </Callout>
      </Section>
    </DocPage>
  );
}
