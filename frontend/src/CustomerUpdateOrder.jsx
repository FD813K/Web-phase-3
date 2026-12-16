import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  getApiErrorMessage,
  updateOrderAxiosFunction,
} from "./Service/api.js";

const updateOrderSchema = z.object({
  orderNumber: z
    .number({ error: "Enter an order number" })
    .int("Order number must be a whole number")
    .min(1, "Enter a valid order number"),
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

export default function CustomerUpdateOrder() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(updateOrderSchema),
    defaultValues: { product: "", quantity: 1, address: "" },
  });

  async function updateOrder(data) {
    setMessage("");
    setIsSubmitting(true);

    try {
      const { orderNumber, ...orderDetails } = data;
      const result = await updateOrderAxiosFunction(orderNumber, orderDetails);
      setMessage(result.message || "Order updated successfully.");
      reset();
    } catch (error) {
      setMessage(getApiErrorMessage(error, "Unable to update the order."));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="form-panel active-panel">
      <h2>Update order</h2>
      <form className="simple-form" onSubmit={handleSubmit(updateOrder)}>
        <label htmlFor="customer-update-order-number">Order number</label>
        <input
          id="customer-update-order-number"
          type="number"
          min="1"
          step="1"
          {...register("orderNumber", { valueAsNumber: true })}
        />
        {errors.orderNumber && (
          <span className="text-danger">{errors.orderNumber.message}</span>
        )}

        <label htmlFor="customer-update-product">Product name</label>
        <input
          id="customer-update-product"
          type="text"
          maxLength="70"
          {...register("product")}
        />
        {errors.product && (
          <span className="text-danger">{errors.product.message}</span>
        )}

        <label htmlFor="customer-update-quantity">Quantity</label>
        <input
          id="customer-update-quantity"
          type="number"
          min="1"
          step="1"
          {...register("quantity", { valueAsNumber: true })}
        />
        {errors.quantity && (
          <span className="text-danger">{errors.quantity.message}</span>
        )}

        <label htmlFor="customer-update-address">Shipping address</label>
        <input
          id="customer-update-address"
          type="text"
          maxLength="70"
          {...register("address")}
        />
        {errors.address && (
          <span className="text-danger">{errors.address.message}</span>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Updating..." : "Update order"}
        </button>
      </form>
      {message && <p role="status">{message}</p>}
    </section>
  );
}
