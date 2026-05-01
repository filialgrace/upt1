import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { config } from '../config';

const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(config.centerAddress)}&output=embed`;
const mapsOpenHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.centerAddress)}`;

const Contact = () => {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language.startsWith('zh');
  const [emailUser, emailDomain] = config.contactEmail.split('@');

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
              {t('contact.title')}
            </h1>
            <div className="w-24 h-1 bg-primary-600 mx-auto mt-6" />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`max-w-3xl mx-auto text-center text-base md:text-lg text-gray-700 leading-relaxed mb-12 ${isZh ? 'font-klee' : ''}`}
          >
            {t('contact.intro')}
          </motion.p>

          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-8 md:p-10"
            >
              <h2 className={`text-2xl font-bold mb-8 ${isZh ? 'font-klee' : ''}`}>
                {t('contact.findUs')}
              </h2>

              {/* Email */}
              <div className="flex items-start mb-8">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {t('contact.email')}
                  </h3>
                  <a
                    href={`mailto:${emailUser}@${emailDomain}`}
                    className="text-primary-600 hover:text-primary-700 focus:outline-none focus:underline"
                  >
                    {emailUser}&#64;{emailDomain}
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start mb-8">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className={`text-lg font-semibold text-gray-900 mb-1 ${isZh ? 'font-klee' : ''}`}>
                    {t('contact.location')}
                  </h3>
                  <p className="text-gray-700">
                    {config.centerAddress}
                  </p>
                  <a
                    href={mapsOpenHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center mt-2 text-primary-600 hover:text-primary-700 text-sm font-medium focus:outline-none focus:underline"
                  >
                    {t('contact.openInGoogleMaps')}
                    <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-200">
                <p className={`text-gray-600 text-base ${isZh ? 'font-klee' : ''}`}>
                  {t('contact.welcomeMessage')}
                </p>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden min-h-[360px] lg:min-h-[480px]"
            >
              <iframe
                title={t('contact.mapTitle')}
                src={mapEmbedSrc}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 360 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 text-center"
          >
            <Link
              to="/temples"
              className="btn-primary inline-block"
            >
              {t('contact.viewTemples')} →
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
