import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  deleteOrderAxiosFunction,
  getApiErrorMessage,
} from "./Service/api.js";

const deleteOrderSchema = z.object({
  orderNumber: z
    .number({ error: "Enter an order number" })
    .int("Order number must be a whole number")
    .min(1, "Enter a valid order number"),
});

export default function CustomerDeleteOrder() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(deleteOrderSchema) });

  async function deleteOrder(data) {
    setMessage("");
    setIsSubmitting(true);

    try {
      const result = await deleteOrderAxiosFunction(data.orderNumber);
      setMessage(result.message || "Order cancelled successfully.");
      reset();
    } catch (error) {
      setMessage(getApiErrorMessage(error, "Unable to cancel the order."));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="form-panel active-panel">
      <h2>Delete order</h2>
      <form className="simple-form" onSubmit={handleSubmit(deleteOrder)}>
        <label htmlFor="customer-delete-order-number">Order number</label>
        <input
          id="customer-delete-order-number"
          type="number"
          min="1"
          step="1"
          {...register("orderNumber", { valueAsNumber: true })}
        />
        {errors.orderNumber && (
          <span className="text-danger">{errors.orderNumber.message}</span>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Deleting..." : "Delete order"}
        </button>
      </form>
      {message && <p role="status">{message}</p>}
    </section>
  );
}
