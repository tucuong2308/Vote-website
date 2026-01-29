import { useState, forwardRef } from "react";

const InputField = forwardRef(
  ({ type, placeholder, icon, error, ...rest }, ref) => {
    const [isPasswordShown, setIsPasswordShown] = useState(false);
    const inputType = type === "password" && isPasswordShown ? "text" : type;

    return (
      <div className="input-wrapper">
        <input
          ref={ref}
          type={inputType}
          placeholder={placeholder}
          className="input-field"
          {...rest}
        />
        <i className="material-symbols-rounded">{icon}</i>
        {type === "password" && (
          <i
            onClick={() => setIsPasswordShown((prev) => !prev)}
            className="material-symbols-rounded eye-icon"
          >
            {isPasswordShown ? "visibility" : "visibility_off"}
          </i>
        )}
        {error && <span className="error-text">{error}</span>}
      </div>
    );
  },
);

export default InputField;
