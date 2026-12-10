"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ProductApplicationGroup } from '@/shared/types/product-types';
import { formatCatalogYears } from '@/shared/product-lines';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function AccordionItem({ title, children, defaultOpen = false }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-gray-50 transition-colors text-left"
      >
        <span className="font-semibold uppercase">{title}</span>
        <ChevronDown
          className={`w-5 h-5 text-gray-500 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="py-2 px-4 bg-gray-50">
          {children}
        </div>
      )}
    </div>
  );
}

interface ProductAccordionProps {
  automakerCode: string[];
  multpointCode: string;
  shortCode: string;
  details: string;
  vehiculesApplication: string[];
  applications?: ProductApplicationGroup[];
  applicationNote?: string;
  description?: string;
}

export function ProductAccordion({
  automakerCode,
  multpointCode,
  shortCode,
  details,
  vehiculesApplication,
  applications = [],
  applicationNote,
  description,
}: ProductAccordionProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* Códigos */}
      <AccordionItem title="Códigos" defaultOpen={true}>
        <div className="flex flex-col gap-2 text-sm">
          <div>
            <span className="">Código MultPoint: </span>
            <span className="">{multpointCode}</span>
          </div>
          {shortCode && (
            <div>
              <span className="">Código Curto: </span>
              <span className="">{shortCode}</span>
            </div>
          )}
          {automakerCode.length > 0 && (
            <div>
              <span className="">Códigos de Referência:</span>
              <ul className="mt-1 space-y-1">
                {automakerCode.map((code, index) => (
                  <li key={index}>{code}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </AccordionItem>

      {/* Detalhes */}
      <AccordionItem title="Detalhes">
        <p className="text-sm  whitespace-pre-line">{details}</p>
      </AccordionItem>

      {/* Descrição (adaptadores, engates e travas) */}
      {description && (
        <AccordionItem title="Descrição">
          <p className="text-sm whitespace-pre-line">{description}</p>
        </AccordionItem>
      )}

      {/* Aplicação por Veículo */}
      <AccordionItem title="Aplicação por Veículo">
        {applications.length > 0 ? (
          <div className="flex flex-col gap-3">
            {applications.map((group, groupIndex) => (
              <div key={groupIndex}>
                {group.automaker && (
                  <p className="text-sm font-semibold uppercase mb-1">{group.automaker}</p>
                )}
                <ul className="space-y-1">
                  {group.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-sm flex items-start">
                      <span className="mr-2">-</span>
                      <span>
                        {item.model}
                        {item.years && (
                          <span className="text-gray-500"> ({formatCatalogYears(item.years)})</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : vehiculesApplication.length > 0 ? (
          <ul className="space-y-1">
            {vehiculesApplication.map((vehicle, index) => (
              <li key={index} className="text-sm flex items-start">
                <span className="mr-2">-</span>
                {vehicle}
              </li>
            ))}
          </ul>
        ) : applicationNote ? (
          <p className="text-sm whitespace-pre-line">{applicationNote}</p>
        ) : (
          <p className="text-sm text-gray-500">Nenhuma aplicação específica cadastrada.</p>
        )}
      </AccordionItem>
    </div>
  );
}
