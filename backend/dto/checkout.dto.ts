export interface CheckoutDTO {
  firstName: string;
  companyName?: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  paymentType: "cash" | "card";
  totalPrice: number;
}