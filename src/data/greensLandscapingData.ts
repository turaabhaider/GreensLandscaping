export interface ServiceCardItem {
  id: string;
  category:
    | "Lawn Care & Maintenance"
    | "Landscaping & Lawn Installation"
    | "Hardscaping & Outdoor Living"
    | "Winter Weather Services";
  title: string;
  description: string;
  image: string;
  featured?: boolean;
}

export interface GalleryProjectItem {
  id: string;
  title: string;
  category:
    | "Lawn Maintenance"
    | "Landscape Transformations"
    | "Paver Patios"
    | "Retaining Walls"
    | "Outdoor Kitchens"
    | "Hydro-Seeding";
  image: string;
  tall?: boolean;
}

export const BUSINESS_INFO = {
  name: "GreensLandscaping",
  phoneDisplay: "615-428-1936",
  phoneHref: "tel:6154281936",
  email: "wgreenslandscaping@gmail.com",
  emailHref: "mailto:wgreenslandscaping@gmail.com",
  serviceArea: "Nashville & Middle Tennessee",
  facebookLabel: "GreensLandscapingTN",
  facebookUrl: "https://www.facebook.com/GreensLandscapingTN/",
  recommendationLabel: "100% Recommended on Facebook",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Seasonal", href: "#seasonal" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: ServiceCardItem[] = [
  // Hardscaping & Outdoor Living (visual emphasis)
  {
    id: "paver-patios",
    category: "Hardscaping & Outdoor Living",
    title: "Paver Patios",
    description:
      "Precision-leveled stone and concrete paver patios engineered for entertaining and longevity.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "retaining-walls",
    category: "Hardscaping & Outdoor Living",
    title: "Retaining Walls",
    description:
      "Structural and decorative retaining walls that manage grade changes across sloped yards.",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "outdoor-kitchens",
    category: "Hardscaping & Outdoor Living",
    title: "Outdoor Kitchens",
    description:
      "Built-in grill islands, prep counters, and durable stonework for backyard gatherings.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "outdoor-living",
    category: "Hardscaping & Outdoor Living",
    title: "Custom Outdoor Living Spaces",
    description:
      "Cohesive seating zones, walkways, and transitions tailored to your architecture.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },

  // Lawn Care & Maintenance
  {
    id: "one-time-mowing",
    category: "Lawn Care & Maintenance",
    title: "One-Time Lawn Mowing",
    description:
      "Clean, even cuts and border trimming when a property needs an immediate reset.",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "routine-maintenance",
    category: "Lawn Care & Maintenance",
    title: "Routine Lawn Maintenance",
    description:
      "Consistent mowing, edging, and blowing schedules for residential and commercial turf.",
    image:
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mulching",
    category: "Lawn Care & Maintenance",
    title: "Mulching",
    description:
      "Fresh bed edging and uniform mulch application to lock in moisture and frame plantings.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "general-lawn-care",
    category: "Lawn Care & Maintenance",
    title: "General Lawn Care",
    description:
      "Day-to-day property upkeep focused on healthy growth and tidy sightlines.",
    image:
      "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=900&q=80",
  },

  // Landscaping & Lawn Installation
  {
    id: "landscape-overhauls",
    category: "Landscaping & Lawn Installation",
    title: "Complete Landscape Overhauls",
    description:
      "Full-property yard transformations combining grading, beds, stone, and turf.",
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "hydro-seeding",
    category: "Landscaping & Lawn Installation",
    title: "Hydro-Seeding",
    description:
      "Efficient slurry seeding for rapid, uniform grass establishment on open lawns.",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "landscape-design",
    category: "Landscaping & Lawn Installation",
    title: "Landscape Design & Improvements",
    description:
      "Thoughtful layout upgrades that improve flow, curb appeal, and usability.",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "garden-beds",
    category: "Landscaping & Lawn Installation",
    title: "Garden Bed Installation",
    description:
      "Defined planting beds prepared for perennials, shrubs, and seasonal color.",
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80",
  },

  // Winter Weather Services
  {
    id: "snow-plowing",
    category: "Winter Weather Services",
    title: "Snow Plowing",
    description:
      "Timely clearing for commercial lots, private drives, and high-traffic access lanes.",
    image:
      "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "driveway-snow",
    category: "Winter Weather Services",
    title: "Driveway & Sidewalk Snow Removal",
    description:
      "Driveway snow removal and sidewalk snow removal to keep entry paths passable.",
    image:
      "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "pre-salting",
    category: "Winter Weather Services",
    title: "Pre-Salting Applications",
    description:
      "Preventive treatments applied ahead of winter weather events.",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ice-melt",
    category: "Winter Weather Services",
    title: "Ice Melt Treatments",
    description:
      "Targeted de-icing for steps, walkways, and exposed hardscape surfaces.",
    image:
      "https://images.unsplash.com/photo-1457269449834-928af64c684d?auto=format&fit=crop&w=900&q=80",
  },
];

export const GALLERY_PROJECTS: GalleryProjectItem[] = [
  {
    id: "p1",
    title: "Stone Paver Terrace",
    category: "Paver Patios",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    tall: true,
  },
  {
    id: "p2",
    title: "Curved Lawn & Bed Stripes",
    category: "Lawn Maintenance",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "p3",
    title: "Backyard Outdoor Kitchen",
    category: "Outdoor Kitchens",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "p4",
    title: "Tiered Retaining Wall",
    category: "Retaining Walls",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=80",
    tall: true,
  },
  {
    id: "p5",
    title: "Full Property Renovation",
    category: "Landscape Transformations",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "p6",
    title: "Fresh Turf & Hydro-Seeding",
    category: "Hydro-Seeding",
    image:
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=1000&q=80",
  },
];

export const WHY_CHOOSE_CARDS = [
  {
    title: "Full-Service Solutions",
    description:
      "From simple mowing to complete outdoor renovations under one roof.",
  },
  {
    title: "Versatile Expertise",
    description:
      "Lawn care, landscaping, hardscaping, and winter services built for real properties.",
  },
  {
    title: "Residential & Commercial",
    description:
      "Solutions calibrated for single-family homes, estates, and commercial grounds.",
  },
  {
    title: "Year-Round Property Care",
    description:
      "Outdoor maintenance that adapts smoothly through changing Middle Tennessee seasons.",
  },
];