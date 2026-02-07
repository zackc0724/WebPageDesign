import { useEffect, useRef } from 'react';
import Button from './Button.jsx';

function ModalDialog({ isOpen, onClose, onSubmit }) {
  const dialogRef = useRef(null);

  // Control the <dialog> using React state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleDialogClose = () => {
    onClose();
  };

  const handleFormSubmit = (event) => {
    event.preventDefault(); // prevent any navigation
    onSubmit();
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      onClose={handleDialogClose}
      aria-labelledby="newsletter-title"
    >
      <form
        method="dialog"
        className="modal-form"
        onSubmit={handleFormSubmit}
      >
        <h2 id="newsletter-title" className="modal-title">
          Join the Newsletter
        </h2>
        <p className="modal-text">
          Get short updates when new React component examples are available.
        </p>

        <label className="modal-label">
          Email address
          <input
            className="modal-input"
            type="email"
            name="email"
            required
          />
        </label>

        <div className="modal-actions">
          {/* Required usage: type="submit" and visual="link" */}
          <Button
            type="submit"
            visual="link"
          >
            Submit
          </Button>
          {/* Another button usage (type="button", visual="button") */}
          <Button
            type="button"
            visual="button"
            onClick={handleDialogClose}
          >
            Close
          </Button>
        </div>
      </form>
    </dialog>
  );
}

export default ModalDialog;
