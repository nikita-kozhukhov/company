import { icons } from "../assets/svgs/icons";

function Input({ icon, type = "text", error, placeholder, ...props }) {
  const Icon = icon ? icons[icon] : null;

  return (
    <div className="flex flex-col gap-1">
      <div className="relative w-field">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-icon w-4 h-4" />
        )}
        <input
          type={type}
          placeholder={placeholder}
          className={`border rounded-lg p-2 pl-8 w-full focus:outline-none focus:ring-1 focus:ring-blue focus:shadow-input
            ${error ? "border-error" : "border-gray"}`}
          {...props}
        />
      </div>

      {error && <p className="text-error text-sm">{error.message}</p>}
    </div>
  );
}

export default Input;
