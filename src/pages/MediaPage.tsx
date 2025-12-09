import { motion } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Footer } from '../components/Footer';
import wwdArticle from 'figma:asset/611dcdd008bcfe5958bad27ffefd1845d555a1cb.png';

export function MediaPage({ language }: { language: 'EN' | 'CN' }) {
  const mediaImages = [
    wwdArticle,
    wwdArticle,
    wwdArticle,
    wwdArticle,
    wwdArticle,
    wwdArticle,
    wwdArticle,
    wwdArticle,
    wwdArticle,
    wwdArticle,
    wwdArticle,
    wwdArticle,
  ];

  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero Section - matching GROUP page style */}
        <motion.section 
          className="px-6 md:px-12 lg:px-16 xl:px-20 pt-24 md:pt-32 pb-12 md:pb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-2xl md:text-4xl lg:text-5xl tracking-tight leading-relaxed" style={{ fontFamily: 'Barlow' }}>
              Coverage, news and other updates on our
              portfolio brands in real time
            </h1>
          </div>
        </motion.section>

        {/* Media Grid Section - 3 rows x 4 columns */}
        <section className="px-6 md:px-10 lg:px-14 xl:px-20 pb-12 md:pb-16 lg:pb-24 xl:pb-32">
          <motion.div 
            className="mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3 lg:gap-4">
              {mediaImages.map((image, index) => (
                <motion.div 
                  key={index} 
                  className="aspect-[3/4] relative overflow-hidden bg-gray-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`Media Coverage ${index + 1}`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      </div>

      {/* Footer */}
      <Footer language={language} />
    </>
  );
}
