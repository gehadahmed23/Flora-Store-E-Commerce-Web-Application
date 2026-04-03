import { ICategory } from "./icategory";

export interface IProduct {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
  dateOfCreation: Date;
  categoryId: ICategory['id'];
  creditCardNumber?: string;
}
