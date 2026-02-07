function SkipLink({ targetId }) {
  return (
    <a href={`#${targetId}`} className="skiplink">
      Skip to main content
    </a>
  );
}

export default SkipLink;
