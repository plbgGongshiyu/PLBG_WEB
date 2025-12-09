import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Footer } from '../components/Footer';
import careersHeroImg from 'figma:asset/c118ef70ce087f514a5972868c444c894573df13.png';
import thriveImg from 'figma:asset/ada0a97b6d69772519cb064b3400f319ce112794.png';
import communicationImg from 'figma:asset/90e5f80558085ce9176b9558b1804aa60ff045b9.png';
import inclusionImg from 'figma:asset/31b83d541f46d42c236295d5decd0a720b18013a.png';
import flexibilityImg from 'figma:asset/f662356dca547c88645f716d935ad3d2539bfcff.png';
import creativityImg from 'figma:asset/220226788c7263a0cab67634ec600885a0479b3c.png';

interface ValueSlide {
  title: string;
  description: string;
  image: string;
}

function ValuesCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: ValueSlide[] = [
    {
      title: 'Thrive',
      description: 'At PL Group we treasure our colleagues and we grow together. We offer the resources and opportunities that allow every employee to be inspired, motivated, and thrived to their fullest potential. As a group, everyone\'s contribution is assured to be rewarded.',
      image: thriveImg
    },
    {
      title: 'Communication',
      description: 'With a flat hierarchical structure, PL Group encourages open communication within the organization. We value various initiatives, collaborative work and commitment to empowering every individual at every level to play a part in our collective success. Your voice matters.',
      image: communicationImg
    },
    {
      title: 'Inclusion',
      description: 'We promote a culture where everyone is free to express ideas and truly be themselves. Our teams consist of talents from different identities, cultures and experiences. We keep growing the diverse communities to continuously fuel the energy of PL Group.',
      image: inclusionImg
    },
    {
      title: 'Flexibility',
      description: 'PL Group has a flexible framework to elevate your work performance, along with dynamic working schedules and office spaces around the world. We foster a community that centralizes the key to maintaining a healthy life-work balance, in order to attain personal and professional fulfillment.',
      image: flexibilityImg
    },
    {
      title: 'Creativity',
      description: 'At PL Group we nurture creative thinking and ensure you bring new ideas to remain one step ahead. Our innovative vision will lead and empower all our employees to exceed expectations.',
      image: creativityImg
    }
  ];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative w-full h-screen md:h-screen">
      {/* Carousel Container */}
      <div className="relative w-full h-full overflow-hidden">
        <div 
          className="flex h-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="min-w-full h-full flex flex-col md:flex-row">
              {/* Left: Text Section */}
              <div className="w-full md:w-1/2 h-1/2 md:h-full bg-[#F5F3F0] flex items-center justify-center px-6 py-8 md:px-12 lg:px-16">
                <div className="max-w-xl text-center">
                  <p className="text-[10px] md:text-xs tracking-[0.2em] opacity-60 mb-4 md:mb-6" style={{ fontFamily: 'Barlow' }}>OUR VALUES</p>
                  <h2 className="mb-4 md:mb-8 leading-tight uppercase" style={{ fontFamily: 'Barlow', fontWeight: 700, fontSize: '16px' }}>{slide.title}</h2>
                  <p className="text-xs md:text-sm leading-relaxed opacity-80" style={{ fontFamily: 'Barlow' }}>
                    {slide.description}
                  </p>
                </div>
              </div>

              {/* Right: Image Section */}
              <div className="w-full md:w-1/2 h-1/2 md:h-full">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Left Arrow */}
      <button
        onClick={handlePrev}
        className="absolute left-2 md:left-8 top-1/4 md:top-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 flex items-center justify-center transition-all duration-300 hover:opacity-60 z-10"
        aria-label="Previous slide"
      >
        <svg width="24" height="12" viewBox="0 0 40 16" fill="none" className="md:w-10 md:h-4">
          <path d="M8 1L1 8M1 8L8 15M1 8H39" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Right Arrow */}
      <button
        onClick={handleNext}
        className="absolute right-2 md:right-8 top-1/4 md:top-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 flex items-center justify-center transition-all duration-300 hover:opacity-60 z-10"
        aria-label="Next slide"
      >
        <svg width="24" height="12" viewBox="0 0 40 16" fill="none" className="md:w-10 md:h-4">
          <path d="M32 1L39 8M39 8L32 15M39 8H1" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentSlide === index 
                ? 'bg-black w-6 md:w-8' 
                : 'bg-black/40 hover:bg-black/60 w-2'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export function CareersPage({ language }: { language: 'EN' | 'CN' }) {
  const [activeTab, setActiveTab] = useState<'people' | 'opportunities'>('people');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['people', 'opportunities'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveTab(section as 'people' | 'opportunities');
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabClick = (tab: 'people' | 'opportunities') => {
    setActiveTab(tab);
    const element = document.getElementById(tab);
    if (element) {
      const headerOffset = 150;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const jobOpenings = [
    { position: 'Sales Associate', brand: 'JWPEI', location: 'New York', link: '#' },
    { position: 'Wholesale Coordinator', brand: 'DANSE LENTE', location: 'Budapest', link: '#' },
    { position: 'Sustainability Intern', brand: 'LO MONTE INTERNATIONAL', location: 'Budapest', link: '#' },
    { position: 'Senior Process Analyst - Production', brand: 'DANSE LENTE', location: 'Budapest', link: '#' },
    { position: 'Senior Knitwear Designer', brand: 'JWPEI', location: 'Budapest', link: '#' },
    { position: 'Senior Ecommerce Manager', brand: 'JWPEI', location: 'Budapest', link: '#' },
    { position: 'Sales Manager', brand: 'DANSE LENTE', location: 'Budapest', link: '#' },
    { position: 'Sales Manager', brand: 'JWPEI', location: 'Budapest', link: '#' },
    { position: 'Sales Associate', brand: 'JWPEI', location: 'Budapest', link: '#' },
    { position: 'Online Fulfillment Coordinator', brand: 'LO MONTE INTERNATIONAL', location: 'Budapest', link: '#' },
    { position: 'Junior Accounts Payable Specialist', brand: 'DANSE LENTE', location: 'Budapest', link: '#' }
  ];

  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero Image with Text Overlay - Height increased by 1/3 */}
        <section className="relative w-full h-[25vh] md:h-[31vh]">
          <img
            src={careersHeroImg}
            alt="Careers at PLBG"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-white tracking-[0.2em] md:tracking-[0.3em]" style={{ fontFamily: 'Barlow', fontWeight: 700 }}>CAREERS</h1>
          </div>
        </section>

        {/* Sticky Navigation Tabs */}
        <nav className="sticky top-[70px] md:top-[58px] z-30 bg-white py-4 md:py-6 transition-all duration-300 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.08)]">
          <div className="container mx-auto overflow-x-auto scrollbar-hide">
            <ul className="flex items-center justify-start md:justify-center gap-8 md:gap-12 lg:gap-20 px-4 md:px-0 min-w-max md:min-w-0">
              <li>
                <button
                  onClick={() => handleTabClick('people')}
                  className={`text-xs md:text-sm tracking-widest transition-all duration-300 relative whitespace-nowrap ${
                    activeTab === 'people' ? 'opacity-100' : 'opacity-50 hover:opacity-100'
                  }`}
                  style={{ fontFamily: 'Barlow' }}
                >
                  PEOPLE
                  {activeTab === 'people' && (
                    <motion.div
                      layoutId="activeSectionCareers"
                      className="absolute -bottom-1 md:-bottom-2 left-0 right-0 h-px bg-black"
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    />
                  )}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabClick('opportunities')}
                  className={`text-xs md:text-sm tracking-widest transition-all duration-300 relative whitespace-nowrap ${
                    activeTab === 'opportunities' ? 'opacity-100' : 'opacity-50 hover:opacity-100'
                  }`}
                  style={{ fontFamily: 'Barlow' }}
                >
                  JOB OPPORTUNITIES
                  {activeTab === 'opportunities' && (
                    <motion.div
                      layoutId="activeSectionCareers"
                      className="absolute -bottom-1 md:-bottom-2 left-0 right-0 h-px bg-black"
                      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    />
                  )}
                </button>
              </li>
            </ul>
          </div>
        </nav>

        {/* People Text Section - Height set to 360px with more padding */}
        <section id="people" className="px-6 md:px-12 lg:px-20 py-12 md:py-0 flex items-center" style={{ minHeight: '300px' }}>
          <div className="max-w-4xl mx-auto w-full">
            <h2 
              className="text-center mb-6 md:mb-8"
              style={{ 
                fontFamily: 'Barlow',
                fontWeight: 700,
                fontSize: '16px',
                letterSpacing: '0.1em',
                color: '#000000'
              }}
            >
              PEOPLE
            </h2>
            <p 
              className="text-center leading-relaxed px-2 md:px-0"
              style={{
                fontSize: '13px',
                fontFamily: 'Barlow',
                fontWeight: 500,
                color: '#000000',
                opacity: 0.8
              }}
            >
              Through innovative digitization, PL Group swiftly recognizes and adapts to global trends. We champion a people-driven approach and strive to foster a responsible and ethical fashion industry and to create a talented and multi-skilling workforce.
            </p>
          </div>
        </section>

        {/* Values Carousel Section */}
        <section id="opportunities" className="w-full">
          <ValuesCarousel />
        </section>

        {/* Job Opportunities Section */}
        <section className="px-4 md:px-12 lg:px-20 py-12 md:py-24 lg:py-32">
          <h2 
            className="text-center mb-8 md:mb-16"
            style={{ 
              fontFamily: 'Barlow',
              fontWeight: 700,
              fontSize: '16px',
              letterSpacing: '0.1em',
              color: '#000000'
            }}
          >
            JOB OPPORTUNITIES
          </h2>
          
          <div className="w-full overflow-x-auto">
            {/* Table Header - Hidden on mobile, card style instead */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-black/20">
              <div className="col-span-5">
                <p 
                  className="uppercase"
                  style={{
                    fontSize: '14px',
                    fontFamily: 'Barlow',
                    fontWeight: 500,
                    color: '#000000',
                    letterSpacing: '0.08em'
                  }}
                >
                  Open Positions
                </p>
              </div>
              <div className="col-span-2">
                <p 
                  className="uppercase"
                  style={{
                    fontSize: '14px',
                    fontFamily: 'Barlow',
                    fontWeight: 500,
                    color: '#000000',
                    letterSpacing: '0.08em'
                  }}
                >
                  Brands
                </p>
              </div>
              <div className="col-span-3">
                <p 
                  className="uppercase"
                  style={{
                    fontSize: '14px',
                    fontFamily: 'Barlow',
                    fontWeight: 500,
                    color: '#000000',
                    letterSpacing: '0.08em'
                  }}
                >
                  Place
                </p>
              </div>
              <div className="col-span-2">
                <p 
                  className="uppercase"
                  style={{
                    fontSize: '14px',
                    fontFamily: 'Barlow',
                    fontWeight: 500,
                    color: '#000000',
                    letterSpacing: '0.08em'
                  }}
                >
                  Details
                </p>
              </div>
            </div>

            {/* Table Rows - Card style on mobile */}
            <div className="divide-y divide-black/10">
              {jobOpenings.map((job, index) => (
                <div
                  key={index}
                  className="py-4 md:py-6 hover:bg-black/5 transition-colors duration-300 cursor-pointer"
                >
                  {/* Mobile Card Layout */}
                  <div className="md:hidden space-y-2">
                    <p className="text-sm opacity-80" style={{ fontFamily: 'Barlow', fontWeight: 500 }}>{job.position}</p>
                    <div className="flex items-center gap-3 text-xs opacity-60">
                      <span style={{ fontFamily: 'Barlow' }}>{job.brand}</span>
                      <span>•</span>
                      <span style={{ fontFamily: 'Barlow' }}>{job.location}</span>
                    </div>
                    <button className="flex items-center gap-2 text-[10px] tracking-wider opacity-60 hover:opacity-100 transition-opacity mt-2" style={{ fontFamily: 'Barlow' }}>
                      View Details
                      <svg 
                        width="16" 
                        height="10" 
                        viewBox="0 0 20 12" 
                        fill="none" 
                        xmlns="http://www.w3.org/2000/svg"
                        className="opacity-60"
                      >
                        <path 
                          d="M0 6H18M18 6L13 1M18 6L13 11" 
                          stroke="currentColor" 
                          strokeWidth="1.5"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Desktop Table Layout */}
                  <div className="hidden md:grid grid-cols-12 gap-4">
                    <div className="col-span-5">
                      <p className="text-sm opacity-80" style={{ fontFamily: 'Barlow' }}>{job.position}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-sm opacity-60" style={{ fontFamily: 'Barlow' }}>{job.brand}</p>
                    </div>
                    <div className="col-span-3">
                      <p className="text-sm opacity-60" style={{ fontFamily: 'Barlow' }}>{job.location}</p>
                    </div>
                    <div className="col-span-2 flex items-center justify-start">
                      <button className="flex items-center gap-2 text-xs tracking-wider opacity-60 hover:opacity-100 transition-opacity" style={{ fontFamily: 'Barlow' }}>
                        View 
                        <svg 
                          width="20" 
                          height="12" 
                          viewBox="0 0 20 12" 
                          fill="none" 
                          xmlns="http://www.w3.org/2000/svg"
                          className="opacity-60"
                        >
                          <path 
                            d="M0 6H18M18 6L13 1M18 6L13 11" 
                            stroke="currentColor" 
                            strokeWidth="1.5"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer language={language} />
    </>
  );
}
