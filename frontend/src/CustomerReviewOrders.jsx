import { useEffect, useState } from "react";
import {
  getApiErrorMessage,
  getOrdersAxiosFunction,
} from "./Service/api.js";

export default function CustomerReviewOrders() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getOrdersAxiosFunction()
      .then((result) => {
        if (active) {
          setOrders(Array.isArray(result) ? result : []);
          setMessage("");
        }
      })
      .catch((error) => {
        if (active) {
          setMessage(getApiErrorMessage(error, "Unable to load orders."));
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function refreshOrders() {
    setIsLoading(true);
    try {
      const result = await getOrdersAxiosFunction();
      setOrders(Array.isArray(result) ? result : []);
      setMessage("");
    } catch (error) {
      setMessage(getApiErrorMessage(error, "Unable to load orders."));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="form-panel active-panel">
      <h2>Review orders</h2>
      <button type="button" onClick={refreshOrders} disabled={isLoading}>
        {isLoading ? "Loading orders..." : "Refresh orders"}
      </button>

      {message && <p role="alert">{message}</p>}
      {!message && !isLoading && orders.length === 0 && (
        <p>No orders have been placed yet.</p>
      )}
      {orders.length > 0 && (
        <div style={{ overflowX: "auto" }}>
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order number</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.orderNumber}>
                  <td>{order.orderNumber}</td>
                  <td>{order.product}</td>
                  <td>{order.quantity}</td>
                  <td>{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
