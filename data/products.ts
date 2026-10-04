// data/products.ts
export type ProductCategory = 'Solar Panels' | 'Inverters' | 'Batteries' | 'Energy Storage' | 'Solar Lighting' | 'Water Pumping' | 'Solar Surveillance';

export interface Product {
  id: string;
  brand: string;
  name: string;
  category: ProductCategory;
  image: string;
  power?: string;
  efficiency?: string;
  technology?: string;
  features: string[];
  warranty?: string;
  application: string;
}

export const products: Product[] = [
  {
    id: "pnl-jinko-tiger-neo",
    brand: "JinkoSolar",
    name: "Tiger Neo N-type 72HL4-(V)",
    category: "Solar Panels",
    image: "/IMG_8897.PNG", // Updated to standard framed panel
    power: "560W - 580W",
    efficiency: "Up to 22.45%",
    technology: "N-type TOPCon",
    features: ["SMBB Technology", "Hot 2.0 Technology"],
    application: "Commercial & Industrial"
  },
  {
    id: "pnl-longi-himo",
    brand: "LONGi",
    name: "Hi-MO Series",
    category: "Solar Panels",
    image: "/IMG_8899.PNG", // Updated to the all-black panel
    power: "540W - 555W",
    efficiency: "Up to 21.5%",
    technology: "Half-Cell Monocrystalline",
    features: ["Excellent outdoor power generation", "High module quality"],
    application: "Residential / Commercial"
  },
  {
    id: "pnl-trina-vertex",
    brand: "Trina Solar",
    name: "Vertex S+",
    category: "Solar Panels",
    image: "/IMG_8900.PNG", // Updated to grid-line panel
    power: "415W - 435W",
    technology: "N-type i-TOPCon",
    features: ["Dual-glass design", "Ultra-low degradation"],
    application: "Premium Residential"
  },
  {
    id: "inv-victron-multiplus",
    brand: "Victron Energy",
    name: "MultiPlus-II",
    category: "Inverters",
    image: "/IMG_8904.WEBP",
    power: "3000VA",
    technology: "Pure Sine Wave",
    features: ["PowerControl", "PowerAssist", "ESS functionality"],
    application: "Residential / Marine"
  },
  {
    id: "bat-deye-ess",
    brand: "Deye",
    name: "Energy Storage System",
    category: "Energy Storage",
    image: "/IMG_8906.WEBP",
    power: "High Capacity",
    technology: "Lithium Iron Phosphate",
    features: ["Wall-mounted design", "Smart BMS", "High safety standard"],
    application: "Residential / Commercial"
  },
  {
    id: "inv-deye-hybrid",
    brand: "Deye",
    name: "Hybrid Inverter System",
    category: "Inverters",
    image: "/IMG_8907.JPG",
    power: "8kW - 12kW",
    technology: "Hybrid",
    features: ["Smart energy management", "Sleek wall-mount profile"],
    application: "Residential / Commercial"
  },
  {
    id: "bat-huawei-luna",
    brand: "Huawei",
    name: "LUNA2000 Smart String ESS",
    category: "Energy Storage",
    image: "/IMG_8908.JPG",
    power: "5kWh - 15kWh",
    technology: "Lithium Iron Phosphate (LiFePO4)",
    features: ["Modular design", "100% depth of discharge", "Lithium iron phosphate cell"],
    application: "Residential / Commercial"
  },
  {
    id: "bat-felicity-top",
    brand: "Felicity Solar",
    name: "LiFePO4 Battery (Top Terminal)",
    category: "Batteries",
    image: "/IMG_8902.PNG", 
    power: "12V 200AH",
    technology: "Lithium Iron Phosphate (LiFePO4)",
    features: ["Built-in smart BMS", "High cycle life", "Deep cycle recovery"],
    application: "Residential / Solar Backup"
  },
  {
    id: "bat-felicity-cabinet",
    brand: "Felicity Solar",
    name: "High Capacity Battery Cabinet",
    category: "Energy Storage",
    image: "/IMG_8903.WEBP", 
    power: "Modular / Scalable",
    technology: "Lithium Iron Phosphate (LiFePO4)",
    features: ["Floor-mounted cabinet", "Integrated display", "Scalable architecture"],
    application: "Heavy Commercial / Industrial"
  },
  {
    id: "sys-solar-pump",
    brand: "Generic/OEM",
    name: "Submersible Solar Water Pump",
    category: "Water Pumping",
    image: "/IMG_8910.PNG",
    features: ["Deep well extraction", "Direct DC operation", "Stainless steel housing"],
    application: "Agriculture / Rural Water Supply"
  },
  {
    id: "sys-solar-street",
    brand: "Generic/OEM",
    name: "Integrated Solar Street Light",
    category: "Solar Lighting",
    image: "/IMG_8911.JPG",
    power: "100W - 300W",
    features: ["Motion sensor", "Integrated lithium battery", "Remote control included"],
    application: "Municipal / Industrial perimeters"
  },
  {
    id: "inv-must-solar",
    brand: "MUST",
    name: "PV1800 VHM Series",
    category: "Inverters",
    image: "/IMG_8912.JPG",
    power: "3KW - 5.5KW",
    technology: "High Frequency Pure Sine Wave",
    features: ["Built-in MPPT solar charge controller", "Configurable AC/Solar input priority"],
    application: "Residential"
  },
  {
    id: "sys-solar-camera-ptz",
    brand: "Generic/OEM",
    name: "Solar PTZ Security Camera",
    category: "Solar Surveillance",
    image: "/IMG_8913.JPG",
    features: ["Integrated solar panel", "Pan-Tilt-Zoom (PTZ) capability", "Wireless connectivity", "Off-grid continuous operation"],
    application: "Residential / Commercial / Site Security"
  }
];