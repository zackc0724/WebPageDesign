function HomePage() {
  return (
    <section className="page page--home">
      <header className="page__header">
        <h1 className="page__title">Welcome to Indie Game Hub</h1>
        <p className="page__subtitle">
          Discover cozy indie games, share your favorites, and keep track of what to play next.
        </p>
      </header>

      <div className="page__body">
        <p>
          Use the navigation to browse games, suggest a new title, or edit your profile. This site is built as a
          fully accessible single-page application for a course final project.
        </p>
      </div>
    </section>
  );
}

export default HomePage;
