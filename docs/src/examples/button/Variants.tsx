import { Button } from 'pirates-ui-kit';

// Each variant is a key under `theme.button` in your theme.
export default function ButtonVariants() {
  return (
    <div className="demo-row">
      <Button>Default</Button>
      <Button variant="primary">Primary</Button>
      <Button variant="success">Success</Button>
      <Button variant="danger">Danger</Button>
    </div>
  );
}
