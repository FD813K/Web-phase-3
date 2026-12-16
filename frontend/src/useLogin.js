import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useAuth from "./useAuth.js";
import { getApiErrorMessage } from "./Service/api.js";

const roleDestinations = {
  customer: "/customer",
  admin: "/admin",
  shareholder: "/shareholder",
};

export default function useLogin(role) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    try {
      await login({
        username: formData.get("username"),
        password: formData.get("password"),
        role,
      });
      navigate(location.state?.from?.pathname || roleDestinations[role], { replace: true });
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, "Unable to sign in."));
    } finally {
      setIsSubmitting(false);
    }
  }

  return { onSubmit, errorMessage, isSubmitting };
}
