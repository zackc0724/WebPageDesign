function Button({
  type = 'button',
  visual = 'button',
  onClick,
  children,
  ...restProps
}) {
  const visualClass =
    visual === 'link' ? 'button-as-link' : 'button-as-button';

  const handleClick = (event) => {
    if (onClick) {
      onClick(event);
    }
  };

  return (
    <button
      type={type}
      className={`app-button ${visualClass}`}
      onClick={handleClick}
      {...restProps}
    >
      {children}
    </button>
  );
}

export default Button;
