import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowLeft, ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import { Footer } from '../components/Footer';
import jwpeiHero from 'figma:asset/b9862912a13eee8ccd2de5bff9cece75ce08c2b0.png';
import jwpeiGif1 from 'figma:asset/9de5e729134dbda4fd7981ff2773169f92fbf3d8.png';
import jwpeiGif2 from 'figma:asset/37bd8523e63443ba47e45c6dccc93babcd3a1d73.png';
import jwpeiGif3 from 'figma:asset/44edc70468fa289e3e8b4ff5d8c9eb39a2246248.png';
import jwpeiStatic1 from 'figma:asset/356ff2b559a0a0c6f1a99e9f9aabbb48822d434f.png';
import jwpeiStatic2 from 'figma:asset/ad2c20ade3e760b109d361418dbee6f2f5bd6282.png';
import jwpeiStatic3 from 'figma:asset/13f1a94bda2576dbea38638f5aa611d698aada7d.png';
import sohoStore1 from 'figma:asset/a1961446e5afc2b2dea5c1267ebafc77fb6baf1c.png';
import sohoStore2 from 'figma:asset/6c2aa1b4d512ad97210117808e9655511e2d9424.png';
import galeriesLafayetteStore from 'figma:asset/3f1ee563c9d9bacd389e04b138b1de309111c4e4.png';
import harveyNicholsStore from 'figma:asset/7d02ee8f2ca9e13529d1ae7f3dc70784d77803ee.png';
import deBijenkorfStore from 'figma:asset/1c59d1132bcdd90b06224da8e4ff4bf91623971f.png';
import laRinascenteStore from 'figma:asset/4e8f0a6b97659ba2ddf7c0bd976308c2d7daa08f.png';
import levelShoesStore from 'figma:asset/c6066b4d25cb52c1a5a5f01a07914771147c5791.png';
import tryanoStore from 'figma:asset/3f7ad4c276a66fa9755263d7aef6c4631a2fd052.png';
import jwpeiLogo from 'figma:asset/35e0df62aa479dca9c4fcb76de796714860b622a.png';

interface JWPeiDetailPageProps {
  onBack: () => void;
}

export function JWPeiDetailPage({ onBack }: JWPeiDetailPageProps) {
  const [showHeader, setShowHeader] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [currentSlide, setCurrentSlide] = useState(1);
  const [hoveredGif, setHoveredGif] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollY } = useScroll();
  const logoScale = useTransform(scrollY, [0, 200], [1, 0.4]);
  const logoY = useTransform(scrollY, [0, 200], [0, -300]);
  const logoOpacity = useTransform(scrollY, [0, 150, 200], [1, 0.5, 0]);

  // Celebrity carousel data
  const celebrities = [
    { name: 'Emma Watson', image: 'https://images.unsplash.com/photo-1671454264961-98e81937dc94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjExMzYwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Zendaya', image: 'https://images.unsplash.com/photo-1654945959377-09e02acd5ff7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZWxlYnJpdHklMjBmYXNoaW9uJTIwc3R5bGV8ZW58MXx8fHwxNzYxMjAzNjg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Olivia Rodrigo', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBmYXNoaW9uJTIwYnJhbmR8ZW58MXx8fHwxNzYxMDQ5MTk2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Selena Gomez', image: 'https://images.unsplash.com/photo-1558769132-cb1aea3c3763?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxmYXNoaW9uJTIwcnVud2F5JTIwbW9kZWx8ZW58MXx8fHwxNzYxMDk4NzY4fDA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Gigi Hadid', image: 'https://images.unsplash.com/photo-1614172745174-d76736beb78b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcnVud2F5JTIwbW9kZWx8ZW58MXx8fHwxNzYxMDk4NzY4fDA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Hailey Bieber', image: 'https://images.unsplash.com/photo-1759563871373-2a7f13ae4b30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwYnJhbmR8ZW58MXx8fHwxNzYxMDQ5MTk2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Taylor Swift', image: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxmYXNoaW9uJTIwY3Jvd2QlMjBldmVudHxlbnwxfHx8fDE3NjExMDQzNTl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
    { name: 'Kendall Jenner', image: 'https://images.unsplash.com/photo-1717944097660-352ec0dc5c1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY3Jvd2QlMjBldmVudHxlbnwxfHx8fDE3NjExMDQzNTl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  ];

  const gifGallery = [
    { 
      staticImage: jwpeiStatic1,
      gifImage: jwpeiGif1
    },
    { 
      staticImage: jwpeiStatic2,
      gifImage: jwpeiGif2
    },
    { 
      staticImage: jwpeiStatic3,
      gifImage: jwpeiGif3
    }
  ];

  const stores = [
    { name: 'New York Soho Store', images: [
      sohoStore1,
      sohoStore2
    ]},
    { name: 'Galeries Lafayette Champs-Elysees', images: [galeriesLafayetteStore] },
    { name: 'Harvey Nichols Doha', images: [harveyNicholsStore] },
    { name: 'De Bijenkorf', images: [deBijenkorfStore] },
    { name: 'LaRinascente', images: [laRinascenteStore] },
    { name: 'Level Shoes', images: [levelShoesStore] },
    { name: 'Tryano - Chalhowub Group', images: [tryanoStore] },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setShowHeader(scrollPosition > 100);

      // Update active section
      const sections = ['brand-story', 'celebrities', 'retail-store'];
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

  const [slidesPerView, setSlidesPerView] = useState(5);

  useEffect(() => {
    const updateSlidesPerView = () => {
      if (window.innerWidth < 640) {
        setSlidesPerView(2);
      } else if (window.innerWidth < 1024) {
        setSlidesPerView(3);
      } else {
        setSlidesPerView(5);
      }
    };

    updateSlidesPerView();
    window.addEventListener('resize', updateSlidesPerView);
    return () => window.removeEventListener('resize', updateSlidesPerView);
  }, []);

  // Create extended array for infinite loop - repeat celebrities array multiple times
  const extendedCelebrities = [...celebrities, ...celebrities, ...celebrities];
  const totalSlides = Math.ceil(celebrities.length / slidesPerView);

  const nextSlide = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => prev + 1);
  };

  const prevSlide = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => prev - 1);
  };

  const handleTransitionEnd = () => {
    // When we reach the end of the second set, jump to the start of the second set
    if (currentSlide >= totalSlides * 2) {
      setIsTransitioning(false);
      setCurrentSlide(totalSlides);
    } 
    // When we reach the start of the first set, jump to the start of the second set
    else if (currentSlide <= 0) {
      setIsTransitioning(false);
      setCurrentSlide(totalSlides);
    }
  };

  const goToSlide = (index: number) => {
    setIsTransitioning(true);
    setCurrentSlide(totalSlides + index);
  };

  const getCurrentDot = () => {
    return ((currentSlide - totalSlides) % totalSlides + totalSlides) % totalSlides;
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
            className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-black/10 py-3"
          >
            <div className="container mx-auto flex items-center justify-center">
              <img src={jwpeiLogo} alt="JW PEI" className="h-8" />
            </div>
          </motion.header>
        )}
      </AnimatePresence> */}

      {/* Hero Section with Brand Image */}
      <section className="relative w-full h-[27vh] overflow-hidden">
        <img
          src={jwpeiHero}
          alt="JW PEI Brand"
          className="w-full h-full object-cover"
        />
      </section>

      {/* Navigation Menu */}
      <nav 
        className="sticky top-[70px] md:top-[58px] z-30 bg-white py-4 md:py-6 transition-all duration-300 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.08)]"
      >
        <div className="container mx-auto overflow-x-auto scrollbar-hide">
          <ul className="flex items-center justify-start md:justify-center gap-6 md:gap-12 lg:gap-20 px-4 md:px-0 min-w-max md:min-w-0">
            {[
              { id: 'brand-story', label: 'BRAND STORY' },
              { id: 'retail-store', label: 'RETAIL STORE' },
              { id: 'celebrities', label: 'CELEBRITIES' }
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
                Established in 2018, JW PEI is a Los Angeles–based fashion label dedicated to creating cutting-edge designs for modern woman.  
                Inspired by the belief that fashion should be effortless, inclusive, and empowering, JW PEI brings a refined, modern sensibility to contemporary style. 
              </p>
              <p style={{ fontFamily: 'Barlow', fontWeight: 500, fontSize: '14px', lineHeight: '1.5' }}>
                JW PEI stands out for the distinctive design philosophy and unwavering commitment to vegan materials, striving to minimize environmental impact while fostering a genuine sense of environmental responsibility.
              </p>
            </div>

            {/* Right: Media Links */}
            <div className="space-y-6 md:space-y-8 md:mx-[50px] md:my-[0px]">
              <a 
                href="https://jwpei.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-5 group"
                style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '14px' }}
              >
                <span className="tracking-wider">jwpei.com</span>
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

      {/* Retail Store Section */}
      <section id="retail-store" className="py-12 md:py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <h2 className="text-center mb-10 md:mb-16 lg:mb-24" style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '18px', letterSpacing: '0.1em', color: '#000000' }}>RETAIL STORE</h2>
          
          <div className="space-y-8 md:space-y-12">
            {/* First row - New York Soho with 2 images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {stores[0].images.map((image, idx) => (
                <div key={idx} className="space-y-3 md:space-y-4">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={image}
                      alt={`${stores[0].name} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-center text-xs md:text-sm tracking-wider opacity-60" style={{ fontFamily: 'Barlow' }}>{stores[0].name}</p>
                </div>
              ))}
            </div>

            {/* Remaining stores */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {stores.slice(1).map((store, index) => (
                <div key={index} className="space-y-3 md:space-y-4">
                  <div className="aspect-[4/5] overflow-hidden">
                    <ImageWithFallback
                      src={store.images[0]}
                      alt={store.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-center text-xs md:text-sm tracking-wider opacity-60" style={{ fontFamily: 'Barlow' }}>{store.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Celebrities Carousel Section */}
      <section id="celebrities" className="py-12 md:py-20 lg:py-32 bg-[#f8f9f0]">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 mb-8 md:mb-12">
          <h2 className="text-center" style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '18px', letterSpacing: '0.1em', color: '#000000' }}>CELEBRITIES</h2>
        </div>

        <div className="relative px-12 md:px-20">
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-4 md:gap-6"
              animate={{ 
                x: `calc(-${currentSlide * 100}% - ${currentSlide * (slidesPerView < 3 ? 16 : 24)}px)` 
              }}
              transition={isTransitioning ? { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } : { duration: 0 }}
              onAnimationComplete={handleTransitionEnd}
            >
              {extendedCelebrities.map((celebrity, index) => (
                <div
                  key={index}
                  className="flex-shrink-0"
                  style={{ 
                    width: slidesPerView === 2 
                      ? `calc((100% - 1rem) / 2)` 
                      : slidesPerView === 3
                      ? `calc((100% - 2rem) / 3)`
                      : `calc((100% - 4rem) / 5)` 
                  }}
                >
                  <div className="space-y-3 md:space-y-4">
                    <div className="aspect-[4/5] overflow-hidden">
                      <ImageWithFallback
                        src={celebrity.image}
                        alt={celebrity.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-center text-xs md:text-sm tracking-wider" style={{ fontFamily: 'Barlow' }}>{celebrity.name}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-2 md:left-6 top-[40%] -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center transition-all duration-300 hover:opacity-60"
            aria-label="Previous slide"
          >
            <svg width="32" height="14" viewBox="0 0 40 16" fill="none" className="md:w-10 md:h-4">
              <path d="M8 1L1 8M1 8L8 15M1 8H39" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 md:right-6 top-[40%] -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center transition-all duration-300 hover:opacity-60"
            aria-label="Next slide"
          >
            <svg width="32" height="14" viewBox="0 0 40 16" fill="none" className="md:w-10 md:h-4">
              <path d="M32 1L39 8M39 8L32 15M39 8H1" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Dot Navigation */}
          <div className="flex justify-center gap-2 mt-8 md:mt-12">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  getCurrentDot() === index ? 'bg-black w-8' : 'bg-black/30'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer language="EN" />
    </div>
  );
}
