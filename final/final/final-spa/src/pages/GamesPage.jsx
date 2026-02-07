import { useState } from 'react';
import { games as allGames } from '../data/games.js';
import GameCard from '../components/GameCard.jsx';
import GameFilterBar from '../components/GameFilterBar.jsx';

function GamesPage() {
  const [genre, setGenre] = useState('all');
  const [sort, setSort] = useState('rating-desc');

  const filteredGames = allGames
    .filter((game) => genre === 'all' || game.genre === genre)
    .sort((a, b) => {
      if (sort === 'rating-desc') return b.rating - a.rating;
      if (sort === 'rating-asc') return a.rating - b.rating;
      return 0;
    });

  return (
    <section className="page page--games">
      <header className="page__header">
        <h1 className="page__title">Browse Games</h1>
        <p className="page__subtitle">
          Filter and sort our curated list of cozy indie games.
        </p>
      </header>

      <GameFilterBar
        genre={genre}
        setGenre={setGenre}
        sort={sort}
        setSort={setSort}
      />

      <div className="game-grid" aria-live="polite">
        {filteredGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
        {filteredGames.length === 0 && (
          <p>No games match your filters.</p>
        )}
      </div>
    </section>
  );
}

export default GamesPage;
