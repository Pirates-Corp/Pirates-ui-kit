import { Typography } from 'pirates-ui-kit';

// `style` is merged over theme.font; other props go to the element.
export default function TypographyStyled() {
  return (
    <Typography
      variant="h2"
      id="welcome"
      style={{ fontSize: '2.8rem', fontWeight: 700, letterSpacing: '-0.02em' }}
    >
      Welcome back
    </Typography>
  );
}
