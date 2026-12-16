import { useState } from 'react';
import { Checkbox } from 'pirates-ui-kit';

const options = ['Email', 'SMS', 'Push'];

export default function CheckboxGroup() {
  const [selected, setSelected] = useState<string[]>(['Email']);

  const toggle = (option: string) =>
    setSelected((current) =>
      current.includes(option)
        ? current.filter((o) => o !== option)
        : [...current, option]
    );

  return (
    <div>
      {options.map((option) => (
        <Checkbox
          key={option}
          id={`notify-${option}`}
          label={option}
          checked={selected.includes(option)}
          onChange={() => toggle(option)}
        />
      ))}
      <p className="demo-output">Selected: {selected.join(', ') || 'none'}</p>
    </div>
  );
}
