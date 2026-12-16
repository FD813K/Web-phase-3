import { Link } from "react-router-dom";
import useLogin from "./useLogin.js";

export default function CustomerLogin() {
  const { onSubmit, errorMessage, isSubmitting } = useLogin("customer");

  return (
    <main>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap"
        rel="stylesheet"
      />
      <link rel="stylesheet" href="/login.css" />
      <h1>Customer login</h1>
      <form noValidate onSubmit={onSubmit}>
        <label htmlFor="customer-username">Username/Email:</label>
        <input id="customer-username" name="username" type="text" maxLength="70" autoComplete="username" />
        <label htmlFor="customer-password">Password:</label>
        <input id="customer-password" name="password" type="password" maxLength="25" autoComplete="current-password" />
        <input type="submit" value={isSubmitting ? "Signing In..." : "Login"} disabled={isSubmitting} />
        {errorMessage && <p className="text-danger" role="alert">{errorMessage}</p>}
        <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
      </form>
    </main>
  );
}