export type Car = {
  id: string;
  year: number;
  make: string;
  model: string;
  trim?: string;
  mileage: number;
  priceBucket: "under5" | "under10" | "under15" | "under20" | "under25" | "over25";
  bodyStyle: "Sedan" | "SUV" | "Truck" | "Coupe" | "Hatchback" | "Van";
  image: string;
};

export const inventory: Car[] = [
  {
    id: "1",
    year: 2017,
    make: "Ford",
    model: "F-150",
    trim: "XLT 4x4",
    mileage: 89420,
    priceBucket: "under20",
    bodyStyle: "Truck",
    image:
      "https://images.unsplash.com/photo-1605893477799-b99e3b8b93fe?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "2",
    year: 2015,
    make: "Chevy",
    model: "Silverado 1500",
    trim: "LT",
    mileage: 112300,
    priceBucket: "under15",
    bodyStyle: "Truck",
    image:
      "https://images.unsplash.com/photo-1571987502227-9231b837d92a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "3",
    year: 2018,
    make: "Toyota",
    model: "Camry",
    trim: "SE",
    mileage: 68750,
    priceBucket: "under15",
    bodyStyle: "Sedan",
    image:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "4",
    year: 2014,
    make: "Honda",
    model: "Civic",
    trim: "EX",
    mileage: 134200,
    priceBucket: "under10",
    bodyStyle: "Sedan",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "5",
    year: 2016,
    make: "Nissan",
    model: "Altima",
    trim: "S",
    mileage: 98640,
    priceBucket: "under10",
    bodyStyle: "Sedan",
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "6",
    year: 2019,
    make: "Dodge",
    model: "Charger",
    trim: "SXT",
    mileage: 54320,
    priceBucket: "under20",
    bodyStyle: "Sedan",
    image:
      "https://images.unsplash.com/photo-1612825173281-9a193378527e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "7",
    year: 2013,
    make: "Toyota",
    model: "Corolla",
    trim: "LE",
    mileage: 156800,
    priceBucket: "under5",
    bodyStyle: "Sedan",
    image:
      "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "8",
    year: 2017,
    make: "Kia",
    model: "Optima",
    trim: "LX",
    mileage: 84500,
    priceBucket: "under10",
    bodyStyle: "Sedan",
    image:
      "https://images.unsplash.com/photo-1606664922998-f180261d0908?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "9",
    year: 2018,
    make: "Hyundai",
    model: "Elantra",
    trim: "SEL",
    mileage: 71200,
    priceBucket: "under15",
    bodyStyle: "Sedan",
    image:
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "10",
    year: 2020,
    make: "Ford",
    model: "Escape",
    trim: "SE",
    mileage: 42100,
    priceBucket: "under25",
    bodyStyle: "SUV",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "11",
    year: 2016,
    make: "Honda",
    model: "CR-V",
    trim: "EX-L",
    mileage: 106800,
    priceBucket: "under15",
    bodyStyle: "SUV",
    image:
      "https://images.unsplash.com/photo-1568844293986-8d0400bd4745?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "12",
    year: 2019,
    make: "Chevy",
    model: "Equinox",
    trim: "LT",
    mileage: 62400,
    priceBucket: "under20",
    bodyStyle: "SUV",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
  },
];

export const priceBuckets = [
  { id: "under5", label: "Under $5,000", short: "Under $5k" },
  { id: "under10", label: "Under $10,000", short: "Under $10k" },
  { id: "under15", label: "Under $15,000", short: "Under $15k" },
  { id: "under20", label: "Under $20,000", short: "Under $20k" },
  { id: "under25", label: "Under $25,000", short: "Under $25k" },
  { id: "all", label: "All Cars", short: "All Cars" },
] as const;
