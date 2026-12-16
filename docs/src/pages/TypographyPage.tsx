import { DocPage, Example, PropsTable, Section, ThemeKeys } from '../lib/doc';

export default function TypographyPage() {
  return (
    <DocPage
      title="Typography"
      importName="Typography"
      description="Headings and paragraphs that take their font and colour from the theme."
    >
      <Section title="Examples">
        <Example file="typography/Variants" title="Variants" />
        <Example file="typography/Styled" title="Custom style" />
      </Section>

      <Section title="Props">
        <PropsTable
          rows={[
            {
              name: 'variant',
              type: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'",
              defaultValue: "'p'",
              description: 'Element to render.',
            },
            { name: 'children', type: 'ReactNode', description: 'Text content.' },
            { name: 'style', type: 'CSSProperties', description: 'Merged over theme.font.' },
            { name: '...rest', type: 'HTMLAttributes', description: 'Any other attribute (id, className...).' },
          ]}
        />
        <ThemeKeys keys={['font']} />
      </Section>
    </DocPage>
  );
}
