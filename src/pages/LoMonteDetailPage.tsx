import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowLeft, Instagram } from 'lucide-react';
import { Footer } from '../components/Footer';
import loMonteHero from 'figma:asset/125269930790ccd2be40ad77b43904026f51e8f3.png';
import loMonteLogo from 'figma:asset/fd23f5d0724870d0a488ffce50a7411a73a69416.png';
import designCenterImg from 'figma:asset/ed1f0b721249b6434a381f33909542b14339bb39.png';
import creativityImg from 'figma:asset/d2c3d62f17f366d5c809dc43da65e254088300cc.png';
import bagsImg from 'figma:asset/0d9ad32d56e9e5f4b58faa80d21eea5e567fce01.png';
import shoesImg from 'figma:asset/a470bb18fa575e3305f946464d5859af3fb79df7.png';
import clothingImg from 'figma:asset/7e84584ddb0842e9ef3facae423dcf9f65777fd0.png';
import accessoriesImg from 'figma:asset/4ceff593ad1a537feada60941403ddeb7874c371.png';
import jewelryImg from 'figma:asset/65b33145a393c5bc6380ad6f00e6bbc2749756a7.png';

interface LoMonteDetailPageProps {
  onBack: () => void;
}

export function LoMonteDetailPage({ onBack }: LoMonteDetailPageProps) {
  const [showHeader, setShowHeader] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollY } = useScroll();
  const logoScale = useTransform(scrollY, [0, 200], [1, 0.4]);
  const logoY = useTransform(scrollY, [0, 200], [0, -300]);
  const logoOpacity = useTransform(scrollY, [0, 150, 200], [1, 0.5, 0]);

  // Production items data
  const productionItems = [
    {
      title: 'BAGS',
      items: ['Crossbody Bag', 'Hobo', 'Shoulder Bag', 'Top Handle', 'Phone Bag', 'Tote', 'Wallet & Card Holder '],
      image: bagsImg
    },
    {
      title: 'SHOES',
      items: ['Mule', 'Sandal', 'Clog', 'Flat', 'Boots'],
      image: shoesImg
    },
    {
      title: 'CLOTHING',
      items: ['Dresses', 'Jeans', 'Coats & Jackets', 'Outfit Sets', 'Shorts'],
      image: clothingImg
    },
    {
      title: 'ACCESSORIES',
      items: ['Sunglasses', 'Phone Case', 'Strap', 'Key Holder', 'Twill Scarf', 'Bucket Hat'],
      image: accessoriesImg
    },
    {
      title: 'FASHION JEWELRY',
      items: ['Necklace', 'Earrings', 'Bracelet'],
      image: jewelryImg
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setShowHeader(scrollPosition > 100);

      // Update active section
      const sections = ['brand', 'design-development', 'creativity', 'production'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 120;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div ref={containerRef} className="bg-white min-h-screen">
      {/* Fixed Return Button - Always visible */}
      {/* <motion.button
        onClick={onBack}
        className={`fixed top-4 left-4 md:left-8 z-50 flex items-center gap-2 px-3 md:px-4 py-2 transition-all duration-300 ${
          showHeader 
            ? 'bg-black text-white' 
            : 'bg-transparent text-white border border-white/50 hover:bg-white/10'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowLeft size={18} className="md:w-5 md:h-5" />
        <span className="text-xs md:text-sm tracking-wider">BACK</span>
      </motion.button> */}

      {/* Animated Header */}
      {/* <AnimatePresence>
        {showHeader && (
          <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-black/10 py-4"
          >
            <div className="container mx-auto flex items-center justify-center">
              <img src={loMonteLogo} alt="LO MONTE INTERNATIONAL" className="h-8" />
            </div>
          </motion.header>
        )}
      </AnimatePresence> */}

      {/* Hero Section with Brand Image */}
      <section className="relative w-full h-[27vh] overflow-hidden">
        <img
          src={loMonteHero}
          alt="LO MONTE INTERNATIONAL Brand"
          className="w-full h-full object-cover"
        />
      </section>

      {/* Navigation Menu */}
      <nav 
        className="sticky top-[70px] md:top-[58px] z-30 bg-white py-4 md:py-6 transition-all duration-300 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.08)]"
      >
        <div className="container mx-auto overflow-x-auto scrollbar-hide">
          <ul className="flex items-center justify-start md:justify-center gap-4 md:gap-6 lg:gap-16 px-4 md:px-0 min-w-max md:min-w-0">
            {[
              { id: 'brand', label: 'BRAND' },
              { id: 'design-development', label: 'DESIGN AND DEVELOPMENT CENTER' },
              { id: 'creativity', label: 'CREATIVITY' },
              { id: 'production', label: 'PRODUCTION' }
            ].map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`text-xs md:text-sm tracking-widest transition-all duration-300 relative whitespace-nowrap ${
                    activeSection === item.id ? 'opacity-100' : 'opacity-50 hover:opacity-100'
                  }`}
                  style={{ fontFamily: 'Barlow' }}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute -bottom-1 md:-bottom-2 left-0 right-0 h-px bg-black"
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Brand Story Section */}
      <section id="brand" className="py-12 md:py-20 lg:py-32 bg-[#f9f6f0]">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="flex items-center justify-center my-[0px] m-[0px] p-[0px]">
            <div className="max-w-5xl text-center">
              <p style={{ fontFamily: 'Barlow', fontWeight: 500, fontSize: '14px', lineHeight: '1.5', textAlign: 'center' }}>
                Lo Monte International is a design and development company specializing in the creation of high-quality fashion products, including handbags, footwear, apparel, and 
                accessories. With strong capabilities in design innovation, material research, and craftsmanship, the company transforms creative concepts into refined products 
                that embody both brand vision and technical excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Design and Development Center Section - Left Text, Right Image */}
      <section id="design-development" className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Left: Text container - text at bottom left, 50% width */}
          <div className="relative flex items-end justify-start p-6 md:p-12 lg:p-16 min-h-[300px] md:min-h-[400px] lg:min-h-[500px]">
            <div className="space-y-3 md:space-y-4 w-full md:w-1/2">
              <h2 style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '18px', letterSpacing: '0.1em', color: '#000000' }}>
                DESIGN AND DEVELOPMENT CENTER
              </h2>
              <p className="leading-relaxed" style={{ fontFamily: 'Barlow', fontWeight: 500, fontSize: '14px' }}>
                Design and Development Center serves as the creative base where ideas take form and innovation meets craftsmanship. 
                Our design and technical teams work together to create prototypes, test materials, and perfect every detail before production. 
                From sketch to sample, each piece is carefully developed through a process that balances aesthetic vision and technical precision. 
                The center supports seasonal collections as well as special projects, ensuring design integrity across everything we make.
              </p>
            </div>
          </div>

          {/* Right: Image fills entire container with no padding, 50% width */}
          <div className="aspect-square overflow-hidden">
            <img
              src={designCenterImg}
              alt="Design and Development Center"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Creativity Section - Left Image, Right Text */}
      <section id="creativity" className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Left: Image fills entire container with no padding, 50% width */}
          <div className="aspect-square overflow-hidden">
            <img
              src={creativityImg}
              alt="Creativity"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right: Text container - text at bottom left, 50% width */}
          <div className="relative flex items-end justify-start p-6 md:p-12 lg:p-16 min-h-[300px] md:min-h-[400px] lg:min-h-[500px]">
            <div className="space-y-3 md:space-y-4 w-full md:w-1/2">
              <h2 style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '18px', letterSpacing: '0.1em', color: '#000000' }}>
                CREATIVITY
              </h2>
              <p className="leading-relaxed" style={{ fontFamily: 'Barlow', fontWeight: 500, fontSize: '14px' }}>
                Lo Monte International's design team is a powerhouse of talents, with designers 
                who graduated from leading fashion institutions worldwide and possess extensive 
                industry experience. They have profound insights into the fashion industry and 
                a keen sense of trend forecasting. Our dedicated fabric research and development 
                team, along with advanced manufacturing techniques, further enhance our 
                end-to-end production capabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Production Section */}
      <section id="production" className="py-12 md:py-20 lg:py-32 bg-[#f9f6f0]">
        <div className="mx-auto px-2 md:px-4">
          <h2 className="text-center mb-10 md:mb-16 lg:mb-24 px-4" style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '18px', letterSpacing: '0.1em', color: '#000000' }}>PRODUCTION</h2>
          
          {/* Production Items Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-3 lg:gap-4">
            {productionItems.map((item, index) => (
              <div key={index} className="space-y-2 md:space-y-4">
                {/* Image with 4:5 aspect ratio */}
                <div className="aspect-[4/5] overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Text below image - left aligned */}
                <div className="text-left space-y-1 md:space-y-2 px-2 md:px-0">
                  <h3 style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '14px', letterSpacing: '0.05em' }}>{item.title}</h3>
                  <ul className="space-y-0.5 md:space-y-1" style={{ fontFamily: 'Barlow', fontWeight: 500, fontSize: '11px', opacity: 0.7 }}>
                    {item.items.map((listItem, idx) => (
                      <li key={idx}>{listItem}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer language="EN" />
    </div>
  );
}
