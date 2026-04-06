import type { Product } from "../interfaces";

const productsMock: Product[] = [
  {
    id: 1,
    description: "Starter XRP Basket",
    XRP: {
      price: 0.62,
      quantity: 150,
    },
  },
  {
    id: 2,
    description: "Growth XRP Basket",
    XRP: {
      price: 0.67,
      quantity: 320,
    },
  },
  {
    id: 3,
    description: "Conservative XRP Basket",
    XRP: {
      price: 0.59,
      quantity: 80,
    },
  },
  {
    id: 4,
    description: "Balanced XRP Basket",
    XRP: {
      price: 0.64,
      quantity: 210,
    },
  },
  {
    id: 5,
    description: "Momentum XRP Basket",
    XRP: {
      price: 0.71,
      quantity: 410,
    },
  },
  {
    id: 6,
    description: "Income XRP Basket",
    XRP: {
      price: 0.6,
      quantity: 130,
    },
  },
  {
    id: 7,
    description: "Index XRP Basket",
    XRP: {
      price: 0.66,
      quantity: 275,
    },
  },
  {
    id: 8,
    description: "Long Term XRP Basket",
    XRP: {
      price: 0.58,
      quantity: 520,
    },
  },
  {
    id: 9,
    description: "Short Term XRP Basket",
    XRP: {
      price: 0.73,
      quantity: 95,
    },
  },
  {
    id: 10,
    description: "Retail XRP Basket",
    XRP: {
      price: 0.61,
      quantity: 180,
    },
  },
  {
    id: 11,
    description: "Institutional XRP Basket",
    XRP: {
      price: 0.76,
      quantity: 640,
    },
  },
  {
    id: 12,
    description: "Emerging XRP Basket",
    XRP: {
      price: 0.63,
      quantity: 225,
    },
  },
  {
    id: 13,
    description: "Premium XRP Basket",
    XRP: {
      price: 0.81,
      quantity: 150,
    },
  },
  {
    id: 14,
    description: "Defensive XRP Basket",
    XRP: {
      price: 0.57,
      quantity: 340,
    },
  },
  {
    id: 15,
    description: "Dynamic XRP Basket",
    XRP: {
      price: 0.69,
      quantity: 290,
    },
  },
  {
    id: 16,
    description: "Alpha XRP Basket",
    XRP: {
      price: 0.74,
      quantity: 360,
    },
  },
  {
    id: 17,
    description: "Beta XRP Basket",
    XRP: {
      price: 0.56,
      quantity: 205,
    },
  },
  {
    id: 18,
    description: "Core XRP Basket",
    XRP: {
      price: 0.65,
      quantity: 315,
    },
  },
  {
    id: 19,
    description: "Satellite XRP Basket",
    XRP: {
      price: 0.72,
      quantity: 140,
    },
  },
  {
    id: 20,
    description: "High Volume XRP Basket",
    XRP: {
      price: 0.79,
      quantity: 710,
    },
  },
];

const cloneProducts = (products: Product[]): Product[] =>
  products.map((product) => ({
    ...product,
    XRP: { ...product.XRP },
  }));

export const fetchProductsMock = async (): Promise<Product[]> => {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return cloneProducts(productsMock);
};
