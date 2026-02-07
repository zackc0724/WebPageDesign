import { useEffect, useRef, useState } from 'react';

function ProfileModal({ isOpen, onClose, displayName, setDisplayName }) {
  const dialogRef = useRef(null);
  const [tempName, setTempName] = useState(displayName);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!dialogRef.current) return;

    if (isOpen) {
      dialogRef.current.showModal();
      setTempName(displayName);
      setError('');
    } else if (dialogRef.current.open) {
      dialogRef.current.close();
    }
  }, [isOpen, displayName]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!tempName.trim()) {
      setError('Display name cannot be empty.');
      return;
    }
    setDisplayName(tempName.trim());
    onClose();
  };

  const handleCancel = (event) => {
    event.preventDefault();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="profile-modal-title"
    >
      <form className="modal__content" onSubmit={handleSubmit}>
        <h2 id="profile-modal-title" className="modal__title">
          Edit display name
        </h2>

        <div className="form__group">
          <label className="form__label" htmlFor="display-name">
            Display name
          </label>
          <input
            id="display-name"
            className="form__input"
            type="text"
            value={tempName}
            onChange={(e) => setTempName(e.target.value)}
          />
          {error && <p className="form__error">{error}</p>}
        </div>

        <div className="modal__buttons">
          <button
            type="button"
            className="button button--secondary"
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button type="submit" className="button button--primary">
            Save
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default ProfileModal;
