import { Router } from "express";
import { authenticateToken, optionalAuthenticateToken, requireRole } from "../middleware/authentication.js";
import {
  createContactMessage,
  createCustomerComplaint,
  createInvestment,
  createOrder,
  createPublicComplaint,
  deleteInvestment,
  deleteOrder,
  getComplaints,
  getComplaintStatus,
  getDividends,
  getInvestments,
  getOrders,
  updateComplaint,
  updateInvestment,
  updateOrder,
} from "../controllers/workflowController.js";

const router = Router();

router.post("/orders", authenticateToken, requireRole("customer"), createOrder);
router.get("/orders", authenticateToken, requireRole("customer"), getOrders);
router.patch("/orders/:orderNumber", authenticateToken, requireRole("customer"), updateOrder);
router.delete("/orders/:orderNumber", authenticateToken, requireRole("customer"), deleteOrder);
router.post("/complaints", createPublicComplaint);
router.post("/customer/complaints", authenticateToken, requireRole("customer"), createCustomerComplaint);
router.get("/complaints", authenticateToken, requireRole("admin"), getComplaints);
router.get("/customer/complaints/:complaintId", optionalAuthenticateToken, getComplaintStatus);
router.patch("/complaints/:complaintId", authenticateToken, requireRole("admin"), updateComplaint);
router.post("/contact", createContactMessage);
router.post("/shareholder/investments", authenticateToken, requireRole("shareholder"), createInvestment);
router.get("/shareholder/investments", authenticateToken, requireRole("shareholder"), getInvestments);
router.patch("/shareholder/investments/:investmentId", authenticateToken, requireRole("shareholder"), updateInvestment);
router.delete("/shareholder/investments/:investmentId", authenticateToken, requireRole("shareholder"), deleteInvestment);
router.get("/shareholder/dividends", authenticateToken, requireRole("shareholder"), getDividends);

export default router;
