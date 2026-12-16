import { useState } from 'react';
import { Button, Snackbar, type ISnackBarOptions } from 'pirates-ui-kit';

export default function SnackbarCustomContent() {
  const [options, setOptions] = useState<ISnackBarOptions>({
    variant: 'info',
    message: 'Message archived',
    isShow: false,
    timmer: 8000, // hide after 8 seconds (default 5000)
    iconName: 'closeMail',
  });

  const hide = () => setOptions((o) => ({ ...o, isShow: false }));

  return (
    <>
      <Button onClick={() => setOptions((o) => ({ ...o, isShow: true }))}>
        Archive
      </Button>
      <Snackbar
        snackBarOptions={{
          ...options,
          renderComponent: (
            <Button style={{ width: '8rem', height: '3.2rem' }} onClick={hide}>
              Undo
            </Button>
          ),
        }}
        setSnackBarOptions={setOptions}
      />
    </>
  );
}
