import { useState } from 'react';
import { Datebox } from 'pirates-ui-kit';

export default function DateboxBasic() {
  const [date, setDate] = useState('2026-12-17');
  return (
    <div>
      <Datebox
        label="Start date"
        value={date}
        min="2026-01-01"
        max="2027-12-31"
        onChange={(e) => setDate(e.currentTarget.value)}
      />
      <p className="demo-output">Value: {date || 'empty'}</p>
    </div>
  );
}
