import { Card, Typography } from 'pirates-ui-kit';

export default function CardBasic() {
  return (
    <Card style={{ padding: '2rem', maxWidth: '32rem' }}>
      <Typography variant="h3" style={{ margin: 0 }}>
        Monthly report
      </Typography>
      <Typography style={{ marginBottom: 0 }}>
        Cards get a rounded corner, a shadow and the theme card background.
      </Typography>
    </Card>
  );
}
