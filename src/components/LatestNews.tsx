import { ImageWithFallback } from './figma/ImageWithFallback';

const newsItems = [
  {
    category: 'THE GROUP',
    date: '2024-08-20',
    title: 'PLBG Expands Global Footprint with New Market Entry',
    description: 'PL Brands Group announces strategic expansion into Asian markets, bringing next-generation fashion brands to new audiences.',
    image: 'https://images.unsplash.com/photo-1700734211614-f9091eb4b5d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZGVzaWduJTIwc3R1ZGlvfGVufDF8fHx8MTc2MTAxMzE0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    layout: 'image-left'
  },
  {
    category: 'THE GROUP',
    date: '2024-07-15',
    title: 'Sustainable Innovation: PLBG Launches New Initiatives',
    description: 'The group introduces comprehensive sustainability programs across all portfolio brands, setting new industry standards for responsible fashion.',
    image: 'https://images.unsplash.com/photo-1758630737900-a28682c5aa69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXNpbmVzcyUyMG9mZmljZXxlbnwxfHx8fDE3NjA5NTMyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    layout: 'image-right'
  }
];

const newsItemsCN = [
  {
    category: '集团动态',
    date: '2024-08-20',
    title: 'PLBG 扩大全球业务版图，进入新市场',
    description: 'PL Brands Group 宣布战略性扩张至亚洲市场，将新一代时尚品牌带给新的受众。',
    image: 'https://images.unsplash.com/photo-1700734211614-f9091eb4b5d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZGVzaWduJTIwc3R1ZGlvfGVufDF8fHx8MTc2MTAxMzE0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    layout: 'image-left'
  },
  {
    category: '集团动态',
    date: '2024-07-15',
    title: '可持续创新：PLBG 推出新倡议',
    description: '集团在所有投资组合品牌中推出全面的可持续发展计划，为负责任的时尚设定新的行业标准。',
    image: 'https://images.unsplash.com/photo-1758630737900-a28682c5aa69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXNpbmVzcyUyMG9mZmljZXxlbnwxfHx8fDE3NjA5NTMyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    layout: 'image-right'
  }
];

export function LatestNews({ language }: { language: 'EN' | 'CN' }) {
  const title = language === 'EN' ? 'LATEST NEWS' : '最新动态';
  const readMoreText = language === 'EN' ? 'read more' : '阅读更多';
  const items = language === 'EN' ? newsItems : newsItemsCN;

  return (
    <section className="px-[0px] pb-[60px] pt-[60px] lg:pb-[100px] lg:pt-[150px]">
      <div className="max-w-7xl mx-auto">
        <h2 
          className="mb-6 text-center text-black opacity-90 text-[22px] lg:hidden"
          style={{ fontFamily: 'Playfair Display', fontWeight: 700, letterSpacing: '1px' }}
        >
          {title}
        </h2>
        <h2 
          className="hidden lg:block lg:mb-[80px] text-center text-black opacity-90 lg:text-[36px]"
          style={{ fontFamily: 'Playfair Display', fontWeight: 600, letterSpacing: '1px' }}
        >
          {title}
        </h2>

        <div className="space-y-24 md:space-y-32">
          {items.map((item, index) => (
            <article
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start ${
                item.layout === 'image-right' ? 'lg:grid-flow-dense' : ''
              }`}
            >
              {/* Image */}
              <div
                className={`relative overflow-hidden aspect-[4/3] bg-gray-100 ${
                  item.layout === 'image-right' ? 'lg:col-start-2' : ''
                }`}
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className={item.layout === 'image-right' ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <div className="space-y-4 md:space-y-6">
                  <h3 className="leading-snug" style={{ fontFamily: 'Roboto', fontSize: '24px', fontWeight: 400, hyphens: 'none' }}>
                    {item.title}
                  </h3>
                  
                  <p className="leading-relaxed" style={{ fontFamily: 'Roboto', fontWeight: 300, fontSize: '18px', color: '#000000', hyphens: 'none' }}>
                    {item.description}
                  </p>
                  
                  <button className="group inline-flex items-center gap-2 cursor-pointer relative" style={{ fontFamily: 'Roboto', fontWeight: 400, fontSize: '14px' }}>
                    <span className="flex items-center gap-2 text-[14px]">
                      {readMoreText}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full"></span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}