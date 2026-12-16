// A complete theme for ThemeProvider. Every key below is read by at least
// one component, so copy this as a starting point and change the values.
const light = {
  colors: { white: '#ffffff' },
  font: { color: '#1b1f24', fontFamily: 'var(--font-family)' },
  icon: { color: '#1b1f24' },
  button: {
    default: { backgroundColor: '#ececec', color: '#111418' },
    primary: { backgroundColor: '#3185f9', color: '#ffffff' },
    success: { backgroundColor: '#1f9d55', color: '#ffffff' },
    danger: { backgroundColor: '#e5484d', color: '#ffffff' },
  },
  card: { backgroundColor: '#ffffff' },
  layoutCard: { backgroundColor: '#f1f3f6' },
  checkBox: { color: '#1b1f24' },
  textbox: {
    label: { color: '#1b1f24' },
    input: { backgroundColor: '#ffffff', color: '#1b1f24' },
  },
  dropdown: {
    color: '#1b1f24',
    backgroundColor: '#ffffff',
    isFocused: '#eaf2fe',
  },
  snackBar: {
    success: { backgroundColor: '#1f9d55', color: '#ffffff' },
    error: { backgroundColor: '#e5484d', color: '#ffffff' },
    info: { backgroundColor: '#3185f9', color: '#ffffff' },
    icon: { color: '#ffffff' },
  },
};

const dark: typeof light = {
  colors: { white: '#ffffff' },
  font: { color: '#e8eaed', fontFamily: 'var(--font-family)' },
  icon: { color: '#e8eaed' },
  button: {
    default: { backgroundColor: '#2a2f36', color: '#e8eaed' },
    primary: { backgroundColor: '#3b8cff', color: '#ffffff' },
    success: { backgroundColor: '#22a35d', color: '#ffffff' },
    danger: { backgroundColor: '#e5484d', color: '#ffffff' },
  },
  card: { backgroundColor: '#1d2127' },
  layoutCard: { backgroundColor: '#15181d' },
  checkBox: { color: '#e8eaed' },
  textbox: {
    label: { color: '#e8eaed' },
    input: { backgroundColor: '#1d2127', color: '#e8eaed' },
  },
  dropdown: {
    color: '#e8eaed',
    backgroundColor: '#1d2127',
    isFocused: '#2a3442',
  },
  snackBar: {
    success: { backgroundColor: '#22a35d', color: '#ffffff' },
    error: { backgroundColor: '#e5484d', color: '#ffffff' },
    info: { backgroundColor: '#3b8cff', color: '#ffffff' },
    icon: { color: '#ffffff' },
  },
};

export const themeValues = { light, dark };
