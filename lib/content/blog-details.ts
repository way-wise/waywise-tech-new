import { assets } from "@/lib/assets";

export type BlogImage = { src: string; width: number; height: number; alt: string };

export type BlogComment = {
  name: string;
  date: string;
  text: string;
  avatar: BlogImage;
  /** A reply under the comment, drawn indented with a coloured rule. */
  reply?: { name: string; date: string; text: string; avatar: BlogImage; rule: "gold" | "navy" };
};

export type BlogSection = { heading: string; paragraphs: string[] };

const comments: BlogComment[] = [];

export const blogDetails = {
  wideImage: {
    src: assets.blogDetailsWide,
    width: 1808,
    height: 760,
    alt: "Abstract software development concept with a professional working at a computer",
  } satisfies BlogImage,
  pairImages: [
    {
      src: assets.blogDetailsLeft,
      width: 1160,
      height: 900,
      alt: "A product professional reviewing digital work on a laptop",
    },
    {
      src: assets.blogDetailsRight,
      width: 1160,
      height: 900,
      alt: "A developer working at a computer in a focused workspace",
    },
  ] satisfies BlogImage[],
  /** No reader comments are published yet; do not show template comments as real. */
  comments,
  commentForm: {
    heading: "Leave a Comment",
    name: "What's your name?",
    email: "Email Address",
    message: "Your message",
    submit: "Post Comment",
  },
  related: {
    heading: "More from Way-Wise Tech",
    intro: "Explore practical ideas for planning, designing, and building digital products.",
    seeAll: { label: "See All", href: "/insights" },
  },
};
