import AboutSection from '@/shared/about-section';
import HomeAboutImage from '../../public/imgs/two-worker-making-gates-smithy.jpg';
import institutional from '@/data/institutional.json';

const HomeAbout = () => {
    return (
        <section className="max-w-7xl flex flex-col items-center gap-8 lg:gap-20 py-8">
            <h1 className="text-3xl md:text-5xl font-medium text-center max-w-4xl md:pb-12 leading-tight">
                <strong className=''>Tecnologia, precisão e confiança</strong> em sistemas de injeção automotiva
            </h1>
            <AboutSection
                image={HomeAboutImage}
                imageAlt="Quem Somos"
                tagName="Quem somos"
                title={<>Sobre a <span className="font-bold">MultPoint</span></>}
                description={institutional.about.paragraphs.slice(0, 2)}
            />
        </section>
    );
};

export default HomeAbout;
