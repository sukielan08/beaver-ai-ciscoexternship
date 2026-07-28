export interface InvoiceLineItem {
  description: string;
  partNo: string;
  quantity: string;
  unit_price: number;
  total: number;
}

export interface SupplierMatch {
  name: string;
  product: string;
  price: number;
  leadTime: number;
  score: number;
  is_us: boolean;
  location: string;
}

export interface Invoice {
  id: string;
  filename: string;
  date: string;
  amount: number;
  subtotal: number;
  tax: number;
  savings: number;
  taxSavings: number;
  roi: number;
  category: string;
  items: string;
  status: "Processed" | "Processing" | "Failed";
  vendor: string;
  invoiceNumber: string;
  invoiceDate: string;
  uploadedAt: number;
  lineItems: InvoiceLineItem[];
  supplierMatches: SupplierMatch[];
  ocrText: string;
  summary: string;
}

export const DEMO_INVOICES: Invoice[] = [
  {
    id: "inv-001",
    filename: "SI-INV-784233_Siemens_AG.pdf",
    date: "2025-10-18",
    amount: 63100.0,
    subtotal: 61850.0,
    tax: 1250.0,
    savings: 7572.0,
    taxSavings: 530.04,
    roi: 0.631,
    category: "Industrial",
    items: "Siemens Industrial Components",
    status: "Processed",
    vendor: "Siemens AG",
    invoiceNumber: "SI-INV-784233",
    invoiceDate: "October 18, 2025",
    uploadedAt: Date.now() - 86400000 * 2,
    summary:
      "Optimizing procurement for infrastructure maintenance gear.",
    lineItems: [
      { description: "Stainless Steel Hex Bolts (M12 x 60mm)", partNo: "SS-HB-M12-60", quantity: "5,000", unit_price: 0.42, total: 2100.0 },
      { description: "Industrial LED Lighting Panels (120W)", partNo: "ILP-120W", quantity: "120", unit_price: 185.0, total: 22200.0 },
      { description: "Electrical Control Relays (24V DC)", partNo: "ECR-24DC", quantity: "300", unit_price: 38.4, total: 11520.0 },
      { description: "Shielded Power Cables (10m)", partNo: "SPC-10M", quantity: "200", unit_price: 64.9, total: 12980.0 },
      { description: "Industrial Junction Boxes (IP65 Rated)", partNo: "JBX-IP65", quantity: "180", unit_price: 72.5, total: 13050.0 },
    ],
    supplierMatches: [
      { name: "Access Technologies Inc", product: "Industrial LED Lighting Panels (120W)", price: 165.0, leadTime: 3, score: 98, is_us: true, location: "GA" },
      { name: "Looking Glass Media, LLC", product: "Industrial Junction Boxes (IP65 Rated)", price: 64.5, leadTime: 7, score: 95, is_us: true, location: "CA" },
      { name: "Aspire Transitional Services LLC", product: "Stainless Steel Hex Bolts (M12 x 60mm)", price: 0.35, leadTime: 5, score: 94, is_us: true, location: "TX" },
      { name: "Interpro Microsystems, Inc.", product: "Electrical Control Relays (24V DC)", price: 32.8, leadTime: 12, score: 93, is_us: true, location: "CA" },
      { name: "Albuquerque Windustrial Co.", product: "Shielded Power Cables (10m)", price: 56.5, leadTime: 4, score: 92, is_us: true, location: "NM" },
    ],
    ocrText:
      "SIEMENS AG\nInvoice: SI-INV-784233\nDate: October 18, 2025\n\n1. SS Hex Bolts M12x60mm  x5000  $0.42  $2,100.00\n2. LED Lighting 120W  x120  $185.00  $22,200.00\n3. Control Relays 24V  x300  $38.40  $11,520.00\n4. Power Cables 10m  x200  $64.90  $12,980.00\n5. Junction Boxes IP65  x180  $72.50  $13,050.00\n\nSubtotal: $61,850.00\nTax: $1,250.00\nTotal: $63,100.00",
  },
  {
    id: "inv-002",
    filename: "PO-2025-8821_MedLine_Supply.pdf",
    date: "2025-11-02",
    amount: 28450.0,
    subtotal: 27200.0,
    tax: 1250.0,
    savings: 4120.0,
    taxSavings: 288.4,
    roi: 0.45,
    category: "Medical Supplies",
    items: "MedLine Surgical & Safety Equipment",
    status: "Processed",
    vendor: "MedLine Industries",
    invoiceNumber: "PO-2025-8821",
    invoiceDate: "November 2, 2025",
    uploadedAt: Date.now() - 86400000 * 5,
    summary: "Quarterly restock of surgical consumables and PPE.",
    lineItems: [
      { description: "Nitrile Exam Gloves (Box of 100)", partNo: "NEG-100", quantity: "500", unit_price: 12.8, total: 6400.0 },
      { description: "Surgical Masks N95 (50-pack)", partNo: "SM-N95-50", quantity: "200", unit_price: 42.0, total: 8400.0 },
      { description: "Sterile Gauze Pads (4x4in)", partNo: "SGP-4X4", quantity: "1,000", unit_price: 3.5, total: 3500.0 },
      { description: "Digital Thermometers", partNo: "DT-PRO", quantity: "80", unit_price: 24.0, total: 1920.0 },
      { description: "Antiseptic Wipes (200ct)", partNo: "AW-200", quantity: "150", unit_price: 18.2, total: 2730.0 },
    ],
    supplierMatches: [
      { name: "Cardinal Health LLC", product: "Nitrile Exam Gloves", price: 11.2, leadTime: 4, score: 97, is_us: true, location: "OH" },
      { name: "McKesson Corp", product: "Surgical Masks N95", price: 38.5, leadTime: 6, score: 94, is_us: true, location: "TX" },
      { name: "Owens & Minor", product: "Sterile Gauze Pads", price: 3.1, leadTime: 3, score: 93, is_us: true, location: "VA" },
    ],
    ocrText:
      "MEDLINE INDUSTRIES\nPO: PO-2025-8821\nDate: November 2, 2025\n\nNitrile Gloves x500 $12.80 $6,400\nN95 Masks x200 $42.00 $8,400\nGauze Pads x1000 $3.50 $3,500\nThermometers x80 $24.00 $1,920\nAntiseptic Wipes x150 $18.20 $2,730\n\nTotal: $28,450.00",
  },
  {
    id: "inv-003",
    filename: "INV-44901_TechDist_Corp.pdf",
    date: "2025-11-15",
    amount: 41200.0,
    subtotal: 39800.0,
    tax: 1400.0,
    savings: 5890.0,
    taxSavings: 412.34,
    roi: 0.52,
    category: "Electronics",
    items: "IT Infrastructure Components",
    status: "Processed",
    vendor: "TechDist Corporation",
    invoiceNumber: "INV-44901",
    invoiceDate: "November 15, 2025",
    uploadedAt: Date.now() - 86400000 * 8,
    summary: "Data center expansion: servers, networking, and cables.",
    lineItems: [
      { description: "Rack-Mount Server (2U, 64GB RAM)", partNo: "RMS-2U-64", quantity: "4", unit_price: 4200.0, total: 16800.0 },
      { description: "48-Port Managed Switch", partNo: "MS-48P", quantity: "6", unit_price: 1850.0, total: 11100.0 },
      { description: "Cat6a Ethernet Cables (50ft)", partNo: "C6A-50", quantity: "200", unit_price: 18.5, total: 3700.0 },
      { description: "UPS Battery Backup (3000VA)", partNo: "UPS-3K", quantity: "4", unit_price: 1650.0, total: 6600.0 },
    ],
    supplierMatches: [
      { name: "Dell Technologies", product: "Rack-Mount Servers", price: 3950.0, leadTime: 8, score: 96, is_us: true, location: "TX" },
      { name: "Cisco Systems", product: "48-Port Managed Switch", price: 1720.0, leadTime: 5, score: 95, is_us: true, location: "CA" },
      { name: "Monoprice Inc", product: "Cat6a Ethernet Cables", price: 14.9, leadTime: 2, score: 91, is_us: true, location: "CA" },
    ],
    ocrText:
      "TECHDIST CORPORATION\nINV: INV-44901\nDate: November 15, 2025\n\n2U Servers x4 $4,200 $16,800\n48-Port Switch x6 $1,850 $11,100\nCat6a Cables x200 $18.50 $3,700\nUPS 3000VA x4 $1,650 $6,600\n\nTotal: $41,200.00",
  },
  {
    id: "inv-004",
    filename: "PO-REQ-7720_FoodServ.pdf",
    date: "2025-12-01",
    amount: 15780.0,
    subtotal: 14980.0,
    tax: 800.0,
    savings: 2340.0,
    taxSavings: 165.8,
    roi: 0.38,
    category: "Food & Beverage",
    items: "Restaurant Supply Restock",
    status: "Processed",
    vendor: "FoodServ Distributors",
    invoiceNumber: "PO-REQ-7720",
    invoiceDate: "December 1, 2025",
    uploadedAt: Date.now() - 86400000 * 12,
    summary: "Monthly food service equipment and disposables order.",
    lineItems: [
      { description: "Commercial Food Containers (32oz)", partNo: "CFC-32", quantity: "2,000", unit_price: 0.85, total: 1700.0 },
      { description: "Stainless Steel Prep Tables", partNo: "SSPT-48", quantity: "3", unit_price: 1250.0, total: 3750.0 },
      { description: "Heavy-Duty Aluminum Foil (1000ft)", partNo: "HAF-1K", quantity: "50", unit_price: 28.6, total: 1430.0 },
      { description: "Commercial Dish Soap (5gal)", partNo: "CDS-5G", quantity: "20", unit_price: 45.0, total: 900.0 },
    ],
    supplierMatches: [
      { name: "Sysco Corporation", product: "Food Containers", price: 0.72, leadTime: 3, score: 96, is_us: true, location: "TX" },
      { name: "US Foods Inc", product: "Prep Tables", price: 1100.0, leadTime: 7, score: 93, is_us: true, location: "IL" },
    ],
    ocrText:
      "FOODSERV DISTRIBUTORS\nPO: PO-REQ-7720\nDate: December 1, 2025\n\nFood Containers x2000 $0.85 $1,700\nPrep Tables x3 $1,250 $3,750\nAluminum Foil x50 $28.60 $1,430\nDish Soap x20 $45.00 $900\n\nTotal: $15,780.00",
  },
];

export const ANALYSIS_STAGES = [
  { id: "uploading", label: "UPLOADING_RAW_BYTES", color: "text-blue-400" },
  { id: "scanning", label: "OCR_SCANNING_VOXELS", color: "text-amber-400" },
  { id: "extracting", label: "EXTRACTING_SEMANTIC_ENTITIES", color: "text-emerald-400" },
  { id: "optimizing", label: "SUPPLIER_NETWORK_OPTIMIZATION", color: "text-accent" },
  { id: "complete", label: "DOCUMENT_DIGITIZED_SUCCESS", color: "text-emerald-400" },
] as const;

export type AnalysisStage = (typeof ANALYSIS_STAGES)[number]["id"];

const CATEGORY_MAP: Record<string, string> = {
  pdf: "Industrial",
  invoice: "Procurement",
  receipt: "Retail",
};

export function simulateAnalysis(file: File): Promise<Invoice> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "pdf";
  const category =
    CATEGORY_MAP[ext] ||
    ["Industrial", "Medical Supplies", "Electronics", "Office Supplies"][
      Math.floor(Math.random() * 4)
    ];

  const amount = Math.round((Math.random() * 50000 + 5000) * 100) / 100;
  const savingsRate = 0.08 + Math.random() * 0.1;
  const savings = Math.round(amount * savingsRate * 100) / 100;
  const taxSavings = Math.round(savings * 0.07 * 100) / 100;

  const invoice: Invoice = {
    id: `inv-${Date.now().toString(36)}`,
    filename: file.name,
    date: new Date().toISOString().split("T")[0],
    amount,
    subtotal: Math.round((amount * 0.92) * 100) / 100,
    tax: Math.round((amount * 0.08) * 100) / 100,
    savings,
    taxSavings,
    roi: Math.round((savings / amount) * 1000) / 1000,
    category,
    items: `Analyzed items from ${file.name}`,
    status: "Processed",
    vendor: file.name.replace(/\.[^.]+$/, "").replace(/[_-]/g, " "),
    invoiceNumber: `INV-${Math.floor(Math.random() * 99999)}`,
    invoiceDate: new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
    uploadedAt: Date.now(),
    summary: `Procurement analysis for ${category.toLowerCase()} category items.`,
    lineItems: [
      {
        description: "Primary line item",
        partNo: `P-${Math.floor(Math.random() * 9999)}`,
        quantity: String(Math.floor(Math.random() * 500 + 10)),
        unit_price: Math.round(Math.random() * 200 * 100) / 100,
        total: Math.round(amount * 0.4 * 100) / 100,
      },
      {
        description: "Secondary line item",
        partNo: `S-${Math.floor(Math.random() * 9999)}`,
        quantity: String(Math.floor(Math.random() * 200 + 5)),
        unit_price: Math.round(Math.random() * 100 * 100) / 100,
        total: Math.round(amount * 0.35 * 100) / 100,
      },
      {
        description: "Supplementary materials",
        partNo: `X-${Math.floor(Math.random() * 9999)}`,
        quantity: String(Math.floor(Math.random() * 100 + 1)),
        unit_price: Math.round(Math.random() * 50 * 100) / 100,
        total: Math.round(amount * 0.25 * 100) / 100,
      },
    ],
    supplierMatches: [
      { name: "National Supply Co.", product: "Matching products", price: Math.round(Math.random() * 100 * 100) / 100, leadTime: 3, score: 97, is_us: true, location: "GA" },
      { name: "Pacific Distributors", product: "Alternative sourcing", price: Math.round(Math.random() * 80 * 100) / 100, leadTime: 5, score: 94, is_us: true, location: "CA" },
      { name: "Midwest Industrial LLC", product: "Bulk pricing option", price: Math.round(Math.random() * 60 * 100) / 100, leadTime: 7, score: 91, is_us: true, location: "IL" },
    ],
    ocrText: `[Simulated OCR]\nFile: ${file.name}\nSize: ${(file.size / 1024).toFixed(1)} KB\nCategory: ${category}\nTotal: $${amount.toFixed(2)}`,
  };

  return new Promise((resolve) => setTimeout(() => resolve(invoice), 100));
}

export function getStoredInvoices(): Invoice[] {
  if (typeof window === "undefined") return DEMO_INVOICES;
  try {
    const stored = localStorage.getItem("shelfsync_invoices");
    if (stored) {
      const parsed = JSON.parse(stored) as Invoice[];
      return [...parsed, ...DEMO_INVOICES];
    }
  } catch {
    // ignore
  }
  return DEMO_INVOICES;
}

export function storeInvoice(invoice: Invoice) {
  if (typeof window === "undefined") return;
  try {
    const stored = localStorage.getItem("shelfsync_invoices");
    const existing: Invoice[] = stored ? JSON.parse(stored) : [];
    existing.unshift(invoice);
    localStorage.setItem("shelfsync_invoices", JSON.stringify(existing.slice(0, 50)));
  } catch {
    // ignore
  }
}
