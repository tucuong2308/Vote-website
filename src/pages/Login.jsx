import SocialLogin from "../components/SocialLogin";
import InputField from "../components/InputField";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isValid, isSubmitting },
  } = useForm({ mode: "onChange" });

  const onSubmit = async (data) => {
    const isMatch =
      data.email === "admin@gmail.com" && data.password === "12345678";

    if (!isMatch) {
      setError("root", {
        type: "manual",
        message: "Invalid email or password",
      });
      return;
    }
    await new Promise((r) => setTimeout(r, 300));
    navigate("/home");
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
        {errors.root?.message && (
          <span className="error-text" role="alert">
            {errors.root.message}
          </span>
        )}
        <button
          type="submit"
          className="login-button"
          disabled={!isValid || isSubmitting}
        >
          {isSubmitting ? "Logging in..." : "Log In"}
        </button>
      </form>
      <p className="signup-prompt">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          className="signup-link"
          onClick={() => navigate("/register")}
        >
          Register
        </button>
      </p>
    </div>
  );
};
export default Login;
