import { useState } from 'react';
import { Textbox } from 'pirates-ui-kit';

export default function TextboxBasic() {
  const [name, setName] = useState('');
  return (
    <div>
      <Textbox
        label="Full name"
        placeholder="Jane Doe"
        value={name}
        onChange={(e) => setName(e.currentTarget.value)}
      />
      <p className="demo-output">Hello, {name || 'stranger'}</p>
    </div>
  );
}
