import { Briefcase, Factory, ShoppingBag, Store, Truck } from "lucide-react";

// Who we help. Each segment lists the problems we typically see and the solutions that address them.
export const segments = [
  {
    id: "distributors-wholesalers",
    icon: Truck,
    name: "Distributors and wholesalers",
    image: "logistics",
    imageAlt: "Large warehouse with shelves of parcels",
    challenges: [
      "Dealer and retailer enquiries spread across phone, WhatsApp and email",
      "Quotes and price lists in spreadsheets, with follow-ups that slip",
      "Order status that only one person knows",
    ],
    weSetUp: [
      "One pipeline for every enquiry, with owners and reminders",
      "Quotation-to-invoice workflows connected to your billing software",
      "Simple order and collection dashboards for the owner",
    ],
    solutions: ["crm-operations", "ai-automation", "managed-it-business-email"],
  },
  {
    id: "small-manufacturers",
    icon: Factory,
    name: "Small manufacturers",
    image: "manufacturing",
    imageAlt: "Engineer working in a hardware lab",
    challenges: [
      "Sales, production and dispatch working from different lists",
      "Supplier and compliance documents scattered across inboxes",
      "Little time to keep the website and listings current",
    ],
    weSetUp: [
      "Order-status visibility shared by sales and production",
      "Organised document collection and renewal tracking with your advisers",
      "A maintained website and Google Business Profile for enquiries",
    ],
    solutions: ["crm-operations", "business-launch-compliance-coordination", "digital-growth"],
  },
  {
    id: "professional-services",
    icon: Briefcase,
    name: "Professional services firms",
    image: "meeting",
    imageAlt: "Team meeting around a conference table",
    challenges: [
      "Proposals and engagements tracked in email threads",
      "Staff joining and leaving without a clean access process",
      "Repeated questions answered by hand every day",
    ],
    weSetUp: [
      "Proposal tracking from first call to signed engagement",
      "Business email, shared drives and access lifecycle under control",
      "A knowledge assistant or follow-up summaries with human review",
    ],
    solutions: ["managed-it-business-email", "crm-operations", "ai-automation"],
  },
  {
    id: "retail-ecommerce",
    icon: ShoppingBag,
    name: "Retail and e-commerce sellers",
    image: "retail",
    imageAlt: "Modern clothing store interior",
    challenges: [
      "Listings, website and social profiles out of step with each other",
      "Customer questions arriving faster than the team can reply",
      "No clear view of which channels bring buyers",
    ],
    weSetUp: [
      "A maintained website and accurate local listings",
      "Lead routing and reply drafting with approval",
      "Monthly reporting on enquiries and sales by source",
    ],
    solutions: ["digital-growth", "ai-automation", "custom-software-integrations"],
  },
  {
    id: "growing-local-smes",
    icon: Store,
    name: "Growing local SMEs and new businesses",
    image: "workshop",
    imageAlt: "Team planning work with sticky notes on a whiteboard",
    challenges: [
      "Setting up email, website, records and deadlines all at once",
      "Too many vendors and logins for a small team to manage",
      "Not knowing which system to fix first",
    ],
    weSetUp: [
      "A checklist and deadline tracker for launch and ongoing compliance coordination",
      "Business email, domain and basic IT set up properly",
      "A prioritised roadmap so the next fix is always clear",
    ],
    solutions: ["business-launch-compliance-coordination", "managed-it-business-email", "digital-growth"],
  },
];
