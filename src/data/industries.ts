export interface IndustryItem {
  title: string;
  slug?: string;
  to: string;
  text: string;
}

export const industries: IndustryItem[] = [
  {
    title: "Restaurants",
    slug: "restaurants",
    to: "/industries/restaurants",
    text: "Consistent packaging across dine-in, takeaway, and delivery orders.",
  },
  {
    title: "Cafés",
    slug: "cafes",
    to: "/industries/cafes",
    text: "Cups, sleeves, napkins, and bags designed around your counter experience.",
  },
  {
    title: "Coffee Brands",
    to: "/industries/cafes",
    text: "Cohesive beverage cups, custom sleeves, and retail carrier bags.",
  },
  {
    title: "Bakeries",
    slug: "bakeries",
    to: "/industries/bakeries",
    text: "Pastry, cake, and sweet cartons built for presentation and safe carry.",
  },
  {
    title: "Tea Brands",
    to: "/industries/cafes",
    text: "Insulated cups, sleeves, and branded paperboard boxes ready for retail.",
  },
  {
    title: "Dry Fruit Brands",
    to: "/products",
    text: "Custom printed boxes, kraft paper bags, and sealed gift presentation.",
  },
  {
    title: "Spice Brands",
    to: "/products",
    text: "Branded retail cartons, custom labels, and clean product seal stickers.",
  },
  {
    title: "Cosmetic Brands",
    to: "/industries/ecommerce",
    text: "Custom boxes, branded tissue, carrier bags, and product labels.",
  },
  {
    title: "Skincare Brands",
    to: "/industries/ecommerce",
    text: "Clean minimal carton printing and tactile unboxing details.",
  },
  {
    title: "Retail Products",
    slug: "ecommerce",
    to: "/industries/ecommerce",
    text: "Paper bags, folded cartons, and sticker seals under one visual system.",
  },
  {
    title: "Small Businesses",
    slug: "cloud-kitchens",
    to: "/industries/cloud-kitchens",
    text: "Starter-friendly custom packaging without juggling separate print vendors.",
  },
  {
    title: "Startups",
    to: "/quote",
    text: "From artwork consultation to launch packaging—guided with one partner.",
  },
];
