import SkeletonImage from '@/shared/skeleton-image';
import Banner from '../../public/imgs/products/header.svg'
import BannerMobile from '../../public/imgs/products/header-mobile.svg'

export function ProductsBanner() {
  return (
    <div className="w-full">
      <SkeletonImage
        src={Banner}
        alt="Banner Produtos"
        className="w-full h-auto hidden md:block"
      />
      <SkeletonImage
        src={BannerMobile}
        alt="Banner Produtos"
        className="w-full h-auto block md:hidden"
      />
    </div>
  );
}
