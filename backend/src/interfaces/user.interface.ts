import { Document } from "mongoose";

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: 'admin' | 'customer' | 'vendor' | 'delivery';
    PhoneNumber: string;
    shopName?: string;
    vehicleNumber?: string;
    status?: 'Pending' | 'Approved' | 'Rejected';
    createdAt?: Date;
    updatedAt?: Date;
    comparePassword(enteredPassword: string): Promise<boolean>;
}