import googleIcon from "../image/google.svg";
import facebookIcon from "../image/facebook.svg";

const SocialLogin = () => {
  return (
    <div className="social-login">
      <button className="social-button">
        <img src={googleIcon} alt="Google" className="social-icon" />
        Google
      </button>
      <button className="social-button">
        <img src={facebookIcon} alt="Facebook" className="social-icon" />
        Facebook
      </button>
    </div>
  );
};
export default SocialLogin;
