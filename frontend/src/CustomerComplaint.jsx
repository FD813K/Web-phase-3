import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  createCustomerComplaintAxiosFunction,
  getApiErrorMessage,
} from "./Service/api.js";

const complaintSchema = z.object({
  subject: z
    .string()
    .trim()
    .min(1, "Subject is required")
    .max(70, "Subject must be at most 70 characters"),
  details: z
    .string()
    .trim()
    .min(1, "Complaint details are required")
    .max(250, "Details must be at most 250 characters"),
});

export default function CustomerComplaint() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(complaintSchema) });

  async function submitComplaint(data) {
    setMessage("");
    setIsSubmitting(true);

    try {
      const result = await createCustomerComplaintAxiosFunction(data);
      const complaintId = result.complaint?.complaintId;
      setMessage(
        complaintId
          ? `${result.message}. Complaint ID: ${complaintId}`
          : result.message || "Complaint submitted successfully.",
      );
      reset();
    } catch (error) {
      setMessage(getApiErrorMessage(error, "Unable to submit the complaint."));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="form-panel active-panel">
      <h2>File a complaint</h2>
      <form className="simple-form" onSubmit={handleSubmit(submitComplaint)}>
        <label htmlFor="customer-complaint-subject">Subject</label>
        <input
          id="customer-complaint-subject"
          type="text"
          maxLength="70"
          {...register("subject")}
        />
        {errors.subject && (
          <span className="text-danger">{errors.subject.message}</span>
        )}

        <label htmlFor="customer-complaint-details">Complaint details</label>
        <textarea
          id="customer-complaint-details"
          rows="4"
          maxLength="250"
          {...register("details")}
        />
        {errors.details && (
          <span className="text-danger">{errors.details.message}</span>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit complaint"}
        </button>
      </form>
      {message && <p role="status">{message}</p>}
    </section>
  );
}
