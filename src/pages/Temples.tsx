import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { temples, type Temple } from '../config';
import TempleGallery from '../components/TempleGallery';

const Temples = () => {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language.startsWith('zh');
  const [activeTemple, setActiveTemple] = useState<Temple | null>(null);

  // Group temples by region for cleaner layout
  const groupedTemples = temples.reduce<Record<string, typeof temples>>((acc, temple) => {
    const key = isZh ? temple.region.zh : temple.region.en;
    if (!acc[key]) acc[key] = [];
    acc[key].push(temple);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24 pb-16">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${isZh ? 'font-klee' : ''}`}>
              {t('temples.title')}
            </h1>
            <p className="text-lg text-gray-600 mt-4">
              {t('temples.subtitle')}
            </p>
            <div className="w-24 h-1 bg-primary-600 mx-auto mt-6" />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto mb-12 text-center"
          >
            <p className={`text-base md:text-lg text-gray-700 leading-relaxed ${isZh ? 'font-klee' : ''}`}>
              {t('temples.intro')}
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto space-y-12">
            {Object.entries(groupedTemples).map(([region, regionTemples], regionIdx) => (
              <motion.section
                key={region}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * regionIdx }}
              >
                <h2 className={`text-2xl md:text-3xl font-bold mb-6 text-gray-800 ${isZh ? 'font-klee' : ''}`}>
                  {region}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {regionTemples.map((temple, idx) => {
                    const hasPhotos = !!temple.photos && temple.photos.length > 0;
                    const cover = hasPhotos ? temple.photos![0] : null;
                    const openGallery = () => setActiveTemple(temple);

                    return (
                      <motion.div
                        key={temple.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.05 * idx }}
                        whileHover={{ y: -4 }}
                        className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border-l-4 border-primary-500"
                      >
                        {hasPhotos && cover && (
                          <button
                            type="button"
                            onClick={openGallery}
                            aria-label={`${temple.nameZh} — ${t('temples.viewPhotos')}`}
                            className="relative block w-full h-48 md:h-56 overflow-hidden bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                          >
                            <img
                              src={cover}
                              alt={temple.nameEn}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                            <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs font-medium">
                              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7a2 2 0 012-2h3l2-2h4l2 2h3a2 2 0 012 2v11a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              {t('temples.photoCount', { count: temple.photos!.length })}
                            </span>
                          </button>
                        )}
                        <div className="p-6">
                          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 font-klee">
                            {temple.nameZh}
                          </h3>
                          <p className="text-base text-gray-600 mb-4">
                            {temple.nameEn}
                          </p>
                          {temple.address && (
                            <p className="text-sm text-gray-700 mb-3 flex items-start">
                              <svg className="w-4 h-4 text-primary-600 mt-1 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              {temple.address}
                            </p>
                          )}
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-2">
                            {hasPhotos && (
                              <button
                                type="button"
                                onClick={openGallery}
                                className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium focus:outline-none focus-visible:underline"
                              >
                                {t('temples.viewPhotos')}
                                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                              </button>
                            )}
                            {temple.website && (
                              <a
                                href={temple.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium focus:outline-none focus:underline"
                              >
                                {t('temples.visitWebsite')}
                                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.section>
            ))}
          </div>
        </motion.div>
      </div>

      <TempleGallery
        open={!!activeTemple}
        onClose={() => setActiveTemple(null)}
        photos={activeTemple?.photos ?? []}
        nameZh={activeTemple?.nameZh ?? ''}
        nameEn={activeTemple?.nameEn ?? ''}
      />
    </div>
  );
};

export default Temples;
