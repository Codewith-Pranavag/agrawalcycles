import type { BlogPost } from "./types";

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "top-tips-first-long-distance-ride",
    title: "Top Tips For Your First Long Distance Ride",
    excerpt:
      "Planning your first century? Here's how to prepare your body, your bike and your mindset for the long haul.",
    image: img("1517649763962-0c623066013b"),
    category: "Cycling Tips",
    author: "Leslie Alexander",
    authorAvatar: img("1494790108377-be9c29b29330", 120),
    date: "August 12, 2025",
    readTime: "6 min read",
    tags: ["Endurance", "Training", "Road"],
    content: [
      "Long-distance cycling is as much a mental challenge as a physical one. Before you set off on your first century ride, it pays to prepare properly — from fuelling your body to fine-tuning your bike.",
      "Start by building your base mileage gradually over several weeks. Sudden jumps in distance are the fastest route to injury and burnout. Aim to increase your weekly volume by no more than ten percent.",
      "Nutrition is critical. Eat a carbohydrate-rich meal the night before, and carry easily digestible snacks for the ride. Hydrate consistently rather than waiting until you feel thirsty.",
      "Finally, make sure your bike is dialled in. A professional fit, fresh tyres and a well-lubricated drivetrain will keep you comfortable and efficient for hours in the saddle.",
    ],
  },
  {
    slug: "how-to-keep-your-bike-in-perfect-shape",
    title: "How To Keep Your Bike In Perfect Shape",
    excerpt:
      "A simple maintenance routine that keeps your ride smooth, safe and lasting for years.",
    image: img("1571068316344-75bc76f77890"),
    category: "Maintenance",
    author: "Michael Foster",
    authorAvatar: img("1500648767791-00dcc994a43e", 120),
    date: "August 8, 2025",
    readTime: "5 min read",
    tags: ["Maintenance", "DIY"],
    content: [
      "A well-maintained bike is a joy to ride and far cheaper to own. With just a few minutes of care each week, you can prevent most common mechanical problems.",
      "Keep your chain clean and lubricated — this is the single most impactful thing you can do. A dirty drivetrain wears out components quickly and robs you of efficiency.",
      "Check your tyre pressure before every ride, and inspect the tread and sidewalls for wear. Correct pressure improves grip, comfort and puncture resistance.",
      "Every few weeks, give the whole bike a wash, check your brake pads, and make sure all bolts are torqued correctly. When in doubt, book a service with our technicians.",
    ],
  },
  {
    slug: "choosing-the-right-helmet-for-safety",
    title: "Choosing The Right Helmet For Safety",
    excerpt:
      "Not all helmets are created equal. Here's what to look for when protecting your most important asset.",
    image: img("1502744688674-c619d1586c9e"),
    category: "Gear Guide",
    author: "Dianne Russell",
    authorAvatar: img("1438761681033-6461ffad8d80", 120),
    date: "August 1, 2025",
    readTime: "4 min read",
    tags: ["Safety", "Gear"],
    content: [
      "Your helmet is the most important piece of safety equipment you own. Choosing the right one comes down to fit, certification and comfort.",
      "Always look for a recognised safety certification. A certified helmet has been tested to absorb impact and protect your head in a crash.",
      "Fit matters enormously. A helmet should sit level on your head, snug but not tight, with the straps forming a V under each ear. It should not rock forward or back.",
      "Finally, consider ventilation and weight for the type of riding you do. A well-ventilated helmet makes a huge difference on hot climbs and long rides.",
    ],
  },
  {
    slug: "exploring-the-best-mountain-trails",
    title: "Exploring The Best Mountain Trails",
    excerpt:
      "From flowing singletrack to technical descents, discover trails worth travelling for.",
    image: img("1576435728678-68d0fbf94e91"),
    category: "Adventure",
    author: "Guy Hawkins",
    authorAvatar: img("1547425260-76bcadfb4f2c", 120),
    date: "July 24, 2025",
    readTime: "7 min read",
    tags: ["MTB", "Adventure", "Trails"],
    content: [
      "There's nothing quite like the thrill of discovering a new trail. Whether you crave flowing berms or gnarly rock gardens, the world is full of incredible riding.",
      "Before you head out, research the trail difficulty and make sure it matches your skill level. Many trail networks use a colour-coded grading system similar to ski runs.",
      "Pack the essentials: water, snacks, a multi-tool, spare tube and a mini pump. Cell coverage can be patchy in the mountains, so tell someone your plans.",
      "Most importantly, respect the trail and other users. Ride within your limits, yield to climbers and hikers, and leave no trace.",
    ],
  },
  {
    slug: "electric-bikes-explained",
    title: "Electric Bikes Explained: Are They Right For You?",
    excerpt:
      "E-bikes are transforming the way we commute and explore. Here's everything you need to know.",
    image: img("1571333250630-f0230c320b6d"),
    category: "Buying Guide",
    author: "Leslie Alexander",
    authorAvatar: img("1494790108377-be9c29b29330", 120),
    date: "July 15, 2025",
    readTime: "6 min read",
    tags: ["E-Bike", "Commuting"],
    content: [
      "Electric bikes have surged in popularity — and for good reason. They flatten hills, shrink commutes and open up cycling to riders of all abilities.",
      "An e-bike provides assistance only while you pedal, amplifying your effort rather than replacing it. You still get exercise, just with a helpful boost.",
      "Consider your range needs, motor placement and battery capacity. A mid-drive motor offers a natural ride feel, while a hub motor is often more affordable.",
      "For commuters and adventurers alike, an e-bike can be a genuinely life-changing purchase. Book a test ride to feel the difference for yourself.",
    ],
  },
  {
    slug: "gear-up-for-winter-riding",
    title: "Gear Up For Winter Riding",
    excerpt:
      "Cold weather doesn't have to mean the end of the season. Stay warm, dry and visible.",
    image: img("1485965120184-e220f721d03e"),
    category: "Cycling Tips",
    author: "Michael Foster",
    authorAvatar: img("1500648767791-00dcc994a43e", 120),
    date: "July 2, 2025",
    readTime: "5 min read",
    tags: ["Winter", "Apparel"],
    content: [
      "Winter riding can be some of the most rewarding of the year — quiet roads, crisp air and a real sense of achievement. The key is the right gear.",
      "Layering is everything. A breathable base layer, an insulating mid layer and a windproof outer shell will keep you comfortable across a range of conditions.",
      "Don't forget your extremities. Warm gloves, overshoes and a headband under your helmet make a huge difference when temperatures drop.",
      "Visibility is crucial in low winter light. Run front and rear lights, and choose kit with reflective detailing to stay safe on the road.",
    ],
  },
];

export const getPostBySlug = (slug: string) =>
  BLOG_POSTS.find((p) => p.slug === slug);
export const getRelatedPosts = (slug: string, limit = 3) =>
  BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, limit);
