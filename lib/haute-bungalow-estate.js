// Place this file at: lib/haute-bungalow-estate.js
//
// Single source of truth for the Haute Golf Bungalows project page.
// This is a plain JS module (no "use client") so both the server page and the
// client components can import from it.

export const PROJECT_NAME = "Haute Golf Bungalows";
export const PROJECT_SLUG = "haute-golf-bungalows"; // must match the folder name in /app
export const SITE_URL = "https://www.hautedevelopers.com";
export const PAGE_URL = `${SITE_URL}/${PROJECT_SLUG}`;

export const PHONE_DISPLAY = "+91 99118 07193";
export const PHONE_TEL = "+919911807193";

/* ─────────────────────────────────────────
   IMAGE LINKS
───────────────────────────────────────── */
const ph = (w, h, label) =>
  `https://placehold.co/${w}x${h}/1a4a3a/f5d483/png?text=${encodeURIComponent(label)}`;

export const images = {
  // Hero background (desktop + mobile)
  hero: "https://res.cloudinary.com/dpbitfczf/image/upload/v1794759937/Warm_Modern_Mansion_Estate_ky5mix.png",
  // About section image
  about: "https://res.cloudinary.com/dpbitfczf/image/upload/v1794759936/Golden_Hour_Modern_Mansion_Retreat_fr8b50.webp",
  // Location / route map image (Location Advantage section)
  locationMap: "https://res.cloudinary.com/dpbitfczf/image/upload/v1794819865/blog-covers/ub6qa86i9dxprk0orvy5.webp",
  // Master plan / site layout image
  layout:
    "https://res.cloudinary.com/dpbitfczf/image/upload/v1794758313/haute-bungalow-masterplan-edited_cscfrb.webp",
  // 1200x630 social share image (must be a full https:// URL)
  og: ph(1200, 630, "SOCIAL SHARE IMAGE 1200x630 - Haute Golf Bungalows"),
};

// Google Maps embed URL (the src="..." value from Share > Embed a map)
export const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3817.6653397872874!2d77.5498478!3d28.726500100000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf30a7d3150db%3A0x4827190b834fdcdb!2sHaute%20Golf%20Bungalows!5e1!3m2!1sen!2sin!4v1794824531683!5m2!1sen!2sin";

/* ─────────────────────────────────────────
   FAQS — fallback list used by BungalowFAQ if no `items` are passed
───────────────────────────────────────── */
export const faqs = [
  {
    q: `Where is ${PROJECT_NAME} located?`,
    a: `${PROJECT_NAME} is on the Delhi–Meerut Expressway (NE-3) in Ghaziabad, Uttar Pradesh, near Hawa Hawai. It is a Haute World Developers project spread across 450 acres.`,
  },
  {
    q: "How many bungalows are there and how big is the project?",
    a: "The project spans 450 acres of total land with only 471 bungalows, which keeps the estate low-density with large sizes and private gardens.",
  },
  {
    q: "What are the prices of the bungalows?",
    a: "Luxury bungalows start from ₹6.5 Cr and premium estate bungalows are ₹16 Cr. The bungalow package is ₹34,000 per sq. yd., effective 20 November 2026. Please confirm final pricing with our team.",
  },
  {
    q: "How well connected is the project to Delhi, Noida and Ghaziabad?",
    a: "The site is close to NH-24 and the Delhi–Meerut Expressway, about 15 minutes from Sector 62 Noida, 25 minutes from Akshardham Metro Station, 15 minutes from Ghaziabad Railway Station, 15 minutes from Indirapuram and 30 minutes from Hindon Airport.",
  },
  {
    q: "How do I book a site visit?",
    a: `Use the enquiry form on this page or call ${PHONE_DISPLAY}. Our team will arrange a complimentary site visit and share availability, payment plans and documentation.`,
  },
];