import { IProduct } from "./iproduct";

export interface IOrder {
  id?: string;
  userId: string;
  items: IProduct[];
  totalPrice: number;
  date: string;
  status: 'pending' | 'completed' | 'shipped';
}
