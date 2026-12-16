import { DocPage, Example, PropsTable, Section, ThemeKeys } from '../lib/doc';

export default function CardPage() {
  return (
    <DocPage
      title="Card"
      importName="Card"
      description="A surface for grouping related content. Cards have no padding of their own: set it with style or className."
    >
      <Section title="Examples">
        <Example file="card/Basic" title="Basic" />
        <Example
          file="card/Layout"
          title="Layout card"
          description="Use layout for page or panel backgrounds that hold other cards."
        />
      </Section>

      <Section title="Props">
        <PropsTable
          rows={[
            { name: 'children', type: 'ReactNode', description: 'Card content.' },
            {
              name: 'layout',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Use the layoutCard background and drop the rounded corners and shadow.',
            },
            { name: 'className', type: 'string', description: 'Extra class added to the card.' },
            { name: 'style', type: 'CSSProperties', description: 'Merged over the background colour.' },
            { name: '...rest', type: 'HTMLProps<HTMLDivElement>', description: 'Any other div attribute.' },
          ]}
        />
        <ThemeKeys keys={['card.backgroundColor', 'layoutCard.backgroundColor']} />
      </Section>
    </DocPage>
  );
}
