import SocialLogin from "../components/SocialLogin";
import InputField from "../components/InputField";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

const Register = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid, isSubmitting },
  } = useForm({ mode: "onChange" });
  const password = watch("password");

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 1000));
  };

  return (
    <div className="login-container">
      <h2 className="form-title">Log in with</h2>
      <SocialLogin />
      <p className="separator">
        <span>or</span>
      </p>
      <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
        <InputField
          type="email"
          placeholder="Email address"
          icon="mail"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" },
          })}
          error={errors.email?.message}
        />
        <InputField
          type="password"
          placeholder="Password"
          icon="lock"
          {...register("password", {
            required: "Password is required",
            minLength: { value: 8, message: "Min 8 chars" },
          })}
          error={errors.password?.message}
        />
        <InputField
          type="password"
          placeholder="Confirm Password"
          icon="lock"
          {...register("confirmPassword", {
            validate: (v) => v === password || "Passwords do not match",
          })}
          error={errors.confirmPassword?.message}
        />
        <button
          type="submit"
          className="login-button"
          disabled={!isValid || isSubmitting}
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>
      <p className="signup-prompt">
        have an account?{" "}
        <button
          type="button"
          className="signup-link"
          onClick={() => navigate("/login")}
        >
          Login
        </button>
      </p>
    </div>
  );
};
export default Register;
