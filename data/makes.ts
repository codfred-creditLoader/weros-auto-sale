export type Make = { name: string; slug: string; logo: string };

// Using worldvectorlogo CDN for clean SVG logos. Display monochrome via CSS filter.
export const makes: Make[] = [
  { name: "Ford", slug: "ford", logo: "https://cdn.worldvectorlogo.com/logos/ford-1.svg" },
  { name: "Chevrolet", slug: "chevy", logo: "https://cdn.worldvectorlogo.com/logos/chevrolet-3.svg" },
  { name: "Toyota", slug: "toyota", logo: "https://cdn.worldvectorlogo.com/logos/toyota-7.svg" },
  { name: "Honda", slug: "honda", logo: "https://cdn.worldvectorlogo.com/logos/honda-3.svg" },
  { name: "Nissan", slug: "nissan", logo: "https://cdn.worldvectorlogo.com/logos/nissan-7.svg" },
  { name: "Dodge", slug: "dodge", logo: "https://cdn.worldvectorlogo.com/logos/dodge-1.svg" },
  { name: "Kia", slug: "kia", logo: "https://cdn.worldvectorlogo.com/logos/kia-motors.svg" },
  { name: "Hyundai", slug: "hyundai", logo: "https://cdn.worldvectorlogo.com/logos/hyundai-motor-company-2.svg" },
];
