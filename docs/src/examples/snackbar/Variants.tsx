import { useState } from 'react';
import { Button, Snackbar, type ISnackBarOptions } from 'pirates-ui-kit';

export default function SnackbarVariants() {
  const [options, setOptions] = useState<ISnackBarOptions>({
    variant: 'success',
    message: '',
    isShow: false,
  });

  const show = (variant: ISnackBarOptions['variant'], message: string) =>
    setOptions({ variant, message, isShow: true });

  return (
    <div className="demo-row">
      <Button variant="success" onClick={() => show('success', 'Member saved')}>
        Success
      </Button>
      <Button variant="danger" onClick={() => show('error', 'Payment failed')}>
        Error
      </Button>
      <Button variant="primary" onClick={() => show('info', 'Sync in progress')}>
        Info
      </Button>
      <Snackbar snackBarOptions={options} setSnackBarOptions={setOptions} />
    </div>
  );
}
