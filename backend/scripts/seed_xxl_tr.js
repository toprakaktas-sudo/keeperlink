const { initDatabase, dbWrapper } = require('../config/db');

console.log('🌍 KGI: XXL Seeding (Turkey Special)...');

const categories = {
    'Haber': [
        'ensonhaber.com', 'internethaber.com', 'haber7.com', 'yeniakit.com.tr', 'turkiyegazetesi.com.tr',
        'aksam.com.tr', 'karar.com', 'yenisafak.com', 'milligazete.com.tr', 'aydinlik.com.tr', 'sol.org.tr',
        'memurlar.net', 'kamudanhaber.net', 'kamupersoneli.net', 'finansgundem.com', 'borsagundem.com',
        'dunya.com', 'uzmanpara.milliyet.com.tr', 'bigpara.hurriyet.com.tr', 'paragaranti.com', 'doviz.com',
        'altin.in', 'paracevirici.com', 'gazetevatan.com', 'takvim.com.tr', 'fanatik.com.tr', 'fotomac.com.tr',
        'aspor.com.tr', 'trtspor.com.tr', 'ntvspor.net', 'ajansspor.com', 'sporx.com', 'mackolik.com',
        'goal.com/tr', 'eurosport.com.tr', 'beinsports.com.tr', 'ssportplus.com', 'tivibu.com.tr', 'dsmart.com.tr',
        'sondakika.com', 'haberler.com', 'mynet.com', 'gazeteduvar.com.tr', 't24.com.tr', 'diken.com.tr',
        'bianet.org', 'odatv4.com', 'ciddigazete.com', 'yenicaggazetesi.com.tr', 'korkusuz.com.tr',
        'ankahaber.com.tr', 'iha.com.tr', 'dha.com.tr', 'aa.com.tr', 'trthaber.com', 'ulusal.com.tr',
        'tele1.com.tr', 'halktv.com.tr', 'krt.tv', 'arti49.com', 'gazeteilksayfa.com', 'baskentgazete.com.tr',
        'izmir.bel.tr', 'ankara.bel.tr', 'istanbul.bel.tr', 'bursa.bel.tr', 'antalya.bel.tr', 'adana.bel.tr',
        'konya.bel.tr', 'gaziantep.bel.tr', 'sanliurfa.bel.tr', 'mersin.bel.tr', 'kayseri.bel.tr', 'eskisehir.bel.tr',
        'diyarbakir.bel.tr', 'samsun.bel.tr', 'denizli.bel.tr', 'sakarya.bel.tr', 'mugla.bel.tr', 'tekirdag.bel.tr',
        'manisa.bel.tr', 'hatay.bel.tr', 'balikesir.bel.tr', 'kahramanmaras.bel.tr', 'van.bel.tr', 'aydin.bel.tr',
        'kocaeli.bel.tr', 'trabzon.bel.tr', 'erzurum.bel.tr', 'malatya.bel.tr', 'mardin.bel.tr', 'ordu.bel.tr'
    ],
    'Eğitim': [
        'metu.edu.tr', 'boun.edu.tr', 'itu.edu.tr', 'bilkent.edu.tr', 'koc.edu.tr', 'sabanciuniv.edu',
        'hacettepe.edu.tr', 'ankara.edu.tr', 'istanbul.edu.tr', 'gazi.edu.tr', 'ege.edu.tr', 'deu.edu.tr',
        'anadolu.edu.tr', 'atauni.edu.tr', 'akdeniz.edu.tr', 'cukurova.edu.tr', 'omu.edu.tr', 'ktu.edu.tr',
        'uludag.edu.tr', 'sakarya.edu.tr', 'kocaeli.edu.tr', 'marmara.edu.tr', 'yildiz.edu.tr', 'msgsu.edu.tr',
        'gsu.edu.tr', 'tedu.edu.tr', 'yasar.edu.tr', 'baskent.edu.tr', 'atilim.edu.tr', 'cankaya.edu.tr',
        'tobbetu.edu.tr', 'ozyegin.edu.tr', 'bahcesehir.edu.tr', 'yeditepe.edu.tr', 'bilgi.edu.tr', 'beykent.edu.tr',
        'aydin.edu.tr', 'medipol.edu.tr', 'gelisim.edu.tr', 'nisantasi.edu.tr', 'uskudar.edu.tr', 'altinbas.edu.tr',
        'dogus.edu.tr', 'fsm.edu.tr', 'halic.edu.tr', 'isikun.edu.tr', 'arel.edu.tr', 'khas.edu.tr', 'maltepe.edu.tr',
        'okan.edu.tr', 'pirireis.edu.tr', 'uskudar.edu.tr', 'yeniyuzyil.edu.tr', 'biruni.edu.tr', 'bezmialem.edu.tr',
        'acibadem.edu.tr', 'sanko.edu.tr', 'konya.edu.tr', 'karatay.edu.tr', 'cag.edu.tr', 'toros.edu.tr',
        'hasan kalyoncu.edu.tr', 'zirve.edu.tr', 'mevlana.edu.tr', 'canik.edu.tr', 'antalya.edu.tr', 'alanya.edu.tr'
    ],
    'Alışveriş': [
        'kitapyurdu.com', 'dr.com.tr', 'idefix.com', 'bkmkitap.com', 'kidega.com', 'ilknokta.com', 'kitapsec.com',
        'ucuzkitapal.com', 'kitapkoala.com', 'pandora.com.tr', 'arkadas.com.tr', 'rob389.com', 'halkkitabevi.com',
        'kirmizikedi.com', 'ykykultur.com.tr', 'isbankasikulturyayinlari.com.tr', 'canyayinlari.com', 'metiskitap.com',
        'iletisim.com.tr', 'yapikredi.com.tr/yayinlar', 'timas.com.tr', 'nesilyayinlari.com', 'pegem.net',
        'yargiyayinevi.com', 'benimhocam.com', 'dokuzeylul.com', 'seckin.com.tr', 'legal.com.tr', 'hukukmarket.com',
        'teknolojipazar.com', 'incehesap.com', 'itopya.com', 'sinerji.gen.tr', 'gamegaraj.com', 'gaming.gen.tr',
        'qp.com.tr', 'adeks.com', 'zoccoshop.com', 'vizyonbilgisayar.com', 'dfsbilgisayar.com', 'elmacik.com',
        'bizdehesapli.com', 'depopark.com', 'bilisimport.com', 'nanokatalog.com', 'bossbilisim.com', 'novabilgisayar.com',
        'ebrarbilgisayar.com', 'sanalmarketim.com', 'eksenbilgisayar.com', 'inventus.com.tr', 'teknobiyotik.com',
        'gelbura.com', 'overgameweb.com', 'aralgame.com', 'drd.com.tr', 'ebebek.com', 'civilim.com', 'joker.com.tr',
        'minicity.com.tr', 'soobe.com.tr', 'panço.com.tr', 'koton.com/kids', 'lcwaikiki.com/kids', 'defacto.com.tr/kids'
    ],
    'Sağlık': [
        'medicalpark.com.tr', 'acibadem.com.tr', 'memorial.com.tr', 'florence.com.tr', 'medicana.com.tr',
        'livhospital.com', 'anadolusaglik.org', 'baskenthastanesi.com', 'yeditepehastanesi.com.tr', 'medipol.com.tr',
        'kocuniversityhospital.org', 'amerikanhastanesi.org', 'guven.com.tr', 'bayindirhastanesi.com.tr',
        'dunyagoz.com', 'venividigoz.com', 'batigoz.com', 'kudretgoz.com.tr', 'mayagoz.com', 'avrasyahospital.com.tr',
        'kolan.com.tr', 'medicinehospital.com.tr', 'erdemhastahanesi.com.tr', 'safakhastanesi.com.tr',
        'duygu.com.tr', 'saygi.com.tr', 'yuzyil.com.tr', 'lokmanhekim.com.tr', 'medisun.com.tr', 'koruhastanesi.com',
        'umithastanesi.com.tr', 'konuralp.com.tr', 'batikenthastanesi.com.tr', 'sincanhastanesi.com.tr',
        'ortadogu.com.tr', 'yasamhastanesi.com.tr', 'parkhayat.com', 'akademihastanesi.com.tr', 'cihanhastanesi.com.tr'
    ],
    'Araçlar': [
        'arabam.com', 'tasit.com', 'otoshops.com', 'ikinciyeni.com', 'vava.cars', 'letgo.com', 'dolap.com',
        'modacruz.com', 'gardrops.com', 'zebramo.com', 'tutumluanneler.com', 'bebekform.com', 'sahibinden.com',
        'otoeksper.com.tr', 'otorapor.com', 'dynomoss.com.tr', 'pilotgarage.com', 'eftotoekspertiz.com',
        'otovitrin.com', 'dod.com.tr', 'wowwo.com', 'carvak.com', 'trinksat.com', 'araba.com', 'otokocikinciyel.com',
        'intercity2.com', 'leaseplan.com', 'hedelfilo.com', 'garenta.com.tr', 'avis.com.tr', 'budget.com.tr',
        'enterprise.com.tr', 'sixt.com.tr', 'europcar.com.tr', 'hertz.com.tr', 'centraltr.com', 'zeplin.com.tr'
    ],
    'İş': [
        'kariyer.net', 'yenibiris.com', 'eleman.net', 'secretcv.com', 'isinolsun.com', 'linkedin.com',
        'isbul.net', 'elemanonline.com.tr', 'cvbenim.com', 'lescard.com', 'armut.com', 'bionluk.com',
        'sadeceon.com', 'proz.com', 'freelancer.com', 'upwork.com', 'fiverr.com', 'toptal.com', 'guru.com',
        'peopleperhour.com', '99designs.com', 'behance.net', 'dribbble.com', 'github.com', 'stackoverflow.com',
        'medium.com', 'weworkremotely.com', 'remoteok.io', 'flexjobs.com', 'angel.co', 'crunchbase.com'
    ]
};


async function seedXXL() {
    await initDatabase();
    console.log('🌱 KGI: XXL Seeding (Turkey Special)...');

    const stmt = dbWrapper.prepare(`
        INSERT INTO domain_categories (domain, category, sub_category)
        VALUES (?, ?, ?)
        ON CONFLICT(domain) DO UPDATE SET category=excluded.category
    `);

    let total = 0;
    dbWrapper.transaction(() => {
        for (const [cat, domains] of Object.entries(categories)) {
            for (const domain of domains) {
                try {
                    const d = domain.replace('https://', '').replace('http://', '').replace('www.', '');
                    stmt.run(d, cat, 'TR Özel');
                    total++;
                } catch (e) { }
            }
        }
    })();
    console.log(`✅ XXL Turkey Update Complete: ${total} new domains.`);
}

seedXXL();
