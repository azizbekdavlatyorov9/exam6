export interface AuthDTO {
  username: string;
  email: string;
  password: string;
  otp?: string;
  otpTime?: bigint;
  role?: "admin" | "user" | "superadmin";
}