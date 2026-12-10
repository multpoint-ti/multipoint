export type Product = {
  id: number;
  multpointCode: string;
  shortCode: string;
  automakerCode: string[];
  automakers: {
    id: string;
    name: string;
  }[];
  productLine: string;
  years: string[];
  vehiculesApplication: string[];
  images: {
    id: string;
    path: string;
  }[];
  details: string;
  createdAt: string;
  updatedAt: string;
  categories: string[];
  applications?: ProductApplicationGroup[];
  applicationNote?: string;
  description?: string;
  catalogPage?: number | null;
  isNew?: boolean;
}

export type ProductApplicationGroup = {
  automaker: string;
  items: {
    model: string;
    years: string;
  }[];
};
