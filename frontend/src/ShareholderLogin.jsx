import { Link } from "react-router-dom";
import useLogin from "./useLogin.js";

export default function ShareholderLogin() {
  const { onSubmit, errorMessage, isSubmitting } = useLogin("shareholder");

  return (
    <main className="shareholder-login-page">
      <link rel="stylesheet" href="/login.css" />
      <Link to="/login" className="back-btn">← Back to Login</Link>
      <h1>Shareholder login</h1>
      <form className="standard-form" noValidate onSubmit={onSubmit}>
        <label htmlFor="shareholder-username">Username/Email:</label>
        <input id="shareholder-username" name="username" type="text" maxLength="70" autoComplete="username" />
        <label htmlFor="shareholder-password">Password:</label>
        <input id="shareholder-password" name="password" type="password" maxLength="25" autoComplete="current-password" />
        <input type="submit" value={isSubmitting ? "Signing In..." : "Login"} disabled={isSubmitting} />
        {errorMessage && <p className="text-danger" role="alert">{errorMessage}</p>}
        <p>Need an account? <Link to="/signup">Sign up</Link></p>
      </form>
    </main>
  );
}