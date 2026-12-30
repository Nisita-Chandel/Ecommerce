import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const AuthField = ({ label, type = "text", hint, ...props }) => {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-neutral-800">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={isPassword && visible ? "text" : type}
          required
          className={`w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-sm transition focus:border-black focus:outline-none focus:ring-2 focus:ring-black/10 ${
            isPassword ? "pr-11" : ""
          }`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-black"
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {hint && <p className="mt-1 text-xs text-neutral-500">{hint}</p>}
    </div>
  );
};

export default AuthField;
