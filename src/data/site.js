import {
  FiAward,
  FiGift,
  FiHeart,
  FiShield,
  FiTruck,
  FiRefreshCw,
  FiLock,
  FiPackage,
} from "react-icons/fi";

export const whatsappLink = "https://wa.me/917015815700";

export const navLinks = [
  { label: "Home", type: "path", value: "/" },
  { label: "Shop", type: "path", value: "/shop" },
  { label: "Collections", type: "section", value: "collections" },
  { label: "Gifts", type: "section", value: "occasions" },
  { label: "Our Story", type: "section", value: "promise" },
  { label: "Contact", type: "section", value: "footer" },
];

export const themePresets = {
  hero: {
    name: "Warm Cream",
    bg:
      "radial-gradient(circle at 18% 20%, rgba(250,210,171,.55), transparent 30%), radial-gradient(circle at 82% 12%, rgba(236,180,190,.36), transparent 24%), linear-gradient(135deg, #fff8ed 0%, #f3dfc4 48%, #f8eee5 100%)",
    glow: "rgba(196, 142, 68, .24)",
    accent: "#a76f28",
  },
  nazariya: {
    name: "Champagne Gold",
    bg:
      "radial-gradient(circle at 78% 18%, rgba(212,168,88,.42), transparent 26%), radial-gradient(circle at 24% 78%, rgba(28,70,115,.14), transparent 22%), linear-gradient(135deg, #fffaf1 0%, #ead2ad 52%, #f8efe2 100%)",
    glow: "rgba(181, 118, 35, .26)",
    accent: "#9b671e",
  },
  blush: {
    name: "Blush Pastel",
    bg:
      "radial-gradient(circle at 16% 24%, rgba(255,196,205,.48), transparent 28%), radial-gradient(circle at 76% 82%, rgba(246,219,160,.36), transparent 26%), linear-gradient(135deg, #fff9f4 0%, #f8dfe4 45%, #fff1da 100%)",
    glow: "rgba(215, 132, 150, .22)",
    accent: "#b46d74",
  },
  milestone: {
    name: "Milestone Warmth",
    bg:
      "radial-gradient(circle at 12% 72%, rgba(241,179,111,.4), transparent 28%), radial-gradient(circle at 84% 18%, rgba(255,228,197,.56), transparent 28%), linear-gradient(135deg, #fff7ea 0%, #edcfa5 48%, #f9e6dc 100%)",
    glow: "rgba(194, 112, 42, .2)",
    accent: "#a85d2a",
  },
  ivory: {
    name: "Ivory Gold",
    bg:
      "radial-gradient(circle at 22% 18%, rgba(248,225,170,.4), transparent 26%), radial-gradient(circle at 76% 72%, rgba(219,179,92,.28), transparent 30%), linear-gradient(135deg, #fffdf7 0%, #efe2c5 52%, #fff6eb 100%)",
    glow: "rgba(203, 154, 67, .26)",
    accent: "#b38432",
  },
  story: {
    name: "Soft Heirloom",
    bg:
      "radial-gradient(circle at 20% 18%, rgba(255,229,211,.5), transparent 28%), radial-gradient(circle at 78% 78%, rgba(203,177,116,.24), transparent 30%), linear-gradient(135deg, #fffaf4 0%, #eadcc9 50%, #fbf1ea 100%)",
    glow: "rgba(183, 132, 73, .18)",
    accent: "#8c5f35",
  },
  footer: {
    name: "Evening Ivory",
    bg:
      "radial-gradient(circle at 18% 24%, rgba(220,166,85,.24), transparent 32%), radial-gradient(circle at 82% 76%, rgba(236,187,183,.22), transparent 28%), linear-gradient(135deg, #241a14 0%, #4d321f 54%, #221712 100%)",
    glow: "rgba(236, 185, 106, .28)",
    accent: "#f2c16c",
  },
};

export const collections = [
  {
    title: "Nazariya Bracelets",
    slug: "nazariya-bracelets",
    eyebrow: "Protection, love, blessings",
    copy:
      "Black beads and warm gold details crafted for tiny wrists and everyday protection.",
    theme: "nazariya",
    accent: "#9b671e",
    visual: "evil-eye",
  },
  {
    title: "Evil Eye Collection",
    slug: "evil-eye-collection",
    eyebrow: "A little shield of grace",
    copy:
      "Blue-eye motifs, soft sparkle, and heirloom finishes designed for baby gifting.",
    theme: "nazariya",
    accent: "#164c82",
    visual: "evil-eye",
  },
  {
    title: "Diamond Nazariya",
    slug: "diamond-nazariya",
    eyebrow: "Tiny sparkle, big meaning",
    copy:
      "A refined edit of diamond-accented nazariya pieces for milestone moments.",
    theme: "ivory",
    accent: "#b38432",
    visual: "diamond",
  },
  {
    title: "Cute Charm Bracelets",
    slug: "cute-charm-bracelets",
    eyebrow: "Playful, polished, precious",
    copy:
      "Bows, clouds, hearts, crowns, and soft pastel charm stories made luxe.",
    theme: "blush",
    accent: "#b46d74",
    visual: "bow",
  },
  {
    title: "Baby Bangles",
    slug: "baby-bangles",
    eyebrow: "Classic gold for first rituals",
    copy:
      "Elegant baby-safe bangles with gentle edges and ceremonial warmth.",
    theme: "ivory",
    accent: "#b38432",
    visual: "bangle",
  },
  {
    title: "Milestone Gifts",
    slug: "milestone-gifts",
    eyebrow: "For firsts worth keeping",
    copy:
      "Keepsake jewellery for naming ceremonies, first birthdays, and early memories.",
    theme: "milestone",
    accent: "#a85d2a",
    visual: "moon",
  },
  {
    title: "Rakhi Gifts",
    slug: "rakhi-gifts",
    eyebrow: "Sweet bonds, golden blessings",
    copy:
      "Baby rakhi bracelets with charm-led details, packaged for emotional gifting.",
    theme: "blush",
    accent: "#b46d74",
    visual: "rakhi",
  },
  {
    title: "Premium Gold Collection",
    slug: "premium-gold-collection",
    eyebrow: "18K glow, heirloom finish",
    copy:
      "A richer edit of gold baby bracelets made for family celebrations.",
    theme: "ivory",
    accent: "#a56f22",
    visual: "crown",
  },
];

export const occasions = [
  {
    title: "Naming Ceremony",
    slug: "naming-ceremony",
    copy: "Personalized nazariya pieces for the first name the family cherishes.",
    visual: "name",
  },
  {
    title: "First Birthday",
    slug: "first-birthday",
    copy: "A tiny bracelet for one whole year of joy, wonder, and blessings.",
    visual: "moon",
  },
  {
    title: "Baby Shower",
    slug: "baby-shower",
    copy: "Soft gifting jewellery for welcoming a new little life with love.",
    visual: "heart",
  },
  {
    title: "Rakhi Gifts",
    slug: "rakhi-gifts",
    copy: "Celebratory baby rakhi jewellery with a premium keepsake feeling.",
    visual: "rakhi",
  },
  {
    title: "First Milestone",
    slug: "first-milestone",
    copy: "Keepsake bracelets for first smile, first step, and first rituals.",
    visual: "star",
  },
];

export const promises = [
  {
    icon: FiAward,
    title: "18K Real Gold",
    copy: "A warm heirloom finish crafted with premium gold and soft skin contact in mind.",
  },
  {
    icon: FiShield,
    title: "Nazariya Protection",
    copy: "Designed around the beloved black-bead tradition for everyday blessings.",
  },
  {
    icon: FiHeart,
    title: "Baby Safe Materials",
    copy: "Smooth edges, hypoallergenic finishes, and comfort-first proportions.",
  },
  {
    icon: FiGift,
    title: "Gifting Ready",
    copy: "Presented with keepsake packaging, message cards, and occasion-led curation.",
  },
];

export const serviceHighlights = [
  { icon: FiTruck, title: "Free Shipping", copy: "On every baby jewellery order" },
  { icon: FiLock, title: "Secure Payments", copy: "Encrypted checkout experience" },
  { icon: FiRefreshCw, title: "Easy Returns", copy: "Thoughtful support after purchase" },
  { icon: FiPackage, title: "Premium Packaging", copy: "Gift-ready keepsake boxes" },
];

export const testimonials = [
  {
    name: "Aarohi M.",
    role: "Gifted for a naming ceremony",
    quote:
      "The bracelet felt delicate, meaningful, and beautifully packed. It became the most emotional gift at the ceremony.",
  },
  {
    name: "Riya S.",
    role: "Bought a protection bracelet",
    quote:
      "Soft on the wrist, premium in finish, and exactly the kind of nazariya piece I wanted for my baby.",
  },
  {
    name: "Kabir & Meera",
    role: "First birthday keepsake",
    quote:
      "It looked like a tiny heirloom. The details were cute without ever feeling childish or loud.",
  },
];

export const socialGallery = [
  { title: "Blessing Bracelet", visual: "evil-eye" },
  { title: "Blush Bow Charm", visual: "bow" },
  { title: "Gold Milestone", visual: "moon" },
  { title: "Name Keepsake", visual: "name" },
  { title: "Premium Baby Gold", visual: "crown" },
  { title: "Rakhi Gift Edit", visual: "rakhi" },
];
