export type MegaColumn = {
  heading: string;
  links: { label: string; href: string }[];
};

export type PromoCard = {
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  pill?: { text: string; tone: "sale" | "hot" };
  mega?: {
    columns: MegaColumn[];
    promos?: PromoCard[];
  };
  dropdown?: { label: string; href: string }[];
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Shop",
    href: "/shop",
    mega: {
      columns: [
        {
          heading: "Product Types",
          links: [
            { label: "All Products", href: "/shop" },
            { label: "New Arrivals", href: "/new-arrivals" },
            { label: "Best Sellers", href: "/best-sellers" },
            { label: "Featured", href: "/featured-products" },
            { label: "On Sale", href: "/sale" },
            { label: "Pre-Order", href: "/pre-order" },
          ],
        },
        {
          heading: "Store Pages",
          links: [
            { label: "Shopping Cart", href: "/cart" },
            { label: "Checkout", href: "/checkout" },
            { label: "Wishlist", href: "/wishlist" },
            { label: "Compare", href: "/compare" },
            { label: "My Account", href: "/account" },
            { label: "Our Stores", href: "/our-showroom" },
          ],
        },
        {
          heading: "Categories",
          links: [
            { label: "Mountain Bikes", href: "/category/mountain-bikes" },
            { label: "Road Bikes", href: "/category/road-bikes" },
            { label: "Electric Bikes", href: "/category/electric-bikes" },
            { label: "Accessories", href: "/accessories" },
            { label: "Helmets", href: "/helmets" },
            { label: "Spare Parts", href: "/spare-parts" },
          ],
        },
      ],
      promos: [
        {
          badge: "Special Offer",
          title: "Discount Up To 20% OFF",
          subtitle: "Top deals $50",
          image:
            "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=640&q=70",
          href: "/offers",
        },
        {
          badge: "Special Sale",
          title: "Flat 30% OFF On Bicycle Parts",
          subtitle: "New Arrivals",
          image:
            "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=640&q=70",
          href: "/sale",
        },
      ],
    },
  },
  {
    label: "Categories",
    href: "/categories",
    pill: { text: "Sale", tone: "sale" },
    mega: {
      columns: [
        {
          heading: "Bikes",
          links: [
            { label: "Mountain Bikes", href: "/category/mountain-bikes" },
            { label: "Road Bikes", href: "/category/road-bikes" },
            { label: "Electric Bikes", href: "/category/electric-bikes" },
            { label: "All Categories", href: "/categories" },
          ],
        },
        {
          heading: "Parts",
          links: [
            { label: "Bicycle Parts", href: "/category/bicycle-parts" },
            { label: "Spare Parts", href: "/spare-parts" },
            { label: "Custom Build", href: "/custom-build" },
          ],
        },
        {
          heading: "Gear",
          links: [
            { label: "Accessories", href: "/accessories" },
            { label: "Helmets", href: "/helmets" },
            { label: "Apparel", href: "/apparel" },
          ],
        },
      ],
      promos: [
        {
          badge: "Best Seller",
          title: "Gear Up For The Season",
          subtitle: "Up To 40% OFF",
          image:
            "https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=640&q=70",
          href: "/best-sellers",
        },
      ],
    },
  },
  {
    label: "Products",
    href: "/shop",
    pill: { text: "Hot", tone: "hot" },
    dropdown: [
      { label: "New Arrivals", href: "/new-arrivals" },
      { label: "Featured Products", href: "/featured-products" },
      { label: "Best Sellers", href: "/best-sellers" },
      { label: "On Sale", href: "/sale" },
      { label: "Pre-Order", href: "/pre-order" },
      { label: "Coming Soon", href: "/coming-soon" },
    ],
  },
  {
    label: "Top Deals",
    href: "/sale",
    dropdown: [
      { label: "Sale", href: "/sale" },
      { label: "Special Offers", href: "/offers" },
      { label: "Clearance", href: "/clearance" },
      { label: "Gift Cards", href: "/gift-cards" },
      { label: "Finance / EMI", href: "/finance-emi" },
    ],
  },
  {
    label: "Pages",
    href: "/about",
    dropdown: [
      { label: "About Us", href: "/about" },
      { label: "Our Story", href: "/our-story" },
      { label: "Services", href: "/services" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const TOPBAR = {
  address: "Mathura, Uttar Pradesh",
  phone: "+91 90000 00000",
  email: "info@agrawalcycles.com",
  links: [
    { label: "Track Order", href: "/track-order" },
    { label: "Help Center", href: "/faq" },
  ],
};
