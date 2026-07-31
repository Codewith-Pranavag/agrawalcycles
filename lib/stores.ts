export interface Store {
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  image: string;
  mapUrl: string;
}

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

// Agrawal Cycles — two branches in Mathura, Uttar Pradesh.
export const STORES: Store[] = [
  {
    name: "Agrawal Cycles — Main Branch",
    address: "Best Cycle Shop, Mathura",
    city: "Mathura, Uttar Pradesh 281001",
    phone: "+91 90000 00000",
    hours: "Mon–Sun: 10am–8pm",
    image: img("1571068316344-75bc76f77890"),
    mapUrl: "https://maps.app.goo.gl/xoMnuBuYWvMqX6Vv6",
  },
  {
    name: "Agrawal Cycle Store",
    address: "Best Cycle Store, Mathura",
    city: "Mathura, Uttar Pradesh",
    phone: "+91 90000 00000",
    hours: "Mon–Sun: 10am–8pm",
    image: img("1517649763962-0c623066013b"),
    mapUrl: "https://share.google/asMUwuGdQGnLwxFfB",
  },
];
