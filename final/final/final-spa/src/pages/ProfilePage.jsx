function ProfilePage({ displayName, onEditProfile }) {
  return (
    <section className="page page--profile">
      <header className="page__header">
        <h1 className="page__title">Your Profile</h1>
      </header>

      <p className="page__body">
        Welcome back, <strong>{displayName}</strong>!
      </p>
      <button
        type="button"
        className="button button--secondary"
        onClick={onEditProfile}
      >
        Edit display name
      </button>
    </section>
  );
}

export default ProfilePage;
