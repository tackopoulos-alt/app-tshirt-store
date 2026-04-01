import type { ListCardsType, menuType } from "./type";

export const menuList : menuType[] = [
  {
    name: "t-shirt",
    lien: "/t-shirt",
    color: "text-green-500"
  },
  {
    name: "women",
    lien: "/women",
  },
  {
    name: "Men",
    lien: "/men",
    color: "text-yellow-500"
  },
  {
    name: "about",
    lien: "/about",
  },
  {
    name: "contact",
    lien: "/contact",
    color: "text-red-500"
  },
];


export const listCards: ListCardsType[] = [
  {
    name: "T-Shirt homme (blanc)",
    image: "/public/images/imgi_43_product-10-a.jpg",
    price: 10000,
    category: "Men",
    size: ["xs", "s", "m", "l", "xl"],
  },
  {
    name: "T-Shirt Femme (blanc)",
    image: "/public/images/imgi_38_product-06-a.jpg",
    price: 8000,
    category: "Women",
    size: ["m", "l", "xl"],
  },
  {
    name: "T-Shirt homme (noir)",
    image: "/public/images/imgi_63_product-05-a.jpg",
    price: 7000,
    category: "Men",
    size: ["xs", "s", "xl"],
  },
  {
    name: "T-Shirt Femme (noir)",
    image: "/public/images/imgi_48_product-08-a.jpg",
    price: 9000,
    category: "Women",
    size: ["xs", "m", "l"],
  },
];



export const listCarddeux: ListCardsType[] = [
  {
    name: "T-Shirt Femme",
    image: "public/images/imgi_48_product-08-a.jpg",
    price: 12000,
    category: "Women",
    size: ["xs", "s", "m"],
    pourcent: 14
  },
  {
    name: "T-Shirt homme (noir)",
    image: "public/images/imgi_63_product-05-a.jpg",
    price: 8000,
    category: "Men",
    size: ["xs", "s", "m"],
    pourcent: 14
  },
  {
    name: "T-Shirt homme (blanc)",
    image: "public/images/imgi_68_product-03-a.jpg",
    price: 11000,
    category: "Men",
    size: ["xs", "s", "m"],
    pourcent: 20
  },
  {
    name: "T-Shirt femme (gree)",
    image: "public/images/imgi_48_product-08-a.jpg",
    price: 9000,
    category: "Women",
    size: ["xs", "s", "m", "xl"],
    pourcent: 10
  },
];