import { Svgheading } from 'pirates-ui-kit';

const items = [
  { icon: 'Dashboard', label: 'Dashboard' },
  { icon: 'Members', label: 'Members' },
  { icon: 'Payments', label: 'Payments' },
  { icon: 'Settings', label: 'Settings' },
];

export default function SvgheadingBasic() {
  return (
    <div className="demo-stack">
      {items.map((item) => (
        <Svgheading
          key={item.label}
          iconName={item.icon}
          value={item.label}
          iconColor="#3185f9"
          valueColor="var(--doc-text)"
        />
      ))}
    </div>
  );
}
