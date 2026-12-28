import { shopImg } from '../../../lib/assets.js';

// Header menu as it is on firstday.com on 2026-12-28. Generated from the production header markup.

const families = [
  {
    id: 'nav_family_toddlers', title: "Toddlers", subtitle: "(2-4)", icon: 'toddler', url: "/pages/shop-by-age#toddlers",
    image: shopImg("image_3_a1e577a2-5d72-419b-b421-e5963d23f2ba.png"),
    products: [
      ["Toddlers' Multivitamin", "Helps fill missing nutrients in young children.", "toddlers-multi.png", "/products/the-no-junk-toddlers-multivitamin"],
      ["Toddlers' Probiotic+", "To support immunity, digestion, and oral health.", "toddlers-prob.png", "/products/toddlers-3-in-1-probiotic"],
    ].map(([title, description, file, url]) => ({ title, description, image: shopImg(file), url })),
  },
  {
    id: 'nav_family_kids', title: "Kids", subtitle: "(4-12)", icon: 'kid', url: "/pages/shop-by-age#kids", openByDefault: true,
    image: shopImg("1_8bf00870-4a86-4b43-ac13-a81e3af3674c.png"),
    products: [
      ["Kids' Multivitamin", "Support for mood, behavior & picky eating.", "kids-multi.png", "/products/kids-enrichment-vitamin"],
      ["Kids' Probiotic+", "To support immunity, digestion, and oral health.", "kids-prob.png", "/products/kids-belly-biotic"],
      ["Kids' Magnesium", "Melatonin-free support for relaxation & sleep.", "kids-mag.png", "/products/kids-calming-magnesium"],
      ["Kids' Brain Support", "Support for focus, learning, and behavior.", "kids-brain.png", "/products/kids-daily-focus"],
      ["Kids' Protein + Fiber + Collagen Ready-to-Pour", "Support for better recovery, energy & digestion.", "KFP-GWP-Banner.png", "/products/kids-protein-fiber-collagen-15-pack-kpf"],
      ["Kids' Starter Pack", "Daily nutrition plus support for digestion, gut health & immunity.", "Rebrand_Broad_Images_19.png", "/products/kids-tlc-starter-pack"],
      ["Kids' Day/Night Pack", "Day and night support for growing kids. Ages 4-12.", "5_cebacdbb-14a7-4093-a961-4e3c973f118d.png", "/products/kids-dream-team-starter-pack"],
    ].map(([title, description, file, url]) => ({ title, description, image: shopImg(file), url })),
  },
  {
    id: 'nav_family_teens', title: "Teens", subtitle: "(13-17)", icon: 'teen', url: "/pages/shop-by-age#teens",
    image: shopImg("2_af42135b-345a-456c-b655-8900f191cce4.png"),
    products: [
      ["Teens' Multivitamin", "Support for motivation, energy & immunity.", "teens-multi.png", "/products/teens-kickstart-vitamin"],
      ["Teens' Probiotic+", "To support immunity, digestion, and skin health.", "ttb_1_-_Hero_Image_-_Teens_Tribiotics_-_Bottle_result.webp", "/products/teens-gut-sustainer"],
      ["Teens' Magnesium", "Melatonin-free support for relaxation & sleep.", "teens-mag.png", "/products/teens-calming-magnesium"],
      ["Teens' Brain Support", "Support for focus, learning, and memory recall.", "teens-brain.png", "/products/teens-daily-focus"],
      ["Teens' Protein + Fiber + Collagen Ready-to-Pour", "Support for better recovery, energy & digestion.", "TFP-GWP-Banner.png", "/products/teens-protein-fiber-collagen-15-pack-tpf"],
      ["Teens' Starter Pack", "Daily nutrition while also supporting skin health & immunity.", "Rebrand_Broad_Images_20.png", "/products/teens-defense-starter-pack"],
      ["Teens' Day/Night Pack", "Nutritional support for motivated days and calm nights. Ages 13+", "3_fc031422-e4a6-434a-bd2a-9b1ab2653b34.png", "/products/teens-dream-team-starter-pack"],
    ].map(([title, description, file, url]) => ({ title, description, image: shopImg(file), url })),
  },
  {
    id: 'nav_family_women', title: "Women", subtitle: "(18+)", icon: 'woman', url: "/pages/shop-by-age#womens",
    image: shopImg("3_54b04dbc-9e14-4418-9eb6-8e732f30b949.png"),
    products: [
      ["Women's Multivitamin", "Support for energy, skin & hair health.", "woman-multi.png", "/products/womens-supercharge-vitamin"],
      ["Women's Probiotic+", "To support immunity, digestion, and bloating.", "FD_WomensTri_Front.png", "/products/womens-good-gut"],
      ["Adults' Protein + Fiber + Collagen Ready-to-Pour", "Protein, fiber and clinical-dose collagen for muscle, gut and skin.", "AFP-GWP-Banner.png", "/products/adults-protein-fiber-collagen-15-pack-apf"],
      ["Women's Starter Pack", "Helps combat exhaustion while promoting gut health, immunity and vaginal health.", "Rebrand_Broad_Images_21.png", "/products/womens-wellness-starter-pack"],
    ].map(([title, description, file, url]) => ({ title, description, image: shopImg(file), url })),
  },
  {
    id: 'nav_family_men', title: "Men", subtitle: "(18+)", icon: 'man', url: "/pages/shop-by-age#mens",
    image: shopImg("4_4d8f7961-2fb0-45d8-be49-d676c39e5549.png"),
    products: [
      ["Men's Multivitamin", "Power-packed nutrition for men.", "men-multi.png", "/products/mens-provisions-vitamin"],
      ["Men's Probiotic+", "To support immunity, digestion, and recovery.", "men-prob.png", "/products/mens-gut-guardian"],
      ["Men's Brain Support", "Bolsters focus, memory and mental clarity.", "men-brain.png", "/products/mens-daily-focus"],
      ["Adults' Protein + Fiber + Collagen Ready-to-Pour", "Protein, fiber and clinical-dose collagen for muscle, gut and skin.", "AFP-GWP-Banner.png", "/products/adults-protein-fiber-collagen-15-pack-apf"],
      ["Men's Starter Pack", "Perform your best with enhanced nutrition & muscle strength.", "Rebrand_Broad_Images_22.png", "/products/mens-power-up-starter-pack"],
    ].map(([title, description, file, url]) => ({ title, description, image: shopImg(file), url })),
  },
];

const categories = [
  { title: "Daily Vitamins", image: shopImg("1_c52d747b-af57-4639-94e8-4038088fb078.png"), url: "/pages/sale#vitamins" },
  { title: "Calming Magnesium", image: shopImg("3_d9e36d9b-37e2-4bb5-8d70-02db79632fb4.png"), url: "/pages/sale#magnesium" },
  { title: "3-in-1 Probiotics", image: shopImg("2_33f81581-0196-41fd-b343-0cc047f3ff86.png"), url: "/pages/sale#probiotics" },
  { title: "Brain Support", image: shopImg("4_278f00a3-315a-4e4d-bf6f-ba08899d82dd.png"), url: "/pages/sale#brain" },
  { title: "Protein + Fiber + Collagen", image: shopImg("apf-aio-pk-pouch.png"), url: "/pages/sale#protein" },
];

const banner = { url: "/pages/family-bundle-builder-evergreen", heading: "Bundle Builder Offer", offer: "More Benefits + Up To 4 Free Gifts", button: "Shop", image: shopImg("mobile-confetti-nyny-transparent.gif") };

export const newYearNav = { families, categories, banner };
