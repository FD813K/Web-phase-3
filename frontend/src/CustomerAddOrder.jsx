import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  createOrderAxiosFunction,
  getApiErrorMessage,
} from "./Service/api.js";

const orderSchema = z.object({
  product: z
    .string()
    .trim()
    .min(1, "Product name is required")
    .max(70, "Product name must be at most 70 characters"),
  quantity: z
    .number({ error: "Enter a quantity" })
    .int("Quantity must be a whole number")
    .min(1, "Quantity must be at least 1"),
  address: z
    .string()
    .trim()
    .min(1, "Address is required")
    .max(70, "Address must be at most 70 characters"),
});

export default function CustomerAddOrder() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(orderSchema),
    defaultValues: { product: "", quantity: 1, address: "" },
  });

  async function submitOrder(data) {
    setMessage("");
    setIsSubmitting(true);

    try {
      const result = await createOrderAxiosFunction(data);
      const orderNumber = result.order?.orderNumber;
      setMessage(
        orderNumber
          ? `${result.message}. Your order number is ${orderNumber}.`
          : result.message || "Order submitted successfully.",
      );
      reset();
    } catch (error) {
      setMessage(getApiErrorMessage(error, "Unable to place the order."));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="form-panel active-panel">
      <h2>Add order</h2>
      <form className="simple-form" onSubmit={handleSubmit(submitOrder)}>
        <label htmlFor="customer-order-product">Product name</label>
        <input
          id="customer-order-product"
          type="text"
          placeholder="Enter any product name"
          maxLength="70"
          {...register("product")}
        />
        {errors.product && (
          <span className="text-danger">{errors.product.message}</span>
        )}

        <label htmlFor="customer-order-quantity">Quantity</label>
        <input
          id="customer-order-quantity"
          type="number"
          min="1"
          step="1"
          {...register("quantity", { valueAsNumber: true })}
        />
        {errors.quantity && (
          <span className="text-danger">{errors.quantity.message}</span>
        )}

        <label htmlFor="customer-order-address">Shipping address</label>
        <input
          id="customer-order-address"
          type="text"
          placeholder="Enter your address"
          maxLength="70"
          {...register("address")}
        />
        {errors.address && (
          <span className="text-danger">{errors.address.message}</span>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Place order"}
        </button>
      </form>
      {message && <p role="status">{message}</p>}
    </section>
  );
}
