function Button({
  children,
  type = "button",
  loading = false,
  onClick,
  disabled,
}) {
  const buttonClass =
    "w-field rounded-lg py-2 text-white font-medium transition bg-blue hover:bg-blue-hover shadow-button";

  const disabledClass =
    "disabled:shadow-none disabled:bg-button-disabled disabled:cursor-not-allowed disabled:border disabled:border-gray disabled:text-text-secondary";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${buttonClass} ${disabledClass}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
