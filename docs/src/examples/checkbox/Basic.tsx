import { useState } from 'react';
import { Checkbox } from 'pirates-ui-kit';

export default function CheckboxBasic() {
  const [accepted, setAccepted] = useState(false);
  return (
    <Checkbox
      id="terms"
      label="I accept the terms"
      checked={accepted}
      onChange={(e) => setAccepted(e.target.checked)}
    />
  );
}
