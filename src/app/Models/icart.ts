import { IProduct } from "./iproduct";

export interface ICart {
  id?: string;
  userId: string;
  items: IProduct[];
}
