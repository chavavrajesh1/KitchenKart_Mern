import express from "express";
import { isAdmin, protect } from "../middleware/auth.middleware.js";
import { approveVendor, getPendingVendors } from "../controllers/admin.controller.js";

const router = express.Router();

// Dynamic Admin Routes
router.route("/pending-vendors").get(protect, isAdmin, getPendingVendors);
router.route("/approve-vendor/:id").put(protect, isAdmin, approveVendor);

export default router;