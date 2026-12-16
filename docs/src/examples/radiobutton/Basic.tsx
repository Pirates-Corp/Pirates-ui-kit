import { useState } from 'react';
import { Radiobutton } from 'pirates-ui-kit';

const sizes = ['Small', 'Medium', 'Large'];

export default function RadiobuttonBasic() {
  const [size, setSize] = useState('Medium');
  return (
    <div>
      {sizes.map((value) => (
        <Radiobutton
          key={value}
          group="size"
          value={value}
          checked={size === value}
          handleClick={(e) => setSize(e.currentTarget.value)}
        />
      ))}
      <p className="demo-output">Selected: {size}</p>
    </div>
  );
}
