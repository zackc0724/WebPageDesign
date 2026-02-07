import { useState } from 'react';
import Button from '../components/Button.jsx';

function TextPage() {
  const [infoClicked, setInfoClicked] = useState(false);

  const handleInfoClick = () => {
    setInfoClicked(true);
  };

  return (
    <section className="page page-text" aria-labelledby="text-page-heading">
      <h2 id="text-page-heading" className="page-heading">
        Why Components Matter
      </h2>
      <p>
        Components are reusable building blocks that help you break a complex interface
        into smaller, understandable pieces. Each component can focus on a single
        responsibility and be tested and reused across the app.
      </p>
      <p>
        In this demo, the header, footer, navigation, cards, and even the buttons
        themselves are React components. They all share a consistent look and behavior
        while still allowing customization through props.
      </p>
      <p>
        Because the app is a single page application, clicking through the different
        views simply changes React state instead of loading a new page from the server.
      </p>

      <div className="info-section">
        <Button
          type="button"
          visual="button"
          onClick={handleInfoClick}
        >
          Show one more reason
        </Button>
        {infoClicked && (
          <p className="click-message" role="status">
            You clicked the button! Components also make it easier to share state changes
            across different parts of the page.
          </p>
        )}
      </div>
    </section>
  );
}

export default TextPage;
