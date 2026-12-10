// Product lines as organized in the 2027 catalog

// Plural names, used in breadcrumbs, SEO and listings
export const PRODUCT_LINE_LABELS: Record<string, string> = {
  VALVULAS_INJETORAS: 'Válvulas Injetoras',
  KITS_PARA_BICO_INJETOR: "Kit's para Reparos de Válvulas Injetoras",
  GUARNICOES: 'Guarnições da Flange do Módulo de Combustível',
  CONECTORES_E_TRAVAS: 'Adaptadores, Engates Rápidos e Travas',
};

// Singular names, used as the product name prefix (e.g. "Válvula Injetora MP001")
export const PRODUCT_LINE_SINGULAR_NAMES: Record<string, string> = {
  VALVULAS_INJETORAS: 'Válvula Injetora',
  KITS_PARA_BICO_INJETOR: 'Kit para Reparo',
  GUARNICOES: 'Guarnição da Flange',
  CONECTORES_E_TRAVAS: 'Adaptador / Engate / Trava',
};

// Product line filter options. Value format: "LINE" or "LINE|automaker tag"
export const PRODUCT_LINE_FILTER_OPTIONS: { value: string; label: string }[] = [
  { value: 'VALVULAS_INJETORAS|Magneti Marelli', label: 'Válvulas Injetoras - Marelli IWP' },
  { value: 'VALVULAS_INJETORAS|Magneti Marelli IPE', label: 'Válvulas Injetoras - Marelli IPE' },
  { value: 'VALVULAS_INJETORAS|Bosch', label: 'Válvulas Injetoras - Bosch' },
  { value: 'VALVULAS_INJETORAS|Delphi', label: 'Válvulas Injetoras - Delphi' },
  { value: 'VALVULAS_INJETORAS|Motocicletas', label: 'Válvulas Injetoras - Marelli Motos' },
  { value: 'VALVULAS_INJETORAS|Arla', label: 'Válvulas Injetoras - Sistema ARLA' },
  { value: 'KITS_PARA_BICO_INJETOR', label: PRODUCT_LINE_LABELS.KITS_PARA_BICO_INJETOR },
  { value: 'GUARNICOES', label: PRODUCT_LINE_LABELS.GUARNICOES },
  { value: 'CONECTORES_E_TRAVAS', label: PRODUCT_LINE_LABELS.CONECTORES_E_TRAVAS },
];

// Vehicle makers present in the catalog (value must match the name stored in product.json)
export const AUTOMAKER_FILTER_OPTIONS: string[] = [
  'Alfa Romeo', 'Asia Motors', 'Audi', 'BMW', 'Chery', 'Chevrolet', 'Chrysler', 'Citroën',
  'DAF', 'Daewoo', 'Ducati', 'Fiat', 'Ford', 'Harley-Davidson', 'Honda', 'Hyundai', 'Infiniti',
  'JAC Motors', 'Jeep', 'Kia', 'Lexus', 'MAN', 'Mercedes-Benz', 'Mitsubishi', 'Nissan',
  'Peugeot', 'Renault', 'Scania', 'Scion', 'Seat', 'Suzuki', 'Toyota', 'Volkswagen',
];

// Catalog year (e.g. "1996/...", ".../2006", "2000-2001") in a readable form
export function formatCatalogYears(years: string): string {
  const from = years.match(/^(\d{4})\/\.\.\.$/);
  if (from) return `${from[1]} em diante`;
  const until = years.match(/^\.\.\.\/(\d{4})$/);
  if (until) return `até ${until[1]}`;
  return years;
}
