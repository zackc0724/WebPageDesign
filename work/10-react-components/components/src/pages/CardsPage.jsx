import Button from '../components/Button.jsx';

function CardsPage({ onNavigate }) {
  return (
    <section className="page page-cards" aria-labelledby="cards-page-heading">
      <h2 id="cards-page-heading" className="page-heading">
        Example Component Cards
      </h2>
      <div className="card-grid">
        <article className="info-card">
          <h3 className="card-title">Navigation Card</h3>
          <p className="card-text">
            This card describes how navigation works. The current page name is stored
            in React state, and clicking the navigation buttons updates that state.
          </p>
          {/* Required: card link that leads to a different page */}
          <Button
            type="button"
            visual="link"
            onClick={() => onNavigate('panels')}
          >
            Go to Panels Page
          </Button>
        </article>

        <article className="info-card">
          <h3 className="card-title">Reusable Button</h3>
          <p className="card-text">
            The same Button component is used as a traditional button and as a link-style
            control, depending on the <code>visual</code> prop.
          </p>
        </article>

        <article className="info-card">
          <h3 className="card-title">Modal Dialog</h3>
          <p className="card-text">
            The modal uses the HTML <code>&lt;dialog&gt;</code> element, but it is fully
            controlled with React state so it fits into the rest of the component tree.
          </p>
        </article>
      </div>
    </section>
  );
}

export default CardsPage;
