import { CodeBlock } from '../lib/code';
import { Callout, DocPage, Example, PropsTable, Section, ThemeKeys } from '../lib/doc';

export default function SnackbarPage() {
  return (
    <DocPage
      title="Snackbar"
      importName="Snackbar, type ISnackBarOptions"
      description="A short message that slides in and hides itself after a delay. Its options live in your state, and it sets isShow back to false when its timer ends."
    >
      <Section title="Usage">
        <p>
          Keep the options in state, render the Snackbar once, and set{' '}
          <code>isShow: true</code> to open it.
        </p>
        <CodeBlock
          code={`const [options, setOptions] = useState<ISnackBarOptions>({
  variant: 'success', // 'success' | 'error' | 'info'
  message: 'Saved',
  isShow: false,
});

<Button onClick={() => setOptions({ ...options, isShow: true })}>Save</Button>
<Snackbar snackBarOptions={options} setSnackBarOptions={setOptions} />`}
        />
        <Callout title="Positioning">
          The snackbar is <code>position: absolute</code>: centred
          horizontally, 10% from the top of its nearest positioned ancestor.
          Render it inside a container with <code>position: relative</code>,
          or near the app root.
        </Callout>
      </Section>

      <Section title="Examples">
        <Example
          file="snackbar/Variants"
          title="Variants"
          description="Each variant has its own colours and default icon."
          previewStyle={{ minHeight: '22rem', alignItems: 'flex-end' }}
        />
        <Example
          file="snackbar/CustomContent"
          title="Custom icon, timer and action"
          description="renderComponent adds any element after the message, such as an Undo button."
          previewStyle={{ minHeight: '22rem', alignItems: 'flex-end' }}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          rows={[
            {
              name: 'snackBarOptions',
              type: 'ISnackBarOptions',
              required: true,
              description: 'Current options (see below).',
            },
            {
              name: 'setSnackBarOptions',
              type: 'Dispatch<SetStateAction<ISnackBarOptions>>',
              required: true,
              description: 'The state setter. Used to hide the snackbar when the timer ends.',
            },
          ]}
        />
        <h3 className="doc-h3">ISnackBarOptions</h3>
        <PropsTable
          rows={[
            { name: 'message', type: 'string', required: true, description: 'Text to show.' },
            { name: 'isShow', type: 'boolean', required: true, description: 'Set to true to open.' },
            {
              name: 'variant',
              type: "'success' | 'error' | 'info'",
              required: true,
              description: 'Colours and default icon.',
            },
            {
              name: 'timmer',
              type: 'number',
              defaultValue: '5000',
              description: 'Milliseconds before it hides. The prop name is spelled timmer.',
            },
            {
              name: 'iconName',
              type: 'string',
              description: 'Overrides the icon. Defaults: checkCircle, xcircle, warning.',
            },
            { name: 'iconColor', type: 'string', description: 'Overrides the icon colour.' },
            { name: 'renderComponent', type: 'ReactElement', description: 'Element rendered after the message.' },
          ]}
        />
        <ThemeKeys keys={['snackBar.success', 'snackBar.error', 'snackBar.info', 'snackBar.icon.color']} />
      </Section>
    </DocPage>
  );
}
