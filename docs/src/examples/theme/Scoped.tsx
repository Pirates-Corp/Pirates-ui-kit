import { Button, Card, Switch, ThemeProvider, Typography } from 'pirates-ui-kit';

// Providers can be nested: everything inside uses this theme,
// and the Switch inside toggles only this scope.
const brand = {
  colors: { white: '#ffffff' },
  font: { color: '#3b1d0f', fontFamily: 'Georgia, serif' },
  icon: { color: '#3b1d0f' },
  button: {
    default: { backgroundColor: '#f6e3c6', color: '#3b1d0f' },
    primary: { backgroundColor: '#c2410c', color: '#ffffff' },
  },
  card: { backgroundColor: '#fff7ed' },
  layoutCard: { backgroundColor: '#fde7c8' },
};

const brandDark = {
  ...brand,
  font: { color: '#fde7c8', fontFamily: 'Georgia, serif' },
  icon: { color: '#fde7c8' },
  button: {
    default: { backgroundColor: '#4a2a17', color: '#fde7c8' },
    primary: { backgroundColor: '#ea580c', color: '#ffffff' },
  },
  card: { backgroundColor: '#2b1a10' },
};

export default function ScopedTheme() {
  return (
    <ThemeProvider themeValues={{ light: brand, dark: brandDark }}>
      <Card style={{ padding: '2rem', maxWidth: '40rem' }}>
        <div className="demo-row" style={{ justifyContent: 'space-between' }}>
          <Typography variant="h3" style={{ margin: 0 }}>
            Brand theme
          </Typography>
          <Switch />
        </div>
        <div className="demo-row" style={{ marginTop: '1.6rem' }}>
          <Button variant="primary">Book now</Button>
          <Button>Later</Button>
        </div>
      </Card>
    </ThemeProvider>
  );
}
