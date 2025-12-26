import { useState } from "react";

const PasswordInput = ({
  value,
  onChange,
  placeholder = "Password",
  disabled = false,
}) => {
  const [show, setShow] = useState(false);

  return (
    <div className="input-group mb-3">
      <input
        type={show ? "text" : "password"}
        className="form-control"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required
      />

      <button
        type="button"
        className="btn btn-outline-secondary"
        onClick={() => setShow((p) => !p)}
        tabIndex={-1}
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
};

export default PasswordInput;
