import { Link } from "react-router-dom";
import useLogin from "./useLogin.js";

export default function AdminLogin() {
  const { onSubmit, errorMessage, isSubmitting } = useLogin("admin");

  return (
    <main className="admin-login-page">
      <link rel="stylesheet" href="/login.css" />
      <Link to="/login" className="back-btn">← Back to Login</Link>
      <h1>Admin login</h1>
      <form className="standard-form" noValidate onSubmit={onSubmit}>
        <label htmlFor="admin-username">Username/Email:</label>
        <input id="admin-username" name="username" type="text" maxLength="70" autoComplete="username" />
        <label htmlFor="admin-password">Password:</label>
        <input id="admin-password" name="password" type="password" maxLength="25" autoComplete="current-password" />
        <input type="submit" value={isSubmitting ? "Signing In..." : "Login"} disabled={isSubmitting} />
        {errorMessage && <p className="text-danger" role="alert">{errorMessage}</p>}
        <p>Need an account? <Link to="/signup">Sign up</Link></p>
      </form>
    </main>
  );
}