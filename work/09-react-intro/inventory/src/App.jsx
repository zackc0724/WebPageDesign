import { useState } from 'react';
import Reorder from './Reorder.jsx';

export default function App() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount((c) => c + 1);
  };

  const decrease = () => {
    // belt-and-suspenders so it never goes below 0
    setCount((c) => (c > 0 ? c - 1 : 0));
  };

  // per requirements: a function that takes no args and sets the count to 5
  const onReorder = () => {
    setCount(5);
  };

  return (
    <main className="app">
      <h1 className="visually-hidden">Inventory</h1>

      <div className="inventory-bar">
        <span className="count" aria-live="polite">
          Inventory: <strong>{count}</strong>
        </span>

        <button
          className="btn"
          onClick={decrease}
          disabled={!count}
          aria-label="Decrease inventory"
        >
          –
        </button>

        <button
          className="btn"
          onClick={increase}
          aria-label="Increase inventory"
        >
          +
        </button>

        {/* Conditionally render: only output the element when count === 0 */}
        {count === 0 && <Reorder onReorder={onReorder} />}
      </div>
    </main>
  );
}
