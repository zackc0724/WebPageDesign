export default function Reorder({ onReorder }) {
  return (
    <button
      className="btn reorder fade-in"
      onClick={onReorder}
      aria-label="Reorder inventory to 5"
    >
      Reorder
    </button>
  );
}
