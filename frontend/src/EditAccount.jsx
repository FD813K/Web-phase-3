import { Link } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import useAuth from "./useAuth.js";
import {
  getApiErrorMessage,
  updateUserAxiosFunction,
} from "./Service/api.js";

const editAccountSchema = z.object({
  currentEmail: z.string().trim().max(70).email("Enter your current email address"),
  currentPassword: z.string().min(1, "Enter your current password").max(25),
  fullName: z.string().trim().min(1, "Full name is required").max(70),
  email: z.string().max(70).email("Enter a valid email address"),
  username: z.string().trim().min(1, "Username is required").max(25),
  newPassword: z.string().max(25, "Password must be at most 25 characters").optional(),
  confirmNewPassword: z.string().max(25, "Password must be at most 25 characters").optional(),
}).superRefine((data, context) => {
  const newPassword = data.newPassword || "";
  const confirmNewPassword = data.confirmNewPassword || "";
  if (newPassword || confirmNewPassword) {
    if (newPassword.length < 8) {
      context.addIssue({
        code: "custom",
        path: ["newPassword"],
        message: "New password must be at least 8 characters",
      });
    }
    if (newPassword !== confirmNewPassword) {
      context.addIssue({
        code: "custom",
        path: ["confirmNewPassword"],
        message: "Passwords do not match",
      });
    }
  }
});

export default function EditAccount() {
  const [message, setMessage] = useState(null);
  const { updateUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(editAccountSchema) });

  async function submitAccountUpdate(data) {
    setMessage(null);
    try {
      const result = await updateUserAxiosFunction(data);
      updateUser(result.user);
      setMessage({ type: "success", text: result.message });
    } catch (error) {
      setMessage({
        type: "error",
        text: getApiErrorMessage(error, "Unable to update account."),
      });
    }
  }

  return (
    <main className="signup-page">
      <link rel="stylesheet" href="/signup.css" />
      <Link to="/signup" className="back-btn">← Back to Sign Up</Link>
      <h1>Edit Account</h1>
      <form className="standard-form" onSubmit={handleSubmit(submitAccountUpdate)}>
        <label htmlFor="edit-current-email">Current account email:</label>
        <input id="edit-current-email" type="email" maxLength="70" autoComplete="email" {...register("currentEmail")} />
        {errors.currentEmail && <span className="text-danger">{errors.currentEmail.message}</span>}

        <label htmlFor="edit-current-password">Current password:</label>
        <input id="edit-current-password" type="password" maxLength="25" autoComplete="current-password" {...register("currentPassword")} />
        {errors.currentPassword && <span className="text-danger">{errors.currentPassword.message}</span>}

        <label htmlFor="edit-full-name">Full name:</label>
        <input id="edit-full-name" type="text" maxLength="70" {...register("fullName")} />
        {errors.fullName && <span className="text-danger">{errors.fullName.message}</span>}

        <label htmlFor="edit-email">Email:</label>
        <input id="edit-email" type="email" maxLength="70" {...register("email")} />
        {errors.email && <span className="text-danger">{errors.email.message}</span>}

        <label htmlFor="edit-username">Username:</label>
        <input id="edit-username" type="text" maxLength="25" {...register("username")} />
        {errors.username && <span className="text-danger">{errors.username.message}</span>}

        <label htmlFor="edit-new-password">New password (optional):</label>
        <input id="edit-new-password" type="password" minLength="8" maxLength="25" autoComplete="new-password" {...register("newPassword")} />
        {errors.newPassword && <span className="text-danger">{errors.newPassword.message}</span>}

        <label htmlFor="edit-confirm-password">Confirm new password:</label>
        <input id="edit-confirm-password" type="password" minLength="8" maxLength="25" autoComplete="new-password" {...register("confirmNewPassword")} />
        {errors.confirmNewPassword && <span className="text-danger">{errors.confirmNewPassword.message}</span>}

        <input type="submit" value={isSubmitting ? "Saving Changes..." : "Save Changes"} disabled={isSubmitting} />
        {message && (
          <p className={message.type === "error" ? "text-danger" : "success-msg"} role={message.type === "error" ? "alert" : "status"}>
            {message.text}
          </p>
        )}
      </form>
    </main>
  );
}
