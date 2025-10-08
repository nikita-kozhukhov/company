function FormHeader({ title, subtitle }) {
  return (
    <div className="text-center mb-3">
      <h1 className="text-2xl font-semibold text-text-primary whitespace-pre-line">
        {title}
      </h1>
      {subtitle && (
        <p className="text-text-primary font-normal text-base mt-1 whitespace-pre-line">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default FormHeader;
