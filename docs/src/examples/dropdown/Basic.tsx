import { useState } from 'react';
import { Dropdown } from 'pirates-ui-kit';

type Option = { value: string; label: string };

const plans: Option[] = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'yearly', label: 'Yearly' },
];

export default function DropdownBasic() {
  const [plan, setPlan] = useState<Option | null>(plans[0]);
  return (
    <div>
      <Dropdown
        label="Plan"
        options={plans}
        value={plan}
        onChange={(option: Option | null) => setPlan(option)}
      />
      <p className="demo-output">Selected: {plan?.label ?? 'none'}</p>
    </div>
  );
}
