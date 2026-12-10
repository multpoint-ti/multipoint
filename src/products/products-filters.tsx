"use client";

import {
  AUTOMAKER_FILTER_OPTIONS,
  PRODUCT_LINE_FILTER_OPTIONS,
} from '@/shared/product-lines';

interface ProductsFiltersProps {
  onSearchChange: (search: string) => void;
  onProductLineChange: (line: string) => void;
  onAutomakerChange: (automaker: string) => void;
  onModelChange: (model: string) => void;
  onYearChange: (year: string) => void;
  searchValue?: string;
  productLineValue?: string;
  automakerValue?: string;
  yearValue?: string;
}

export function ProductsFilters({
  onSearchChange,
  onProductLineChange,
  onAutomakerChange,
  onModelChange,
  onYearChange,
  searchValue = '',
  productLineValue = '',
  automakerValue = '',
  yearValue = ''
}: ProductsFiltersProps) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-8">
        {/* Pesquisa Avançada */}
        <div className="flex flex-col gap-2">
          <div>
            <h3 className="text-lg font-medium ">Pesquisa Avançada</h3>
            <p className="text-xs text-gray-400">
              Busque o produto com o Código MultPoint ou com o Código Original da peça
            </p>
          </div>
          <input
            type="text"
            placeholder="Digite o código"
            className="w-full px-2 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-transparent"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Filtros */}
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-medium ">Filtros</h3>
          <div className="flex flex-col gap-4">

            {/* Linhas de Produto */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium ">Linhas de Produto</label>
              <select
                className="w-full py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-transparent bg-white"
                onChange={(e) => onProductLineChange(e.target.value)}
                value={productLineValue}
              >
                <option value="">Todas</option>
                {PRODUCT_LINE_FILTER_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>

            {/* Montadoras */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium ">Montadoras</label>
              <select
                className="w-full py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-transparent bg-white"
                onChange={(e) => onAutomakerChange(e.target.value)}
                value={automakerValue}
              >
                <option value="">Todas</option>
                {AUTOMAKER_FILTER_OPTIONS.map(automaker => (
                  <option key={automaker} value={automaker}>{automaker}</option>
                ))}
              </select>
            </div>

            {/* Modelos */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium ">Modelos</label>
              <select
                className="w-full py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-transparent bg-white"
                onChange={(e) => onModelChange(e.target.value)}
              >
                <option value="">Todos</option>
              </select>
            </div>

            {/* Ano */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium ">Ano</label>
              <select
                className="w-full py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-transparent bg-white"
                onChange={(e) => onYearChange(e.target.value)}
                value={yearValue}
              >
                <option value="">Todos</option>
                {Array.from({ length: new Date().getFullYear() - 1985 + 1 }, (_, i) => new Date().getFullYear() - i).map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div >
  );
}
