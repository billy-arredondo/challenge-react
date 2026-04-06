import type { Product } from "../interfaces";
import { fetchProductsMock } from "../mocks/productsMock";

export const getProducts = async (): Promise<Product[]> => {
  return fetchProductsMock();
};
