import type { Review } from "./types";

const NAMES = [
  ["Leslie Alexander", "1494790108377-be9c29b29330"],
  ["Michael Foster", "1500648767791-00dcc994a43e"],
  ["Dianne Russell", "1438761681033-6461ffad8d80"],
  ["Elizabeth Bailey", "1534528741775-53994a69daeb"],
  ["Guy Hawkins", "1547425260-76bcadfb4f2c"],
];

const BODIES = [
  "Absolutely love this — build quality is excellent and it rides beautifully. Delivery was quick too.",
  "Great value for the price. Exactly as described and the finish is premium. Would buy again.",
  "Been using it for a few weeks now and it hasn't let me down. Highly recommended for serious riders.",
  "Smooth, responsive and comfortable on long rides. Customer service was helpful with sizing.",
  "Solid product. Took a little getting used to but now I can't imagine riding without it.",
];

const TITLES = [
  "Exceeded my expectations",
  "Fantastic quality",
  "Worth every penny",
  "Highly recommend",
  "Perfect for my needs",
];

export function getReviews(productId: number, count = 4): Review[] {
  return Array.from({ length: count }, (_, i) => {
    const idx = (productId + i) % NAMES.length;
    return {
      id: productId * 10 + i,
      name: NAMES[idx][0],
      avatar: `https://images.unsplash.com/photo-${NAMES[idx][1]}?auto=format&fit=crop&w=120&q=80`,
      rating: 5 - (i % 2),
      date: ["2 days ago", "1 week ago", "3 weeks ago", "1 month ago"][i % 4],
      title: TITLES[idx],
      body: BODIES[idx],
      verified: i % 3 !== 0 ? true : false,
    };
  });
}
