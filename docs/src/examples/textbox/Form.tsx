import { FormEvent, useState } from 'react';
import { Button, Textbox } from 'pirates-ui-kit';

export default function TextboxForm() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <form className="demo-stack" onSubmit={onSubmit}>
      <Textbox label="Username" name="username" required autoComplete="username" />
      <Textbox
        label="Password"
        name="password"
        type="password"
        required
        minLength={8}
        autoComplete="current-password"
      />
      <Button type="submit" variant="primary">
        Sign in
      </Button>
      {submitted && <p className="demo-output">Form submitted</p>}
    </form>
  );
}
