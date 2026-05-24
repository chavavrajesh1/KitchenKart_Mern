import { Request, Response } from "express";
import User from "../models/user.model.js";
import asyncHandler from "../utils/asyncHandler.js";


// @desc Get all pending vendors for approval
// @route GET /api/admin/pending-vendors
// @access Private (Admin only)
export const getPendingVendors = asyncHandler(async (req: Request, res: Response) => {
  // Fetch users where role is 'vendor' and status is 'pending' dynamically from the database
  const pendingVendors = await User.find({ role: 'vendor', status: 'pending'})
    .select("-password"); //Excluding password for security

  res.status(200).json(pendingVendors); 

});

// @desc Approve or reject a vendor
// @route PUT /api/admin/approve-vendor/:id
// @access Private/Admin
export const approveVendor = asyncHandler(async (req: Request, res: Response) => {
    const vendorId = req.params.id;

    // Find the vendor by ID in the database
    const vendor = await User.findById(vendorId);

    if(!vendor) {
        res.status(400);
        throw new Error("Vendor not found in the DATABASE");
    }

    // Update Status to Approved  
    vendor.status = "Approved";
    await vendor.save();

    res.status(200).json({
        success: true,
        message: `Vendor ${vendor.shopName} has been approved successfully.`,
    });
});