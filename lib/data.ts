export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "grill" | "burgers" | "drinks" | "sides";
  image: string;
  badge?: "Popular" | "Chef's Pick" | "New";
};

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  initials: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
};

export const featuredDishes: MenuItem[] = [
  {
    id: "1",
    name: "Signature Ember Ribs",
    description:
      "Slow-smoked baby back ribs with our 12-hour ember glaze, served with house slaw and charred corn.",
    price: 32,
    category: "grill",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    badge: "Chef's Pick",
  },
  {
    id: "2",
    name: "Double Smash Burger",
    description:
      "Two smashed beef patties, aged cheddar, caramelised onions, house pickles, and ember sauce on a brioche bun.",
    price: 18,
    category: "burgers",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    badge: "Popular",
  },
  {
    id: "3",
    name: "Grilled Chicken Platter",
    description:
      "Free-range chicken breast, herb-marinated and flame-grilled, with roasted vegetables and tzatziki.",
    price: 24,
    category: "grill",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80",
  },
  {
    id: "4",
    name: "Truffle Fries",
    description:
      "Hand-cut fries tossed in truffle oil, sea salt, and fresh parmesan, served with aioli.",
    price: 9,
    category: "sides",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80",
    badge: "Popular",
  },
];

export const menuItems: MenuItem[] = [
  ...featuredDishes,
  {
    id: "5",
    name: "T-Bone Steak",
    description:
      "14oz dry-aged T-bone, grilled to your preference, with roasted garlic butter and seasonal greens.",
    price: 48,
    category: "grill",
    image:
      "https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80",
    badge: "Chef's Pick",
  },
  {
    id: "6",
    name: "Salmon Fillet",
    description:
      "Atlantic salmon, cedar-plank grilled, with lemon beurre blanc, asparagus, and wild rice.",
    price: 28,
    category: "grill",
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80",
  },
  {
    id: "7",
    name: "BBQ Bacon Burger",
    description:
      "Angus beef patty, crispy streaky bacon, BBQ sauce, jalapeños, and sharp cheddar.",
    price: 19,
    category: "burgers",
    image:
      "https://images.unsplash.com/photo-1550317138-10000687a72b?w=800&q=80",
  },
  {
    id: "8",
    name: "Mushroom Swiss Burger",
    description:
      "Juicy beef patty topped with sautéed wild mushrooms, Swiss cheese, and garlic mayo.",
    price: 17,
    category: "burgers",
    image:
      "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&q=80",
    badge: "New",
  },
  {
    id: "9",
    name: "Craft Lemonade",
    description: "House-made with fresh lemons, cane sugar, and a hint of rosemary.",
    price: 6,
    category: "drinks",
    image:
      "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=800&q=80",
  },
  {
    id: "10",
    name: "Smoky Mango Cooler",
    description:
      "Fresh mango, chilli, lime, and soda — a sweet, smoky, refreshing signature drink.",
    price: 7,
    category: "drinks",
    image:
      "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=800&q=80",
    badge: "Popular",
  },
  {
    id: "11",
    name: "Draft Beer",
    description: "Rotating selection of local craft ales and lagers on tap.",
    price: 8,
    category: "drinks",
    image:
      "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800&q=80",
  },
  {
    id: "12",
    name: "Coleslaw",
    description: "Creamy house-made slaw with apple, celery seed, and a light vinegar dressing.",
    price: 5,
    category: "sides",
    image:
      "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=800&q=80",
  },
  {
    id: "13",
    name: "Mac & Cheese",
    description:
      "Baked three-cheese macaroni with a crispy breadcrumb crust.",
    price: 8,
    category: "sides",
    image:
      "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=800&q=80",
    badge: "Popular",
  },
  {
    id: "14",
    name: "Grilled Corn",
    description:
      "Sweet corn on the cob, charred on the grill, finished with herb butter and smoked paprika.",
    price: 6,
    category: "sides",
    image:
      "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=800&q=80",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Marcus D.",
    location: "Brooklyn, NY",
    rating: 5,
    text: "The Ember Ribs are the best I've had in the city — bar none. Perfectly smoky, fall-off-the-bone tender. We've been coming here every month since they opened.",
    initials: "MD",
  },
  {
    id: "2",
    name: "Priya S.",
    location: "Manhattan, NY",
    rating: 5,
    text: "Incredible atmosphere and the food matches it. The Double Smash Burger is a work of art. Service was warm and attentive without being overbearing.",
    initials: "PS",
  },
  {
    id: "3",
    name: "Jake T.",
    location: "Hoboken, NJ",
    rating: 5,
    text: "Hosted a birthday dinner for 10 here — the team went above and beyond. The T-bone was cooked perfectly for everyone. This is our new go-to spot.",
    initials: "JT",
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Carlos Reyes",
    role: "Head Chef & Co-Founder",
    bio: "With 15 years of live-fire cooking experience across Mexico City and New York, Carlos brings an obsessive passion for ember-cooked food to every dish on the menu.",
    image:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80",
  },
  {
    id: "2",
    name: "Amara Osei",
    role: "Pastry & Sides Chef",
    bio: "Amara trained in Paris before returning to Brooklyn, where she elevated the supporting cast — sides, sauces, and desserts — into reasons to visit in their own right.",
    image:
      "https://images.unsplash.com/photo-1583394293214-0b9f01f5d2ae?w=600&q=80",
  },
  {
    id: "3",
    name: "Nina Park",
    role: "Bar Manager",
    bio: "Nina's signature cocktails and carefully sourced craft drinks menu make Grill & Chill as much a destination to drink as it is to eat.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80",
  },
];
