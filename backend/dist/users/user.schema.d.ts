import { Document } from 'mongoose';
export type UserDocument = User & Document;
export declare class User {
    name: string;
    email: string;
    password: string;
    role: string;
    avatar: string;
    loyaltyPoints: number;
    phone: string;
    dateOfBirth: string;
}
export declare const UserSchema: any;
