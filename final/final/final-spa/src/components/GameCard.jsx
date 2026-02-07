function GameCard({ game }) {
  return (
    <article className="game-card">
      <img
        src={game.image}
        alt={`${game.title} game cover`}
        className="game-card__image"
      />
      <div className="game-card__body">
        <h2 className="game-card__title">{game.title}</h2>
        <p className="game-card__genre">{game.genre}</p>
        <p className="game-card__description">{game.description}</p>
        <p className="game-card__rating" aria-label={`Rating ${game.rating} out of 5`}>
          ⭐ {game.rating.toFixed(1)}
        </p>
      </div>
    </article>
  );
}

export default GameCard;
