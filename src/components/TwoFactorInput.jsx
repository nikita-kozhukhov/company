function TwoFactorInput({ maxLength, error, type = "text", ...props }) {
  return (
    <input
      type={type}
      maxLength={maxLength}
      autoComplete="off"
      className={`w-input-secondary h-input-secondary text-center border rounded-lg text-xl focus:outline-none focus:ring-1 focus:ring-blue focus:shadow-input 
		${error ? "border-error" : "border-gray"}`}
      {...props}
    />
  );
}

export default TwoFactorInput;
