// Blog posts, newest first. The /blog page lists everything here; add each new post at the top.
export const blogPosts = [
  {
    slug: "ai-training-modern-workplace",
    title:
      "The Growing Importance of Generative AI Training in India in the Modern Workplace",
    metaTitle: "Generative AI Training in India | Markrich Solutions",
    description:
      "Looking for generative AI training in India? Explore enterprise generative AI learning programmes and upskilling for employees. Request a workshop today!",
    image: "/blog/generative-ai-training-india-workplace.jpg",
    imageAlt: "How AI training helps business in a modern workspace",
    date: "2026-12-28",
    dateLabel: "28 December 2026",
  },
];

export const getBlogPost = (slug) => blogPosts.find((post) => post.slug === slug);
