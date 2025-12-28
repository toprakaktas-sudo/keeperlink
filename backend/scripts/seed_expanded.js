const { dbWrapper, initDatabase } = require('../config/db');

// Health (Sağlık) - 200+ Sites
// General High Traffic Sites
// Government, Universities (tr)

const domains = [
    // --- HEALTH (SAĞLIK) ---
    // Public Hospitals & Gov
    { d: 'mhrs.gov.tr', c: 'Sağlık', s: 'Randevu' },
    { d: 'enabiz.gov.tr', c: 'Sağlık', s: 'Kişisel Sağlık' },
    { d: 'saglik.gov.tr', c: 'Sağlık', s: 'Bakanlık' },
    { d: 'hsgm.saglik.gov.tr', c: 'Sağlık', s: 'Halk Sağlığı' },
    { d: 'titck.gov.tr', c: 'Sağlık', s: 'İlaç Kurumu' },
    // Private Hospitals (Turkey)
    { d: 'acibadem.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'memorial.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'medicana.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'florence.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'livhospital.com', c: 'Sağlık', s: 'Hastane' },
    { d: 'medicalpark.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'anadolusaglik.org', c: 'Sağlık', s: 'Hastane' },
    { d: 'baskenthastanesi.com', c: 'Sağlık', s: 'Hastane' },
    { d: 'kocuniversityhospital.org', c: 'Sağlık', s: 'Hastane' },
    { d: 'yeditepehastanesi.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'medipol.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'lokmanhekim.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'guven.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'bayindirhastanesi.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'amerikanhastanesi.org', c: 'Sağlık', s: 'Hastane' },
    // Health Info & Portals
    { d: 'webmd.com', c: 'Sağlık', s: 'Bilgi' },
    { d: 'healthline.com', c: 'Sağlık', s: 'Bilgi' },
    { d: 'mayoclinic.org', c: 'Sağlık', s: 'Bilgi' },
    { d: 'nih.gov', c: 'Sağlık', s: 'Araştırma' },
    { d: 'cdc.gov', c: 'Sağlık', s: 'Kurum' },
    { d: 'who.int', c: 'Sağlık', s: 'Kurum' },
    { d: 'doktorsitesi.com', c: 'Sağlık', s: 'Portal' },
    { d: 'uzmandoktor.net', c: 'Sağlık', s: 'Portal' },
    { d: 'annebebek.com.tr', c: 'Sağlık', s: 'Anne Bebek' },
    { d: 'ilacrehberi.com', c: 'Sağlık', s: 'İlaç' },
    { d: 'medicalnewstoday.com', c: 'Sağlık', s: 'Haber' },
    { d: 'sciencedaily.com', c: 'Sağlık', s: 'Haber' },
    { d: 'everydayhealth.com', c: 'Sağlık', s: 'Yaşam' },
    { d: 'medscape.com', c: 'Sağlık', s: 'Profesyonel' },
    { d: 'psikoloji.com.tr', c: 'Sağlık', s: 'Psikoloji' },
    { d: 'e-psikiyatri.com', c: 'Sağlık', s: 'Psikoloji' },
    // Pharmacies & Medicine
    { d: 'teb.org.tr', c: 'Sağlık', s: 'Eczacılar' },
    { d: 'novartis.com.tr', c: 'Sağlık', s: 'İlaç' },
    { d: 'pfizer.com.tr', c: 'Sağlık', s: 'İlaç' },
    { d: 'bayer.com.tr', c: 'Sağlık', s: 'İlaç' },
    { d: 'abdiibrahim.com.tr', c: 'Sağlık', s: 'İlaç' },
    // Fitness & Diet
    { d: 'diyetkolik.com', c: 'Sağlık', s: 'Diyet' },
    { d: 'fitwell.com.tr', c: 'Sağlık', s: 'Fitness' },
    { d: 'agirsaglam.com', c: 'Sağlık', s: 'Fitness' },
    { d: 'muscleandfitness.com.tr', c: 'Sağlık', s: 'Fitness' },
    { d: 'menshealth.com.tr', c: 'Sağlık', s: 'Dergi' },

    // --- EXPANDED GENERAL / SHOPPING --- 
    { d: 'ciceksepeti.com', c: 'Alışveriş', s: 'Hediye' },
    { d: 'boyner.com.tr', c: 'Alışveriş', s: 'Moda' },
    { d: 'lcwaikiki.com', c: 'Alışveriş', s: 'Moda' },
    { d: 'defacto.com.tr', c: 'Alışveriş', s: 'Moda' },
    { d: 'koton.com', c: 'Alışveriş', s: 'Moda' },
    { d: 'zara.com', c: 'Alışveriş', s: 'Moda' },
    { d: 'hm.com', c: 'Alışveriş', s: 'Moda' },
    { d: 'mango.com', c: 'Alışveriş', s: 'Moda' },
    { d: 'nike.com', c: 'Alışveriş', s: 'Spor' },
    { d: 'adidas.com.tr', c: 'Alışveriş', s: 'Spor' },
    { d: 'puma.com', c: 'Alışveriş', s: 'Spor' },
    { d: 'decathlon.com.tr', c: 'Alışveriş', s: 'Spor' },
    { d: 'teknosa.com', c: 'Alışveriş', s: 'Teknoloji' },
    { d: 'vatanbilgisayar.com', c: 'Alışveriş', s: 'Teknoloji' },
    { d: 'mediamarkt.com.tr', c: 'Alışveriş', s: 'Teknoloji' },
    { d: 'monsternotebook.com.tr', c: 'Alışveriş', s: 'Bilgisayar' },
    { d: 'itopya.com', c: 'Alışveriş', s: 'Bilgisayar' },
    { d: 'sinerji.gen.tr', c: 'Alışveriş', s: 'Bilgisayar' },
    { d: 'gaming.gen.tr', c: 'Alışveriş', s: 'Bilgisayar' },
    { d: 'ikea.com.tr', c: 'Alışveriş', s: 'Ev' },
    { d: 'koctas.com.tr', c: 'Alışveriş', s: 'Yapı Market' },
    { d: 'bauhaus.com.tr', c: 'Alışveriş', s: 'Yapı Market' },
    { d: 'vivense.com', c: 'Alışveriş', s: 'Mobilya' },
    { d: 'bellona.com.tr', c: 'Alışveriş', s: 'Mobilya' },
    { d: 'istikbal.com.tr', c: 'Alışveriş', s: 'Mobilya' },
    { d: 'migros.com.tr', c: 'Alışveriş', s: 'Market' },
    { d: 'getir.com', c: 'Alışveriş', s: 'Market' },
    { d: 'yemeksepeti.com', c: 'Yemek', s: 'Sipariş' },

    // --- GOVERNMENT / UTILS ---
    { d: 'turkiye.gov.tr', c: 'İş', s: 'E-Devlet' },
    { d: 'gib.gov.tr', c: 'Finans', s: 'Vergi' },
    { d: 'sgk.gov.tr', c: 'İş', s: 'Sigorta' },
    { d: 'iskur.gov.tr', c: 'İş', s: 'Kariyer' },
    { d: 'resmigazete.gov.tr', c: 'Haber', s: 'Resmi' },

    // --- EDUCATION (TURKISH UNIVERSITIES) ---
    { d: 'metu.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'odtu.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'itu.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'boun.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'bilkent.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'koc.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'sabanciuniv.edu', c: 'Eğitim', s: 'Üniversite' },
    { d: 'hacettepe.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'ankara.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'istanbul.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'ege.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'deu.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'anadolu.edu.tr', c: 'Eğitim', s: 'AÖF' },
    { d: 'yok.gov.tr', c: 'Eğitim', s: 'YÖK' },
    { d: 'meb.gov.tr', c: 'Eğitim', s: 'MEB' },
    { d: 'osym.gov.tr', c: 'Eğitim', s: 'Sınav' }
];

async function run() {
    console.log('Initializing DB...');
    await initDatabase();

    console.log(`🌍 Seeding ${domains.length} Extended Domains...`);

    const insert = dbWrapper.prepare(`
        INSERT INTO domain_categories (domain, category, sub_category, updated_at)
        VALUES (?, ?, ?, CURRENT_TIMESTAMP)
        ON CONFLICT(domain) DO UPDATE SET 
            category=excluded.category, 
            sub_category=excluded.sub_category,
            updated_at=CURRENT_TIMESTAMP
    `);

    // Using transaction for speed
    const insertMany = dbWrapper.transaction((items) => {
        for (const item of items) {
            insert.run(item.d, item.c, item.s);
        }
    });

    insertMany(domains);
    console.log('✅ Done! KGI Database Expanded.');
}

run();
