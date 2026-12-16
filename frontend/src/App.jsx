import Complaints from "./Complaints.jsx";
import MyProducts from "./MyProducts.jsx";
import { createBrowserRouter } from "react-router-dom";
import { AuthProvider } from "./AuthProvider.jsx";
import RequireAuth from "./RequireAuth.jsx";
import Home from "./Home.jsx";
import Buy from "./Buy.jsx";
import Sell from "./Sell.jsx";
import Login from "./Login.jsx";
import Contact from "./Contact.jsx";
import Stakeholders from "./Stakeholders.jsx";
import Signup from "./Signup.jsx";
import EditAccount from "./EditAccount.jsx";
import ForgotPassword from "./ForgotPassword.jsx";
import AdminLogin from "./AdminLogin.jsx";
import ShareholderLogin from "./ShareholderLogin.jsx";
import AdminForms from "./AdminForms.jsx";
import CustomerForms from "./CustomerForms.jsx";
import { CustomerFormsIndex } from "./CustomerForms.jsx";
import CustomerAddOrder from "./CustomerAddOrder.jsx";
import CustomerUpdateOrder from "./CustomerUpdateOrder.jsx";
import CustomerReviewOrders from "./CustomerReviewOrders.jsx";
import CustomerComplaint from "./CustomerComplaint.jsx";
import CustomerDeleteOrder from "./CustomerDeleteOrder.jsx";
import ShareholderForms from "./ShareholderForms.jsx";

export const router = createBrowserRouter([
  {
    element: <AuthProvider />,
    children: [
      { path: "/complaints", element: <Complaints /> },
      { path: "/myproducts", element: <RequireAuth roles={["customer", "admin"]}><MyProducts /></RequireAuth> },
      { path: "/", element: <Home /> },
      { path: "/buy", element: <Buy /> },
      { path: "/sell", element: <RequireAuth roles={["customer", "admin"]}><Sell /></RequireAuth> },
      { path: "/login", element: <Login /> },
      { path: "/contact", element: <Contact /> },
      { path: "/stakeholders", element: <Stakeholders /> },
      { path: "/signup", element: <Signup /> },
      { path: "/edit-account", element: <RequireAuth><EditAccount /></RequireAuth> },
      { path: "/forgot-password", element: <ForgotPassword /> },
      { path: "/admin-login", element: <AdminLogin /> },
      { path: "/shareholder-login", element: <ShareholderLogin /> },
      { path: "/admin", element: <RequireAuth roles={["admin"]}><AdminForms /></RequireAuth> },
      {
        path: "/customer",
        element: <RequireAuth roles={["customer"]}><CustomerForms /></RequireAuth>,
        children: [
          { index: true, element: <CustomerFormsIndex /> },
          { path: "add-order", element: <CustomerAddOrder /> },
          { path: "update-order", element: <CustomerUpdateOrder /> },
          { path: "review-orders", element: <CustomerReviewOrders /> },
          { path: "file-complaint", element: <CustomerComplaint /> },
          { path: "delete-order", element: <CustomerDeleteOrder /> },
        ],
      },
      { path: "/shareholder", element: <RequireAuth roles={["shareholder"]}><ShareholderForms /></RequireAuth> },
    ],
  },
]);
