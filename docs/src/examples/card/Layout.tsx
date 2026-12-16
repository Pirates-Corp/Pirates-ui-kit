import { Card, Typography } from 'pirates-ui-kit';

// `layout` swaps to the layoutCard background and drops the shadow,
// so it works as a page or panel surface that holds other cards.
export default function CardLayout() {
  return (
    <Card layout style={{ padding: '2rem', borderRadius: '1.2rem' }}>
      <div className="demo-row">
        {['Members', 'Payments', 'Reports'].map((title) => (
          <Card key={title} style={{ padding: '1.6rem', width: '14rem' }}>
            <Typography style={{ margin: 0 }}>{title}</Typography>
          </Card>
        ))}
      </div>
    </Card>
  );
}
