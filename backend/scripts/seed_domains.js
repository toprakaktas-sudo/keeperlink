const { initDatabase, dbWrapper } = require('../config/db');
console.log('🌱 KGI: Seeding Global Domain Database...');

// 50 Popular Sites (Seed Data)
const seeds = [
    { d: 'google.com', c: 'Teknoloji', s: 'Arama' },
    { d: 'youtube.com', c: 'Eğlence', s: 'Video' },
    { d: 'facebook.com', c: 'Sosyal Medya', s: 'Platform' },
    { d: 'instagram.com', c: 'Sosyal Medya', s: 'Fotoğraf' },
    { d: 'twitter.com', c: 'Haber', s: 'Sosyal' },
    { d: 'linkedin.com', c: 'İş', s: 'Kariyer' },
    { d: 'github.com', c: 'Yazılım', s: 'Kod' },
    { d: 'stackoverflow.com', c: 'Yazılım', s: 'Soru-Cevap' },
    { d: 'medium.com', c: 'Eğitim', s: 'Blog' },
    { d: 'coingecko.com', c: 'Finans', s: 'Kripto' },
    { d: 'coinmarketcap.com', c: 'Finans', s: 'Kripto' },
    { d: 'garanti.com.tr', c: 'Finans', s: 'Banka' },
    { d: 'isbank.com.tr', c: 'Finans', s: 'Banka' },
    { d: 'sahibinden.com', c: 'Alışveriş', s: 'İlan' },
    { d: 'hepsiburada.com', c: 'Alışveriş', s: 'Pazaryeri' },
    { d: 'trendyol.com', c: 'Alışveriş', s: 'Moda' },
    { d: 'amazon.com.tr', c: 'Alışveriş', s: 'Pazaryeri' },
    { d: 'n11.com', c: 'Alışveriş', s: 'Pazaryeri' },
    { d: 'yemeksepeti.com', c: 'Yemek', s: 'Sipariş' },
    { d: 'getir.com', c: 'Alışveriş', s: 'Market' },
    { d: 'netflix.com', c: 'Eğlence', s: 'Film' },
    { d: 'spotify.com', c: 'Müzik', s: 'Streaming' },
    { d: 'udemy.com', c: 'Eğitim', s: 'Kurs' },
    { d: 'coursera.org', c: 'Eğitim', s: 'Üniversite' },
    { d: 'webtekno.com', c: 'Teknoloji', s: 'Haber' },
    { d: 'shiftdelete.net', c: 'Teknoloji', s: 'Haber' },
    { d: 'donanimhaber.com', c: 'Teknoloji', s: 'Forum' },
    { d: 'eksisozluk.com', c: 'Eğlence', s: 'Sözlük' },
    { d: 'onedio.com', c: 'Eğlence', s: 'İçerik' },
    { d: 'hurriyet.com.tr', c: 'Haber', s: 'Gazete' },
    { d: 'sozcu.com.tr', c: 'Haber', s: 'Gazete' },
    { d: 'milliyet.com.tr', c: 'Haber', s: 'Gazete' },
    { d: 'haberturk.com', c: 'Haber', s: 'TV' },
    { d: 'airbnb.com', c: 'Seyahat', s: 'Konaklama' },
    { d: 'booking.com', c: 'Seyahat', s: 'Otel' },
    { d: 'skyscanner.com.tr', c: 'Seyahat', s: 'Uçak' },
    { d: 'turna.com', c: 'Seyahat', s: 'Bilet' },
    { d: 'enuygun.com', c: 'Seyahat', s: 'Karşılaştırma' },
    { d: 'wikipedia.org', c: 'Eğitim', s: 'Ansiklopedi' },
    { d: 'imdb.com', c: 'Sinema', s: 'Veritabanı' },
    { d: 'twitch.tv', c: 'Eğlence', s: 'Yayın' },
    { d: 'discord.com', c: 'İletişim', s: 'Chat' },
    { d: 'zoom.us', c: 'İletişim', s: 'Video' },
    { d: 'slack.com', c: 'İş', s: 'Takım' },
    { d: 'figma.com', c: 'Tasarım', s: 'UI/UX' },
    { d: 'canva.com', c: 'Tasarım', s: 'Grafik' },
    { d: 'pinterest.com', c: 'Tasarım', s: 'İlham' },
    { d: 'behance.net', c: 'Tasarım', s: 'Portfolyo' },
    { d: 'dribbble.com', c: 'Tasarım', s: 'Showcase' },
    { d: 'adobe.com', c: 'Tasarım', s: 'Yazılım' }
];

async function seed() {
    await initDatabase();

    let count = 0;
    dbWrapper.transaction((items) => {
        for (const item of items) {
            try {
                dbWrapper.prepare(`
                    INSERT INTO domain_categories (domain, category, sub_category)
                    VALUES (?, ?, ?)
                    ON CONFLICT(domain) DO NOTHING
                `).run(item.d, item.c, item.s);
                count++;
            } catch (e) { console.error('Seed error', e); }
        }
    })(seeds);

    console.log(`✅ Seeded ${count} domains into KGI Database.`);
}

seed();
