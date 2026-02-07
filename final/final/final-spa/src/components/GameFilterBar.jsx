function GameFilterBar({ genre, setGenre, sort, setSort }) {
  return (
    <form className="game-filter" onSubmit={(e) => e.preventDefault()}>
      <label className="game-filter__group">
        <span className="game-filter__label">Genre</span>
        <select
          className="game-filter__select"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="all">All</option>
          <option value="Action">Action</option>
          <option value="Puzzle">Puzzle</option>
          <option value="Simulation">Simulation</option>
        </select>
      </label>

      <label className="game-filter__group">
        <span className="game-filter__label">Sort by</span>
        <select
          className="game-filter__select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="rating-desc">Rating (high → low)</option>
          <option value="rating-asc">Rating (low → high)</option>
        </select>
      </label>
    </form>
  );
}

export default GameFilterBar;
