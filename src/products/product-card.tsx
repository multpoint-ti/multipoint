"use client";

import SkeletonImage from '@/shared/skeleton-image';
import Link from 'next/link';
import { Product } from '@/shared/types/product-types';
import { PRODUCT_LINE_SINGULAR_NAMES } from '@/shared/product-lines';

const PLACEHOLDER_IMAGE = '/imgs/placeholder.png';

interface ProductCardProps {
  product: Product;
}

export function getProductLineName(productLine: string, code: string): string {
  const name = PRODUCT_LINE_SINGULAR_NAMES[productLine] || productLine;
  return `${name} ${code}`;
}

export function ProductCard({ product }: ProductCardProps) {
  const productName = getProductLineName(product.productLine, product.multpointCode);
  // Ids starting with "L_" are product line tags (Bosch, Delphi...), not vehicle makers
  const automakers = product.automakers
    .filter(a => !a.id.startsWith('L_'))
    .map(a => a.name)
    .join(', ');

  return (
    <Link href={`/produtos/${product.id}`} className="h-full">
      <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden flex flex-col py-4 hover:cursor-pointer hover:border-gray-400 transition-all duration-300 h-full">
        {/* Imagem do Produto */}
        <div className="relative w-full h-54 flex items-center justify-center">
          <SkeletonImage
            src={product.images?.[0]?.path || PLACEHOLDER_IMAGE}
            alt={productName}
            width={200}
            height={200}
            className="object-contain w-full h-full p-4"
          />
          {product.isNew && (
            <span className="absolute top-2 left-4 bg-red-amber-torque text-white text-xs font-semibold uppercase px-3 py-1 rounded-full">
              Novo
            </span>
          )}
        </div>

        {/* Conteúdo do Card */}
        <div className="p-4 flex flex-col gap-3">
          {/* Nome do Produto */}
          <h3 className="text-lg font-normal uppercase line-clamp-2 text-center flex-grow">
            {productName}
          </h3>

          {/* Divisor */}
          <div className="border-t border-gray-200"></div>

          {/* Código MultPoint e Montadoras */}
          <div className="flex flex-col gap-1 text-sm">
            <div className="flex items-start gap-1">
              <span className="whitespace-nowrap">Código MultPoint:</span>
              <span className="">{product.multpointCode}</span>
            </div>
            {automakers && (
              <div className="flex items-start gap-1">
                <span className="whitespace-nowrap">Montadoras:</span>
                <span className="line-clamp-2">{automakers}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
