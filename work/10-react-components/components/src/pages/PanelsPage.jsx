function PanelsPage() {
  return (
    <section className="page page-panels" aria-labelledby="panels-page-heading">
      <h2 id="panels-page-heading" className="page-heading">
        Side-by-Side Panels
      </h2>

      <div className="panel">
        <div className="panel-text">
          <h3 className="panel-title">Stateful UI</h3>
          <p>
            Each visible page is controlled by React state. The app chooses which panel
            to show based on that state, but the header and footer remain the same.
          </p>
        </div>
        <div className="panel-visual" aria-hidden="true">
          <span className="panel-icon" aria-hidden="true">🎛️</span>
        </div>
      </div>

      <div className="panel panel-reverse">
        <div className="panel-text">
          <h3 className="panel-title">Shared Components</h3>
          <p>
            The same building blocks are reused across the app. If you change the Button
            component, all buttons immediately share the updated styling and behavior.
          </p>
        </div>
        <div className="panel-visual" aria-hidden="true">
          <span className="panel-icon" aria-hidden="true">♻️</span>
        </div>
      </div>
    </section>
  );
}

export default PanelsPage;
