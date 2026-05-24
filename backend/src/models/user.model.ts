import mongoose, { Model, Schema } from "mongoose";
import bcrypt from "bcryptjs";
import { IUser } from "../interfaces/user.interface.js";

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["admin", "customer", "vendor","delivery"],
      required: true,
    },
    PhoneNumber: { type: String, required: true },

    // Conditional Required: Only needed if role is 'vendor'
    shopName: {
      type: String,
      required: function (this: any) {
        return this.role === "vendor";
      }
    },

    // Conditional Required: Only needed if role is 'delivery'
    vehicleNumber: {
      type: String,
      required: function (this: any) {
        return this.role === "delivery";
      }
    },

    // Admin Approval Status: Defaults to 'Pending' for new accounts
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    }    
  },
  { timestamps: true },
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (
  enteredPassword: string,
): Promise<boolean> {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User: Model<IUser> = mongoose.model<IUser>("User", userSchema);
export default User;
