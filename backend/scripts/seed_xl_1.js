const { initDatabase, dbWrapper } = require('../config/db');

console.log('🌍 KGI: XL Seeding Part 1...');

const categories = {
    'Finans': [
        'bloomberg.com', 'reuters.com', 'cnbc.com', 'ft.com', 'wsj.com', 'marketwatch.com', 'investing.com',
        'seekingalpha.com', 'fool.com', 'morningstar.com', 'barrons.com', 'kiplinger.com', 'money.cnn.com',
        'finance.yahoo.com', 'google.com/finance', 'coinmarketcap.com', 'coingecko.com', 'binance.com', 'coinbase.com',
        'kraken.com', 'crypto.com', 'blockchain.com', 'etoro.com', 'robinhood.com', 'fidelity.com', 'vanguard.com',
        'schwab.com', 'tdameritrade.com', 'e-trade.com', 'interactivebrokers.com', 'paypal.com', 'stripe.com',
        'wise.com', 'revolut.com', 'monzo.com', 'n26.com', 'chime.com', 'sofi.com', 'ally.com', 'capitalone.com',
        'chase.com', 'boa.com', 'wellsfargo.com', 'citigroup.com', 'amex.com', 'mastercard.com', 'visa.com',
        'garanti.com.tr', 'isbank.com.tr', 'akbank.com', 'yapikredi.com.tr', 'qnbfinansbank.com', 'denizbank.com',
        'vakifbank.com.tr', 'halkbank.com.tr', 'ziraatbank.com.tr', 'teb.com.tr', 'ing.com.tr', 'hsbc.com.tr',
        'odeabank.com.tr', 'fibabanka.com.tr', 'aktifbank.com.tr', 'burgan.com.tr', 'albarakaturk.com.tr',
        'kuveytturk.com.tr', 'turkiyefinans.com.tr', 'papara.com', 'ininal.com', 'tosla.com', 'fups.com',
        'paycell.com.tr', 'fastpay.com.tr', 'iyzico.com', 'param.com.tr', 'midas.com', 'getmidas.com',
        'borsa.net', 'paragaranti.com', 'doviz.com', 'altin.in', 'bigpara.com', 'uzmanpara.com', 'finansgundem.com',
        'borsagundem.com', 'kap.org.tr', 'spk.gov.tr', 'tcmb.gov.tr', 'bddk.org.tr', 'vergi.gov.tr', 'gib.gov.tr',
        'intvrg.gib.gov.tr', 'turkiye.gov.tr/gib', 'turkiye.gov.tr/sgk', 'turkiye.gov.tr/bddk', 'turkiye.gov.tr/spk'
    ],
    'Spor': [
        'espn.com', 'bleacherreport.com', 'cbssports.com', 'nbcsports.com', 'skysports.com', 'eurosport.com',
        'goal.com', 'livescore.com', 'flashscore.com', 'sofascore.com', 'whoscored.com', 'transfermarkt.com',
        'mackolik.com', 'sporx.com', 'fotomac.com.tr', 'fanatik.com.tr', 'aspor.com.tr', 'trtspor.com.tr',
        'beinsports.com.tr', 'ssportplus.com', 'nba.com', 'nfl.com', 'mlb.com', 'nhl.com', 'fifa.com', 'uefa.com',
        'formula1.com', 'motogp.com', 'wrc.com', 'nascar.com', 'wwe.com', 'ufc.com', 'atptour.com', 'wtatennis.com',
        'pgatour.com', 'europeantour.com', 'iaaf.org', 'fina.org', 'fivb.com', 'fiba.basketball', 'worldrubgy.org',
        'icc-cricket.com', 'olympic.org', 'paralympic.org', 'strava.com', 'runkeeper.com', 'nike.com/ntc',
        'adidas.com/runtastic', 'fitbit.com', 'garmin.com', 'suunto.com', 'polar.com', 'zwift.com', 'peloton.com',
        'cricinfo.com', 'cricbuzz.com', 'rugbypass.com', 'planetf1.com', 'crash.net', 'autosport.com', 'motorsport.com',
        'cyclingnews.com', 'velonews.com', 'runnersworld.com', 'triathlete.com', 'swimmingworldmagazine.com',
        'golfdigest.com', 'golf.com', 'tennis.com', 'slamonline.com', 'theathletic.com', 'si.com', 'deadspin.com',
        'sbnation.com', 'yardsbarker.com', 'foxsports.com', 'tsn.ca', 'sportsnet.ca', 'lequipe.fr', 'marca.com',
        'as.com', 'mundodeportivo.com', 'gazzetta.it', 'corrieredellosport.it', 'tuttosport.com', 'bild.de/sport',
        'kicker.de', 'sport1.de', 'abola.pt', 'record.pt', 'ojogo.pt', 'fanatik.ro', 'gsp.ro', 'sport.pl'
    ],
    'Yemek': [
        'allrecipes.com', 'foodnetwork.com', 'epicurious.com', 'bonappetit.com', 'seriouseats.com', 'thekitchn.com',
        'smittenkitchen.com', 'simplyrecipes.com', 'tasteofhome.com', 'food.com', 'yummly.com', 'cookpad.com',
        'tasty.co', 'delish.com', 'saveur.com', 'food52.com', 'eater.com', 'grubstreet.com', 'theinfatuation.com',
        'zagat.com', 'michelin.com', 'opentable.com', 'resy.com', 'yelp.com', 'zomato.com', 'tripadvisor.com/restaurants',
        'yemeksepeti.com', 'getiryemek.com', 'trendyol.com/yemek', 'dominos.com.tr', 'pizzahut.com.tr',
        'papajohns.com.tr', 'littlecaesars.com.tr', 'burgerking.com.tr', 'mcdonalds.com.tr', 'kfc.com.tr',
        'popeyes.com.tr', 'arbys.com.tr', 'subway.com.tr', 'starbucks.com.tr', 'kahvedunyasi.com', 'espressolab.com',
        'nero.com', 'tchibo.com.tr', 'godiva.com.tr', 'divan.com.tr', 'pelit.com.tr', 'gulluoglu.com.tr',
        'nefisyemektarifleri.com', 'yemek.com', 'lezzet.com.tr', 'sofub.com', 'ardaninmutfagi.com', 'refikaninmutfagi.com',
        'idilyazar.com', 'bengiskurt.com', 'yemektarifleri.com', 'kevserinmutfagi.com', 'misssgibi.com',
        'mutfaksirlari.com', 'damy.com.tr', 'masterchef.com', 'jamieoliver.com', 'gordonramsay.com', 'nigella.com',
        'marthastewart.com', 'rachaelray.com', 'altonbrown.com', 'bobbyflay.com', 'giadadelaurentiis.com',
        'wolfgangpuck.com', 'noburestaurants.com', 'nusret.com.tr', 'cznburak.com', 'kitchenstories.com'
    ],
    'Teknoloji': [
        'techcrunch.com', 'theverge.com', 'engadget.com', 'wired.com', 'arstechnica.com', 'cnet.com', 'zdnet.com',
        'venturebeat.com', 'recode.net', 'gizmodo.com', 'mashable.com', 'techradar.com', 'tomsguide.com',
        'tomshardware.com', 'anandtech.com', 'pcworld.com', 'pcgamer.com', 'macworld.com', '9to5mac.com',
        'macrumors.com', 'androidauthority.com', 'androidcentral.com', 'androidpolice.com', 'gsmarena.com',
        'phonearena.com', 'pocket-lint.com', 'stuff.tv', 'digitaltrends.com', 'makeuseof.com', 'lifehacker.com',
        'howtogeek.com', 'slashdot.org', 'ycombinator.com', 'producthunt.com', 'hackernoon.com', 'medium.com/topic/technology',
        'webtekno.com', 'shiftdelete.net', 'donanimhaber.com', 'technopat.net', 'chip.com.tr', 'log.com.tr',
        'teknolojioku.com', 'webrazzi.com', 'egirisim.com', 'swipeline.co', 'startupwatch.co', 'btgunlugu.com',
        'bthaber.com', 'turk-internet.com', 'donanimarsivi.com', 'pchocasi.com.tr', 'modartpc.com', 'itopya.com',
        'sinerji.gen.tr', 'gaming.gen.tr', 'gamegaraj.com', 'incehesap.com', 'vatanbilgisayar.com', 'mediamarkt.com.tr',
        'teknosa.com', 'apple.com', 'microsoft.com', 'google.com', 'samsung.com', 'huawei.com', 'xiaomi.com',
        'oppo.com', 'vivo.com', 'oneplus.com', 'sony.com', 'lg.com', 'dell.com', 'hp.com', 'lenovo.com', 'asus.com',
        'acer.com', 'msi.com', 'razer.com', 'corsair.com', 'logitech.com', 'intel.com', 'amd.com', 'nvidia.com',
        'qualcomm.com', 'arm.com', 'tsmc.com', 'broadcom.com', 'cisco.com', 'oracle.com', 'ibm.com', 'sap.com'
    ],
    'Bilim': [
        'sciencedaily.com', 'nature.com', 'sciencemag.org', 'scientificamerican.com', 'newscientist.com',
        'popsci.com', 'nationalgeographic.com', 'smithsonianmag.com', 'discovery.com', 'livescience.com',
        'space.com', 'nasa.gov', 'esa.int', 'spacex.com', 'blueorigin.com', 'phys.org', 'cern.ch', 'nobelprize.org',
        'ieee.org', 'acm.org', 'arxiv.org', 'researchgate.net', 'academia.edu', 'plos.org', 'cell.com', 'thelancet.com',
        'nejm.org', 'bmj.com', 'jamanetwork.com', 'psychologytoday.com', 'apa.org', 'bps.org.uk', 'neuroscience.com',
        'chemguide.co.uk', 'rsc.org', 'acs.org', 'mathworld.wolfram.com', 'khanacademy.org/science',
        'coursera.org/browse/physical-science-and-engineering', 'edx.org/course/subject/science',
        'bilimteknik.tubitak.gov.tr', 'tubitak.gov.tr', 'evrimagaci.org', 'bilimfili.com', 'arkofili.com',
        'khosann.com', 'bilim.org', 'rasyonalist.org', 'kuark.org', 'astronomidiyari.com', 'kozmikanafor.com',
        'bilimvegelecek.com.tr', 'populerbilim.com.tr', 'ngturkiye.com', 'atlasdergisi.com', 'arkeofili.com',
        'biyologlar.com', 'fizikist.com', 'matematiksel.org', 'nbeyin.com.tr', 'sinirbilim.org', 'psikolojitid.com',
        'turkpsikolojidergisi.com', 'tuba.gov.tr', 'tenmak.gov.tr', 'mta.gov.tr', 'mgm.gov.tr', 'afad.gov.tr'
    ]
};

async function seedPart1() {
    await initDatabase();
    console.log('🌱 KGI: XL Seed Part 1 (Finans, Spor, Yemek, Teknoloji, Bilim)...');

    const stmt = dbWrapper.prepare(`
        INSERT INTO domain_categories (domain, category, sub_category)
        VALUES (?, ?, ?)
        ON CONFLICT(domain) DO UPDATE SET category=excluded.category
    `);

    dbWrapper.transaction(() => {
        for (const [cat, domains] of Object.entries(categories)) {
            for (const domain of domains) {
                try {
                    const d = domain.replace('https://', '').replace('http://', '').replace('www.', '');
                    stmt.run(d, cat, 'Top100');
                } catch (e) { }
            }
        }
    })();
    console.log('✅ Part 1 Complete.');
}

seedPart1();
