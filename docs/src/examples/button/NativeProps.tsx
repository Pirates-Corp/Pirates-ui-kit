import { Button } from 'pirates-ui-kit';

// Any <button> attribute is passed through. `style` is merged
// on top of the theme styles, and `className` is appended.
export default function ButtonNativeProps() {
  return (
    <form className="demo-row" onSubmit={(e) => e.preventDefault()}>
      <Button type="submit" variant="primary">
        Submit
      </Button>
      <Button disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>
        Disabled
      </Button>
      <Button style={{ width: '20rem' }} aria-label="Wide button">
        Custom width
      </Button>
    </form>
  );
}
