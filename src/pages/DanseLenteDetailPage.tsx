import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowLeft, ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import { Footer } from '../components/Footer';
import danseLenteHero from 'figma:asset/7a54d467fafaab17f99538fa8087d556ebf154b0.png';
import danseLenteLogo from 'figma:asset/0cd3e121a8aabf722309a5271a3808374c4313bd.png';
import danseLenteGif1 from 'figma:asset/87bce36bd648a3e86a98b34a6ce6e530ba61e7bc.png';
import danseLenteGif2 from 'figma:asset/7c093184a7e2af5630dc6ebfd98814cc2d08415f.png';
import danseLenteGif3 from 'figma:asset/f28253d23331eacd01aedd1a14974a617e0ddcd9.png';
import danseLenteStatic1 from 'figma:asset/ecfcb1c0af503a8a908149a04469208bd276914c.png';
import danseLenteStatic2 from 'figma:asset/a5dff8da32a6e0ddb58ef4b7d6132c4e22778a30.png';
import danseLenteStatic3 from 'figma:asset/8ca6194a4c04dac28292924cd022bcc44d9b4c74.png';
import popup1 from 'figma:asset/69a2c54676229bb75fdf52af199e838caae37ae5.png';
import popup2 from 'figma:asset/81825cf0b04545607d194c0d6a24fc2e6696543c.png';
import popup3 from 'figma:asset/26bc238cf376d36cc21e1cc324d3e83589632d81.png';
import popup4 from 'figma:asset/202168a25bf891fc95c4fa461f0bf5b3aacad819.png';
import popup5 from 'figma:asset/f13c973c1c30606aed3e32065f81445018cdb888.png';
import popup6 from 'figma:asset/19374dfa2648684e99ff148ad3d9ea39abc644be.png';
import specialProject1 from 'figma:asset/23f6241cacd82322fe5e7a3d44ed550b1b70aa1b.png';
import specialProject2 from 'figma:asset/75e5678c3f38a0429ad840f78e99b999ba33d7a3.png';
import specialProject3 from 'figma:asset/ee27b996c10fac8664b4ba6a07f9a5643fb900bc.png';
import specialProject4 from 'figma:asset/bf88a742edbc8414cb6a06b1d7d94492d4d5cae5.png';
import collab1 from 'figma:asset/6441296a7cb33d7bf03bdd797d81d22acb807445.png';
import collab2 from 'figma:asset/9f1255fbf6392d49a67bfc9201247394af86bf4a.png';
import collab3 from 'figma:asset/0bb60d9f638a6a268bf3f622dd94fe0b65772504.png';
import collab4 from 'figma:asset/7af6424d2959f06af0bbb6b89796203299c8290f.png';
import collab5 from 'figma:asset/9869900814da11c46d65bd002e2d2b52379d17da.png';

interface DanseLenteDetailPageProps {
  onBack: () => void;
}

export function DanseLenteDetailPage({ onBack }: DanseLenteDetailPageProps) {
  const [showHeader, setShowHeader] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [currentProjectSlide, setCurrentProjectSlide] = useState(0);
  const [hoveredGif, setHoveredGif] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollY } = useScroll();
  const logoScale = useTransform(scrollY, [0, 200], [1, 0.4]);
  const logoY = useTransform(scrollY, [0, 200], [0, -300]);
  const logoOpacity = useTransform(scrollY, [0, 150, 200], [1, 0.5, 0]);

  const gifGallery = [
    { 
      staticImage: danseLenteStatic1,
      gifImage: danseLenteGif1
    },
    { 
      staticImage: danseLenteStatic2,
      gifImage: danseLenteGif2
    },
    { 
      staticImage: danseLenteStatic3,
      gifImage: danseLenteGif3
    }
  ];

  // Special Projects data
  const specialProjects = [
    {
      title: 'Danse Lente x Noah Lyon Customization',
      image: specialProject1,
      description: "Danse Lente launched its first online customization service in November of 2018 through a collaboration with artist Noah Lyon. A series of hand-drawn personified plants, animals and foods have been created in Noah's famous style that is spontaneous, intimate and intuitively playful. Customers can choose from 4 designs which are available exclusively on the brand's official website."
    },
    {
      title: 'Danse Lente x Galeries Lafayette',
      image: specialProject2,
      description: 'Lente looks back to the 90s classic handbag silhouette, reimagined to create a contemporary staple for today. The Mini Baguette is the scaleddown sister of the original Danse Lente Baguette.Crafted from supple leather and rendered in two exclusive colorways for Galleries Lafayette. Choose from Camel body accentuated by a blue leather magnetic clasp or in dark Sienna contrasted with a light French beige leather magnetic clasp'
    },
    {
      title: 'Home Project with Maison Trouvaille',
      image: specialProject3,
      description: "The Danse Lente Home Project is a home wear collaboration with the Los Angeles-based interior designer Erick Garcia of Maison Trouvaille.Inspired by the warm and inviting atmosphere of Erick's spaces, we decided to create a line of unisex leisure wear that can be worn comfortably in the home, or out and about in the city."
    },
    {
      title: 'SS22 Bag Collaboration with Maisie Wilen',
      image: specialProject4,
      description: "We are collaborating with the designer Maisie Wilen to work on a collection of bags for her SS22 collection. Details are still yet to be confirmed, but it is likely that the bags will be showcased in her runway show and will be carried by Maisie Wilen, Danse Lente and other select retailers. Maisie Wilen is the first designer to be backed by Kanye West's incubator program for young talent in the design world. She has launched four collections so far and is being represented by Karla Otto."
    }  
  ];

  // Collaborations data
  const collaborations = [
    {
      title: 'SS21 IG Filter',
      image: collab1,
      description: 'For the release of our upcoming SS21 collection, we teamed up with AR artist Helena Dong to create an Instagram filter.',
      size: 'large'
    },
    {
      title: 'Misty Project',
      image: collab2,
      description: 'The aim of the Danse Lente Misty Project is to bring together creative women from all around the world to raise donations for the Global Fund for Women.',
      size: 'small'
    },
    {
      title: 'Mini Johnny Snake with DAISUKE',
      image: collab3,
      size: 'medium'
    },
    {
      title: 'Christmas Collaboration with Dead Hungry',
      image: collab4,
      size: 'small'
    },
    {
      title: 'Danse Lente with sojinails',
      image: collab5,
      size: 'medium'
    }
  ];

  const firstRowPopups = [
    { name: 'SS20 Press Day with Mørch & Rohde, Copenhagen, DK', image: popup1 },
    { name: 'At Forty Five Ten, Dallas', image: popup2 }
  ];

  const popups = [
    { name: 'At Corso Como, NYC', images: [popup3] },
    { name: 'In Los Angeles, CA', images: [popup4] },
    { name: 'In Covent Garden, London', images: [popup5] },
    { name: 'In Dover Street Market, London', images: [popup6] },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setShowHeader(scrollPosition > 100);

      // Update active section
      const sections = ['brand-story', 'pop-ups', 'special-projects', 'collaborations'];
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

  const nextProjectSlide = () => {
    setCurrentProjectSlide((prev) => (prev + 1) % specialProjects.length);
  };

  const prevProjectSlide = () => {
    setCurrentProjectSlide((prev) => (prev - 1 + specialProjects.length) % specialProjects.length);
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
              <img src={danseLenteLogo} alt="DANSE LENTE" className="h-8" />
            </div>
          </motion.header>
        )}
      </AnimatePresence> */}

      {/* Hero Section with Brand Image */}
      <section className="relative w-full h-[27vh] overflow-hidden">
        <img
          src={danseLenteHero}
          alt="DANSE LENTE Brand"
          className="w-full h-full object-cover"
        />
      </section>

      {/* Navigation Menu */}
      <nav 
        className="sticky top-[70px] md:top-[58px] z-30 bg-white py-4 md:py-6 transition-all duration-300 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.08)]"
      >
        <div className="container mx-auto overflow-x-auto scrollbar-hide">
          <ul className="flex items-center justify-start md:justify-center gap-4 md:gap-8 lg:gap-16 px-4 md:px-0 min-w-max md:min-w-0">
            {[
              { id: 'brand-story', label: 'BRAND STORY' },
              { id: 'pop-ups', label: 'POP-UPS' },
              { id: 'special-projects', label: 'SPECIAL PROJECTS' },
              { id: 'collaborations', label: 'COLLABORATIONS' }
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
      <section id="brand-story" className="py-12 md:py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid md:grid-cols-[2fr_1fr] gap-8 md:gap-16 lg:gap-24 max-w-6xl mx-auto">
            {/* Left: Story Text */}
            <div className="space-y-4 md:space-y-6">
              <p style={{ fontFamily: 'Barlow', fontWeight: 500, fontSize: '14px', lineHeight: '1.5' }}>
                 Danse Lente, which means Slow Dance in French, focuses on high 
                 quality leather goods inspired by contemporary aesthetics and modern 
                 architecture. 
              </p>
              <p style={{ fontFamily: 'Barlow', fontWeight: 500, fontSize: '14px', lineHeight: '1.5' }}>
                The philosophy of the brand focuses on timelessness in design. 
                Attention to construction and finished are very strong foundations for 
                the brand. From the beginning of sampling to final product, we work with 
                skilled craftsmen, tanneries and metal smith artisans both in Italy and 
                from further afield to create impeccably crafted products.
              </p>
            </div>

            {/* Right: Media Links */}
            <div className="space-y-6 md:space-y-8">
              <a 
                href="https://danselente.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-5 group"
                style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '14px' }}
              >
                <span className="tracking-wider">danselente.com</span>
                <svg 
                  width="40" 
                  height="16" 
                  viewBox="0 0 40 16" 
                  fill="none" 
                  className="transition-transform group-hover:translate-x-2"
                >
                  <path 
                    d="M32 1L39 8M39 8L32 15M39 8H1" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <div className="space-y-4">
                <p style={{ fontFamily: 'Barlow', fontWeight: 500, fontSize: '16px', color: '#000000' }}>FOLLOW US</p>
                <div className="flex gap-6">
                  <a href="#" className="hover:opacity-60 transition-opacity">
                    <Instagram size={24} color="#000000" />
                  </a>
                  <a href="#" className="hover:opacity-60 transition-opacity">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#000000">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GIF Gallery Section */}
      <section className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {gifGallery.map((item, index) => (
            <div 
              key={index}
              className="aspect-[4/5] overflow-hidden relative cursor-pointer"
              onMouseEnter={() => setHoveredGif(index)}
              onMouseLeave={() => setHoveredGif(null)}
            >
              <AnimatePresence mode="sync">
                {hoveredGif === index ? (
                  <motion.img
                    key="gif"
                    src={item.gifImage}
                    alt={`Fashion Animation ${index + 1}`}
                    className="w-full h-full object-cover absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                ) : (
                  <motion.img
                    key="static"
                    src={item.staticImage}
                    alt={`Fashion Image ${index + 1}`}
                    className="w-full h-full object-cover absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Pop-ups Section */}
      <section id="pop-ups" className="py-12 md:py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <h2 className="text-center mb-10 md:mb-16 lg:mb-24" style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '18px', letterSpacing: '1em', color: '#000000' }}>POP-UPS</h2>
          
          <div className="space-y-8 md:space-y-12">
            {/* First row - Two separate pop-ups with individual titles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {firstRowPopups.map((popup, idx) => (
                <div key={idx} className="space-y-3 md:space-y-4">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={popup.image}
                      alt={popup.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <p className="text-center text-xs md:text-sm tracking-wider opacity-60" style={{ fontFamily: 'Barlow' }}>{popup.name}</p>
                </div>
              ))}
            </div>

            {/* Remaining pop-ups */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {popups.map((popup, index) => (
                <div key={index} className="space-y-3 md:space-y-4">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback
                      src={popup.images[0]}
                      alt={popup.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <p className="text-center text-xs md:text-sm tracking-wider opacity-60" style={{ fontFamily: 'Barlow' }}>{popup.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Special Projects Section */}
      <section id="special-projects" className="py-12 md:py-20 lg:py-32 bg-[#f9f6f0]">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 mb-8 md:mb-12">
          <h2 className="text-center" style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '18px', letterSpacing: '0.1em', color: '#000000' }}>SPECIAL PROJECTS</h2>
        </div>

        <div className="relative">
          {/* Carousel Container */}
          <div className="overflow-hidden px-4 md:px-8 lg:px-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProjectSlide}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center max-w-6xl mx-auto"
              >
                {/* Left: Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={specialProjects[currentProjectSlide].image}
                    alt={specialProjects[currentProjectSlide].title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Right: Content */}
                <div className="space-y-4 md:space-y-6">
                  <h3 className="uppercase tracking-wider" style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '14px' }}>
                    {specialProjects[currentProjectSlide].title}
                  </h3>
                  <p className="leading-relaxed opacity-80" style={{ fontFamily: 'Barlow', fontWeight: 500, fontSize: '14px' }}>
                    {specialProjects[currentProjectSlide].description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevProjectSlide}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center transition-all duration-300 hover:opacity-60 z-10"
          >
            <svg width="32" height="14" viewBox="0 0 40 16" fill="none" className="md:w-10 md:h-4">
              <path d="M8 1L1 8M1 8L8 15M1 8H39" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            onClick={nextProjectSlide}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center transition-all duration-300 hover:opacity-60 z-10"
          >
            <svg width="32" height="14" viewBox="0 0 40 16" fill="none" className="md:w-10 md:h-4">
              <path d="M32 1L39 8M39 8L32 15M39 8H1" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Dot Navigation */}
          <div className="flex justify-center gap-2 mt-8 md:mt-12">
            {specialProjects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentProjectSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentProjectSlide === index ? 'bg-black w-8' : 'bg-black/30'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Collaborations Section */}
      <section id="collaborations" className="py-12 md:py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <h2 className="text-center mb-10 md:mb-16 lg:mb-24" style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '16px', letterSpacing: '0.1em', color: '#000000' }}>COLLABORATIONS</h2>
          
          {/* Irregular Grid Layout */}
          <div className="space-y-10 md:space-y-16 lg:space-y-24">
            {/* Row 1: Large left + Small right */}
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6 md:gap-8 lg:gap-12 items-start">
              <div className="space-y-4 md:space-y-6">
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={collaborations[0].image}
                    alt={collaborations[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="tracking-wider text-xs md:text-sm" style={{ fontFamily: 'Barlow', fontWeight: 700 }}>{collaborations[0].title}</h3>
                {collaborations[0].description && (
                  <p className="leading-relaxed opacity-70 text-xs md:text-sm" style={{ fontFamily: 'Barlow', fontWeight: 500 }}>{collaborations[0].description}</p>
                )}
              </div>
              
              <div className="space-y-4 md:space-y-6 md:mt-20">
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={collaborations[1].image}
                    alt={collaborations[1].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="tracking-wider text-xs md:text-sm" style={{ fontFamily: 'Barlow', fontWeight: 700 }}>{collaborations[1].title}</h3>
                {collaborations[1].description && (
                  <p className="leading-relaxed opacity-70 text-xs md:text-sm" style={{ fontFamily: 'Barlow', fontWeight: 500 }}>{collaborations[1].description}</p>
                )}
              </div>
            </div>

            {/* Row 2: Small left + Medium right */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-6 md:gap-8 lg:gap-12 items-start">
              <div className="space-y-4 md:space-y-6 md:mt-16">
                <div className="aspect-[3/4] overflow-hidden">
                  <ImageWithFallback
                    src={collaborations[2].image}
                    alt={collaborations[2].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="tracking-wider text-xs md:text-sm" style={{ fontFamily: 'Barlow', fontWeight: 700 }}>{collaborations[2].title}</h3>
                {collaborations[2].description && (
                  <p className="leading-relaxed opacity-70 text-xs md:text-sm" style={{ fontFamily: 'Barlow', fontWeight: 500 }}>{collaborations[2].description}</p>
                )}
              </div>
              
              <div className="space-y-4 md:space-y-6">
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={collaborations[3].image}
                    alt={collaborations[3].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="tracking-wider text-xs md:text-sm" style={{ fontFamily: 'Barlow', fontWeight: 700 }}>{collaborations[3].title}</h3>
                {collaborations[3].description && (
                  <p className="leading-relaxed opacity-70 text-xs md:text-sm" style={{ fontFamily: 'Barlow', fontWeight: 500 }}>{collaborations[3].description}</p>
                )}
              </div>
            </div>

            {/* Row 3: Full width */}
            <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-6 md:gap-8 lg:gap-12 items-start">
              <div className="space-y-4 md:space-y-6">
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={collaborations[4].image}
                    alt={collaborations[4].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="tracking-wider text-xs md:text-sm" style={{ fontFamily: 'Barlow', fontWeight: 700 }}>{collaborations[4].title}</h3>
                {collaborations[4].description && (
                  <p className="leading-relaxed opacity-70 text-xs md:text-sm" style={{ fontFamily: 'Barlow', fontWeight: 500 }}>{collaborations[4].description}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer language="EN" />
    </div>
  );
}
