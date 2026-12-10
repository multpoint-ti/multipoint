import PageContainer from '@/shared/page-container';
import { Menu } from '@/shared/menu';
import { Footer } from '@/shared/footer';
import AboutSection from '@/shared/about-section';
import ValuesSectionAbout from '@/shared/values-about';
import BrandsCarousel from '@/shared/brands-carousel';
import HomeAboutImage from '../../public/imgs/two-worker-making-gates-smithy.jpg';
import HomeAboutImage2 from '../../public/imgs/mechanic-servicing-car.jpg';
import HomeAboutImage3 from '../../public/imgs/radiador.webp';
import HomeAboutImage4 from '../../public/imgs/man-blue-suit-mechanic.jpg';
import institutional from '@/data/institutional.json';

export default function SobreNosPageComponent() {
  return (
    <div className='flex flex-col items-center w-full'>
      <Menu />
      <PageContainer>
        <AboutSection
          image={HomeAboutImage}
          imageAlt={institutional.about.title}
          tagName="Quem somos"
          title={<>Sobre a <span className="text-blue-ignition font-bold">MultPoint</span></>}
          description={institutional.about.paragraphs}
          hideExtras
        />
        <BrandsCarousel />
        <AboutSection
          image={HomeAboutImage2}
          imageAlt={institutional.quality.title}
          tagName="Qualidade"
          title={<span className="text-blue-ignition font-bold">{institutional.quality.title}</span>}
          description={institutional.quality.paragraphs}
          hideExtras
          variant="right"
        />
        <ValuesSectionAbout />
        <AboutSection
          image={HomeAboutImage3}
          imageAlt={institutional.development.title}
          tagName="Inovação"
          title={<span className="text-blue-ignition font-bold">{institutional.development.title}</span>}
          description={institutional.development.paragraphs}
          hideExtras
        />
        <AboutSection
          image={HomeAboutImage4}
          imageAlt={institutional.support.title}
          tagName="Atendimento"
          title={<span className="text-blue-ignition font-bold">{institutional.support.title}</span>}
          description={institutional.support.paragraphs}
          hideExtras
          variant="right"
        />
        <p className="text-xl md:text-2xl font-medium text-center text-blue-ignition max-w-3xl mx-auto py-8">
          {institutional.slogan}
        </p>
      </PageContainer>
      <Footer />
    </div>
  );
}
