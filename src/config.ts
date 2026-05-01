export interface Temple {
    id: string;
    nameZh: string;
    nameEn: string;
    region: { en: string; zh: string };
    website?: string;
    address?: string;
    contactEmail?: string;
    /**
     * Optional gallery photos shown in a lightbox when the card is clicked.
     * Drop files in `public/images/temples/<id>/` and reference them by absolute path,
     * e.g. ['/images/temples/ruiqi/1.webp', '/images/temples/ruiqi/2.webp'].
     */
    photos?: string[];
}

export const config = {
    contactEmail: 'info@upt1.org',
    googleCalendarId: '7800neiemkjcda4fo6r1kit450@group.calendar.google.com',
    googleCalendarTimezone: 'America/Los_Angeles',
    centerAddress: '133-06 41st Ave, Flushing, NY 11355',
};

export const temples: Temple[] = [
    {
        id: 'jicheng',
        nameZh: '紐約集誠佛院',
        nameEn: 'United Piety Temple',
        region: { en: 'New York', zh: '紐約' },
        photos: [
            '/images/temples/jicheng/1.webp',
        ],
    },
    {
        id: 'ruizhi',
        nameZh: '紐約睿智道場',
        nameEn: 'New York Rui Zhi Temple',
        region: { en: 'New York', zh: '紐約' },
    },
    {
        id: 'jizhi',
        nameZh: '紐約集志道場',
        nameEn: 'New York Ji Zhi Temple',
        region: { en: 'New York', zh: '紐約' },
    },
    {
        id: 'chengen',
        nameZh: '佛州誠恩佛堂',
        nameEn: 'Florida Cheng En Temple',
        region: { en: 'Florida', zh: '佛羅里達州' },
    },
    {
        id: 'pulin',
        nameZh: '田納西菩林佛堂',
        nameEn: 'Tennessee Pu Lin Temple',
        region: { en: 'Tennessee', zh: '田納西州' },
        photos: [
            '/images/temples/pulin/1.webp',
            '/images/temples/pulin/2.webp',
        ],
    },
    {
        id: 'zhiwei',
        nameZh: '德州至惟佛堂',
        nameEn: 'Texas Zhi Wei Temple',
        region: { en: 'Texas', zh: '德州' },
    },
    {
        id: 'daoyin',
        nameZh: '內華達道音佛堂',
        nameEn: 'Nevada Dao Yin Temple',
        region: { en: 'Nevada', zh: '內華達州' },
    },
    {
        id: 'pude',
        nameZh: '鳳凰城菩德佛堂',
        nameEn: 'Phoenix Pu De Temple',
        region: { en: 'Arizona', zh: '亞利桑那州' },
        photos: [
            '/images/temples/pude/1.webp',
            '/images/temples/pude/2.webp',
        ],
    },
    {
        id: 'ciai',
        nameZh: '北加慈藹佛堂',
        nameEn: 'Northern California Way of Heaven',
        region: { en: 'Northern California', zh: '北加州' },
    },
    {
        id: 'daoming',
        nameZh: '北加道明佛堂',
        nameEn: 'Northern California Dao Ming Temple',
        region: { en: 'Northern California', zh: '北加州' },
        photos: [
            '/images/temples/daoming/1.webp',
        ],
    },
    {
        id: 'daoyi',
        nameZh: '南加道一佛堂',
        nameEn: 'Southern California Way of Heaven',
        region: { en: 'Southern California', zh: '南加州' },
    },
    {
        id: 'ruiqi',
        nameZh: '南加瑞祺佛堂',
        nameEn: 'Enrichment Temple',
        region: { en: 'Southern California', zh: '南加州' },
        website: 'https://richtemple.net',
        photos: [
            '/images/temples/ruiqi/1.webp',
        ],
    },
    {
        id: 'xiaoen',
        nameZh: '西雅圖孝恩佛堂',
        nameEn: 'Temple of Filial Grace',
        region: { en: 'Seattle, WA', zh: '西雅圖' },
        website: 'https://filialgrace.org',
        photos: [
            '/images/temples/xiaoen/1.webp',
        ],
    },
];
