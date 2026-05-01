import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface TempleGalleryProps {
    open: boolean;
    onClose: () => void;
    photos: string[];
    nameZh: string;
    nameEn: string;
}

const SWIPE_THRESHOLD = 60;

const TempleGallery = ({ open, onClose, photos, nameZh, nameEn }: TempleGalleryProps) => {
    const { t } = useTranslation();
    const [index, setIndex] = useState(0);

    const next = useCallback(() => {
        setIndex((i) => (i + 1) % photos.length);
    }, [photos.length]);

    const prev = useCallback(() => {
        setIndex((i) => (i - 1 + photos.length) % photos.length);
    }, [photos.length]);

    // Reset to first photo whenever modal opens
    useEffect(() => {
        if (open) setIndex(0);
    }, [open]);

    // Keyboard navigation + body scroll lock
    useEffect(() => {
        if (!open) return;

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            else if (e.key === 'ArrowRight') next();
            else if (e.key === 'ArrowLeft') prev();
        };

        document.addEventListener('keydown', onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [open, next, prev, onClose]);

    const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        if (info.offset.x < -SWIPE_THRESHOLD) next();
        else if (info.offset.x > SWIPE_THRESHOLD) prev();
    };

    if (photos.length === 0) return null;

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${nameZh} ${nameEn}`}
                    onClick={onClose}
                >
                    {/* Close */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onClose();
                        }}
                        className="absolute top-4 right-4 md:top-6 md:right-6 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-white/60"
                        aria-label={t('gallery.close')}
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    {/* Caption */}
                    <div className="absolute top-4 left-4 md:top-6 md:left-6 z-10 text-white max-w-[60%]">
                        <h2 className="font-klee text-lg md:text-2xl font-bold drop-shadow-lg truncate">{nameZh}</h2>
                        <p className="text-xs md:text-sm text-white/80 truncate">{nameEn}</p>
                    </div>

                    {/* Photo */}
                    <div
                        className="relative w-full h-full flex items-center justify-center px-4 md:px-20"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.img
                                key={index}
                                src={photos[index]}
                                alt={`${nameEn} — ${index + 1}`}
                                className="max-h-[80vh] max-w-full object-contain rounded-lg shadow-2xl select-none"
                                draggable={false}
                                drag={photos.length > 1 ? 'x' : false}
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.2}
                                onDragEnd={handleDragEnd}
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.2 }}
                            />
                        </AnimatePresence>

                        {photos.length > 1 && (
                            <>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        prev();
                                    }}
                                    className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-white/60"
                                    aria-label={t('gallery.prev')}
                                >
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        next();
                                    }}
                                    className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-white/60"
                                    aria-label={t('gallery.next')}
                                >
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </>
                        )}
                    </div>

                    {/* Counter + dots */}
                    <div
                        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {photos.length > 1 && (
                            <div className="flex items-center gap-2">
                                {photos.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setIndex(i)}
                                        className={`h-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-white/60 ${
                                            i === index ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                                        }`}
                                        aria-label={`${t('gallery.goto')} ${i + 1}`}
                                    />
                                ))}
                            </div>
                        )}
                        <p className="text-sm font-medium tabular-nums text-white/90">
                            {index + 1} / {photos.length}
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default TempleGallery;
