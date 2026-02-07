import { useState } from 'react';

function SuggestGamePage() {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [platform, setPlatform] = useState([]);
  const [otherPlatform, setOtherPlatform] = useState('');
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const handleCheckboxChange = (value) => {
    setPlatform((prev) =>
      prev.includes(value)
        ? prev.filter((p) => p !== value)
        : [...prev, value],
    );
  };

  const validate = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Please enter a game title.';
    }
    if (!genre) {
      newErrors.genre = 'Please choose a genre.';
    }
    if (platform.length === 0) {
      newErrors.platform = 'Please select at least one platform.';
    }
    if (platform.includes('Other') && !otherPlatform.trim()) {
      newErrors.otherPlatform = 'Please describe the other platform.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSuccessMessage('');

    if (!validate()) {
      return;
    }

    // Fake “submit”
    setSuccessMessage('Thanks! Your suggestion has been recorded.');
    setTitle('');
    setGenre('');
    setPlatform([]);
    setOtherPlatform('');
    setErrors({});
  };

  return (
    <section className="page page--suggest">
      <header className="page__header">
        <h1 className="page__title">Suggest a Game</h1>
        <p className="page__subtitle">
          Share an indie game you love and we may add it to the list.
        </p>
      </header>

      {successMessage && (
        <p className="form__success" role="status">
          {successMessage}
        </p>
      )}

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="form__group">
          <label className="form__label" htmlFor="game-title">
            Game title
          </label>
          <input
            id="game-title"
            className="form__input"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && (
            <p className="form__error">{errors.title}</p>
          )}
        </div>

        <div className="form__group">
          <label className="form__label" htmlFor="game-genre">
            Genre
          </label>
          <select
            id="game-genre"
            className="form__select"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="">Choose a genre</option>
            <option value="Action">Action</option>
            <option value="Puzzle">Puzzle</option>
            <option value="Simulation">Simulation</option>
          </select>
          {errors.genre && (
            <p className="form__error">{errors.genre}</p>
          )}
        </div>

        <fieldset className="form__group">
          <legend className="form__label">
            Platforms you played on
          </legend>

          <div className="form__checkbox-row">
            <label className="form__checkbox-label">
              <input
                type="checkbox"
                className="form__checkbox"
                checked={platform.includes('PC')}
                onChange={() => handleCheckboxChange('PC')}
              />
              PC
            </label>
            <label className="form__checkbox-label">
              <input
                type="checkbox"
                className="form__checkbox"
                checked={platform.includes('Console')}
                onChange={() => handleCheckboxChange('Console')}
              />
              Console
            </label>
            <label className="form__checkbox-label">
              <input
                type="checkbox"
                className="form__checkbox"
                checked={platform.includes('Mobile')}
                onChange={() => handleCheckboxChange('Mobile')}
              />
              Mobile
            </label>
            <label className="form__checkbox-label">
              <input
                type="checkbox"
                className="form__checkbox"
                checked={platform.includes('Other')}
                onChange={() => handleCheckboxChange('Other')}
              />
              Other
            </label>
          </div>

          {errors.platform && (
            <p className="form__error">{errors.platform}</p>
          )}
        </fieldset>

        {platform.includes('Other') && (
          <div className="form__group">
            <label className="form__label" htmlFor="other-platform">
              Describe other platform
            </label>
            <input
              id="other-platform"
              className="form__input"
              type="text"
              value={otherPlatform}
              onChange={(e) => setOtherPlatform(e.target.value)}
            />
            {errors.otherPlatform && (
              <p className="form__error">
                {errors.otherPlatform}
              </p>
            )}
          </div>
        )}

        <button type="submit" className="button button--primary">
          Submit suggestion
        </button>
      </form>
    </section>
  );
}

export default SuggestGamePage;
