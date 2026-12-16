import { Link } from "react-router-dom";
import useLogin from "./useLogin.js";

function Login() {
  const { onSubmit, errorMessage, isSubmitting } = useLogin("customer");

  return (
    <main className="login-page">
      <link rel="stylesheet" href="/login.css" />
      <Link to="/" className="back-btn">← Back to Home</Link>
      <h1>Login</h1>
      <form className="standard-form" noValidate onSubmit={onSubmit}>
        <label htmlFor="username"><span>Username/Email:</span></label>
        <input type="text" id="username" name="username" maxLength="70" autoComplete="username" />
        <label htmlFor="password"><span>Password:</span></label>
        <input type="password" id="password" name="password" maxLength="25" autoComplete="current-password" />
        <input type="submit" value={isSubmitting ? "Signing In..." : "Login"} disabled={isSubmitting} />
        {errorMessage && <p className="text-danger" role="alert">{errorMessage}</p>}
        <footer>
          <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
          <p>Forgot your password? <Link to="/forgot-password">Reset it</Link></p>
          <p>Are you an admin? <Link to="/admin-login">Admin login</Link></p>
          <p>Are you a shareholder? <Link to="/shareholder-login">Shareholder login</Link></p>
        </footer>
      </form>
    </main>
  );
}

export default Login;
