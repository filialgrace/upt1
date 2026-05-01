import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language.startsWith('zh');

  // Sections 1 & 2 share a single sticky background image.
  // bg-cover guarantees full-viewport coverage in any orientation; we layer a
  // scale+translate transform on top to zoom toward Maitreya during scroll.
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ['start start', 'end end'],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 2.8]);
  const bgX = useTransform(scrollYProgress, [0, 1], [0, -75]);

  // Section 1 light overlay fades out as we approach section 2;
  // Section 2 dark overlay fades in. Both share the same sticky backdrop.
  const lightOverlayOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const darkOverlayOpacity = useTransform(scrollYProgress, [0.4, 1], [0, 1]);

  const skylineSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: skylineScroll } = useScroll({
    target: skylineSectionRef,
    offset: ['start end', 'end start'],
  });
  const skylineScale = useTransform(skylineScroll, [0, 1], [1, 1.26]);

  return (
    <div className="relative">
      {/* Sections 1 + 2: shared sticky background that zooms with scroll */}
      <div ref={parallaxRef} className="relative h-[200vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-no-repeat bg-cover bg-center will-change-transform"
            style={{
              backgroundImage: "url('/images/temples/jicheng/1.webp')",
              transformOrigin: '50% 0%',
              scale: bgScale,
              x: bgX,
            }}
          />
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/40 to-white/80 pointer-events-none"
            style={{ opacity: lightOverlayOpacity }}
          />
          <motion.div
            className="absolute inset-0 bg-black/55 pointer-events-none"
            style={{ opacity: darkOverlayOpacity }}
          />
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-yellow-700/25 via-amber-500/15 to-orange-500/25 pointer-events-none"
            style={{ opacity: darkOverlayOpacity }}
          />
        </div>

        {/* Section 1: Hero — positioned absolutely so it scrolls over the sticky bg */}
        <section className="absolute top-0 left-0 right-0 h-screen flex flex-col justify-center overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10 pt-24 md:pt-32 px-4"
          >
            <div className="container-custom max-w-4xl mx-auto text-center">
              <h1 className="font-klee text-3xl md:text-5xl text-gray-900 mb-3 leading-snug drop-shadow-sm">
                {t('home.introHeading')}
              </h1>
              {!isZh && (
                <p className="font-klee text-xl md:text-2xl text-gray-700 mb-4">
                  {t('home.titleZh')}
                </p>
              )}
              <p className="text-base md:text-lg text-gray-800/90 mb-8 leading-relaxed max-w-3xl mx-auto">
                {t('home.introBody')}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/temples"
                  className="px-7 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-full font-medium transition-colors duration-300 shadow-lg shadow-amber-900/20"
                >
                  {t('home.ctaTemples')}
                </Link>
                <Link
                  to="/about"
                  className="px-7 py-3 bg-white/80 hover:bg-white text-amber-900 border border-amber-700/30 rounded-full font-medium transition-colors duration-300 backdrop-blur-sm"
                >
                  {t('home.ctaLearn')}
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-8 right-8 z-10"
          >
            <div className="w-6 h-10 border-2 border-amber-700/40 rounded-full flex items-start justify-center p-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-2 bg-amber-700/60 rounded-full"
              />
            </div>
          </motion.div>
        </section>

        {/* Section 2: Divine Text — positioned at second viewport */}
        <section
          className="absolute top-[100vh] left-0 right-0 h-screen flex items-center justify-center overflow-hidden"
          aria-label={t('home.divineText')}
        >
          <div className="relative z-10 text-white px-4 w-full h-full flex items-center justify-center">
            <motion.div
              className="flex items-center justify-center gap-8 md:gap-16"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: false }}
            >
              <div className="flex flex-col items-center gap-2 text-3xl md:text-5xl font-klee self-center" aria-hidden="true">
                <span>三</span><span>界</span><span>十</span><span>方</span>
              </div>

              <h2 className="sr-only">{t('home.divineText')}</h2>
              <div className="flex flex-col items-center gap-2 text-4xl md:text-6xl font-klee" aria-hidden="true">
                <span>明</span><span>明</span><span>上</span><span>帝</span>
                <span className="my-2"></span>
                <span>無</span><span>量</span><span>清</span><span>虛</span>
                <span className="my-2"></span>
                <span>萬</span><span>靈</span><span>真</span><span>宰</span>
              </div>

              <div className="flex flex-col items-center gap-2 text-3xl md:text-5xl font-klee self-center" aria-hidden="true">
                <span>至</span><span>尊</span><span>至</span><span>聖</span>
              </div>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-amber-100/50 z-20 pointer-events-none"></div>
        </section>
      </div>

      {/* Section 3: Five Religions / Wisdom */}
      <section
        ref={skylineSectionRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden py-20"
      >
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-amber-100/50 to-transparent z-20 pointer-events-none"></div>
        <motion.div
          className="absolute inset-0 bg-no-repeat bg-cover bg-center will-change-transform"
          style={{
            backgroundImage: "url('/images/nyc-skyline.webp')",
            scale: skylineScale,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/40 to-white/70 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-br from-amber-200/30 via-yellow-100/20 to-white/20 pointer-events-none" />

        <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
            className="mb-10"
          >
            <h2 className="text-3xl md:text-5xl font-klee mb-6 leading-relaxed text-gray-900">
              {t('home.fiveReligionsText')}
            </h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full"></div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: false }}
            className="text-lg md:text-xl text-gray-700 leading-relaxed font-klee mb-10"
          >
            {t('home.wisdomText')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: false }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/about"
              className="px-8 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-full font-medium transition-colors duration-300 shadow-lg shadow-amber-900/20"
            >
              {t('nav.about')}
            </Link>
            <Link
              to="/temples"
              className="px-8 py-3 bg-white/80 hover:bg-white text-amber-900 border border-amber-700/30 rounded-full font-medium transition-colors duration-300 backdrop-blur-sm"
            >
              {t('nav.temples')}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
