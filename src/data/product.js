
const products = [
  {
    id: "royal-burgundy",
    title: "Royal Burgundy",
    subtitle: "A timeless expression of elegance",
    tag: "SIGNATURE COLLECTION",
    image: "/images/C2.png",
    price: 24999,
    description:
      "A refined timepiece inspired by timeless luxury and elegant craftsmanship."
  },

  {
    id: "midnight-chronograph",
    title: "Midnight Chronograph",
    subtitle: "Power meets precision",
    tag: "PREMIUM COLLECTION",
    image: "/images/C3.png",
    price: 32999,
    description:
      "A sophisticated watch designed for those who appreciate precision and style."
  },

  {
    id: "golden-heritage",
    title: "Golden Heritage",
    subtitle: "A legacy of timeless beauty",
    tag: "HERITAGE COLLECTION",
    image: "/images/C4.png",
    price: 28999,
    description:
      "A luxurious design celebrating classic elegance and heritage."
  }
];

export default products;

export const getProductById = (id) =>
  products.find((product) => product.id === id);
