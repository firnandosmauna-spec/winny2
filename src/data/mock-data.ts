import type { Category, Product, User } from "@/types/pos";

export const categories: Category[] = [
  { id: "all", name: "All", icon: "Grid3X3" },
  { id: "coffee", name: "Coffee", icon: "Coffee" },
  { id: "tea", name: "Tea", icon: "Leaf" },
  { id: "food", name: "Food", icon: "UtensilsCrossed" },
  { id: "dessert", name: "Dessert", icon: "Cake" },
  { id: "beverages", name: "Beverages", icon: "GlassWater" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Espresso",
    price: 25000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80",
    description: "Rich and bold espresso shot",
    modifiers: [
      { id: "m1", name: "Extra Shot", price: 5000 },
      { id: "m2", name: "Decaf", price: 0 },
    ],
  },
  {
    id: "2",
    name: "Cappuccino",
    price: 35000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
    description: "Espresso with steamed milk foam",
    modifiers: [
      { id: "m1", name: "Extra Shot", price: 5000 },
      { id: "m3", name: "Oat Milk", price: 8000 },
      { id: "m4", name: "Almond Milk", price: 8000 },
    ],
  },
  {
    id: "3",
    name: "Caramel Latte",
    price: 42000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
    description: "Latte with caramel syrup",
    modifiers: [
      { id: "m1", name: "Extra Shot", price: 5000 },
      { id: "m5", name: "Extra Caramel", price: 3000 },
    ],
  },
  {
    id: "4",
    name: "Iced Americano",
    price: 30000,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&q=80",
    description: "Espresso with cold water and ice",
    modifiers: [
      { id: "m1", name: "Extra Shot", price: 5000 },
    ],
  },
  {
    id: "5",
    name: "Matcha Latte",
    price: 40000,
    category: "tea",
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&q=80",
    description: "Premium Japanese matcha with milk",
    modifiers: [
      { id: "m3", name: "Oat Milk", price: 8000 },
      { id: "m6", name: "Extra Matcha", price: 5000 },
    ],
  },
  {
    id: "6",
    name: "Earl Grey",
    price: 28000,
    category: "tea",
    image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&q=80",
    description: "Classic English tea with bergamot",
    modifiers: [
      { id: "m7", name: "Honey", price: 3000 },
    ],
  },
  {
    id: "7",
    name: "Croissant",
    price: 25000,
    category: "food",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80",
    description: "Buttery French pastry",
    modifiers: [
      { id: "m8", name: "With Butter", price: 0 },
      { id: "m9", name: "With Jam", price: 3000 },
    ],
  },
  {
    id: "8",
    name: "Avocado Toast",
    price: 45000,
    category: "food",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&q=80",
    description: "Sourdough with fresh avocado",
    modifiers: [
      { id: "m10", name: "Add Egg", price: 8000 },
      { id: "m11", name: "Add Bacon", price: 12000 },
    ],
  },
  {
    id: "9",
    name: "Chocolate Cake",
    price: 35000,
    category: "dessert",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80",
    description: "Rich chocolate layer cake",
    modifiers: [
      { id: "m12", name: "Ice Cream", price: 10000 },
    ],
  },
  {
    id: "10",
    name: "Cheesecake",
    price: 38000,
    category: "dessert",
    image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400&q=80",
    description: "New York style cheesecake",
    modifiers: [
      { id: "m13", name: "Berry Sauce", price: 5000 },
    ],
  },
  {
    id: "11",
    name: "Fresh Orange Juice",
    price: 28000,
    category: "beverages",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&q=80",
    description: "Freshly squeezed oranges",
  },
  {
    id: "12",
    name: "Sparkling Water",
    price: 18000,
    category: "beverages",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&q=80",
    description: "Refreshing sparkling water",
  },
];

export const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    pin: "1234",
    role: "cashier",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
  },
  {
    id: "2",
    name: "Jane Smith",
    pin: "5678",
    role: "manager",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
];

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};
