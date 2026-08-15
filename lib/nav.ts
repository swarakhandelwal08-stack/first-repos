export interface NavLink {
  label: string;
  href: string;
}

export interface NavGroup {
  title: string;
  links: NavLink[];
}

export const navGroups: NavGroup[] = [
  {
    title: "Shop",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "Bestsellers", href: "/collections/bestsellers" },
      { label: "New Arrivals", href: "/collections/new-arrivals" },
      { label: "Collections", href: "/collections" },
      { label: "Sand Wax", href: "/sand-wax" },
      { label: "Soy Wax", href: "/collections/soy-wax" },
      { label: "Accessories", href: "/accessories" },
      { label: "Hampers", href: "/hampers" },
      { label: "Festive", href: "/festive" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "The Fragrance Bar", href: "/fragrance-bar" },
      { label: "Our Story", href: "/our-story" },
      { label: "Make It Yours", href: "/make-it-yours" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs", href: "/faq" },
      { label: "Candle Care", href: "/candle-care" },
    ],
  },
];

export const footerColumns: NavGroup[] = [
  {
    title: "Shop",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "Bestsellers", href: "/collections/bestsellers" },
      { label: "New Arrivals", href: "/collections/new-arrivals" },
      { label: "Candles", href: "/collections" },
      { label: "Sand Wax", href: "/sand-wax" },
      { label: "Soy Wax", href: "/collections/soy-wax" },
      { label: "Accessories", href: "/accessories" },
      { label: "Hampers", href: "/hampers" },
      { label: "Festive", href: "/festive" },
      { label: "Gifting", href: "/collections/gifting" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Our Story", href: "/our-story" },
      { label: "Fragrance Bar", href: "/fragrance-bar" },
      { label: "Custom Candles", href: "/make-it-yours" },
      { label: "Weddings & Events", href: "/make-it-yours" },
      { label: "Bulk Orders", href: "/make-it-yours" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs", href: "/faq" },
      { label: "Shipping & Delivery", href: "/shipping" },
      { label: "Returns & Cancellation", href: "/returns" },
      { label: "Candle Care", href: "/candle-care" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Login", href: "/account" },
      { label: "My Account", href: "/account" },
      { label: "Orders", href: "/account" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Cart", href: "/cart" },
    ],
  },
];
