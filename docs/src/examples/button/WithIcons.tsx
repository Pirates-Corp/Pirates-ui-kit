import { Button } from 'pirates-ui-kit';

// Note: iconRightName currently renders before the label,
// and iconLeftName renders after it.
export default function ButtonWithIcons() {
  return (
    <div className="demo-row">
      <Button variant="primary" iconRightName="send">
        Send
      </Button>
      <Button iconLeftName="chevronRight">Next</Button>
      <Button variant="success" iconRightName="plus">
        Add
      </Button>
    </div>
  );
}
