import { DocPage, Example, PropsTable, Section } from '../lib/doc';

export default function SvgheadingPage() {
  return (
    <DocPage
      title="Svgheading"
      importName="Svgheading"
      description="An icon followed by a label, in a row. Handy for navigation items and section titles."
    >
      <Section title="Examples">
        <Example file="svgheading/Basic" title="Navigation list" />
      </Section>

      <Section title="Props">
        <PropsTable
          rows={[
            { name: 'iconName', type: 'string', description: 'Any Icon name. Drawn at 25px.' },
            { name: 'iconColor', type: 'string', description: 'Icon stroke colour.' },
            { name: 'value', type: 'ReactNode', description: 'Label text.' },
            { name: 'valueColor', type: 'string', description: 'Label colour.' },
          ]}
          note="Svgheading doesn't read the theme, so pass both colours yourself."
        />
      </Section>
    </DocPage>
  );
}
