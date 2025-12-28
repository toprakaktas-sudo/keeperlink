const { initDatabase, dbWrapper } = require('../config/db');

console.log('🌍 KGI: ULTRA Seeding (Maximum Power)...');

const categories = {
    'Seyahat': [
        'lufthansa.com', 'emirates.com', 'qatarairways.com', 'etihad.com', 'britishairways.com', 'airfrance.com',
        'klm.com', 'swiss.com', 'austrian.com', 'iberia.com', 'alitalia.com', 'tap-airportugal.com', 'aeroflot.ru',
        'flydubai.com', 'ryanair.com', 'easyjet.com', 'wizzair.com', 'norwegian.com', 'sas.no', 'finnair.com',
        'delta.com', 'united.com', 'aa.com', 'southwest.com', 'jetblue.com', 'alaskaair.com', 'spirit.com',
        'frontier.com', 'aircanada.com', 'westjet.com', 'cathaypacific.com', 'singaporeair.com', 'malaysiaairlines.com',
        'thaiairways.com', 'garuda-indonesia.com', 'vietnamairlines.com', 'philippineairlines.com', 'ana.co.jp',
        'jal.co.jp', 'koreanair.com', 'asiana.com', 'china-airlines.com', 'evaair.com', 'airchina.com', 'csair.com',
        'ceair.com', 'qantas.com', 'virginaustralia.com', 'airnewzealand.com', 'latam.com', 'avianca.com',
        'aeromexico.com', 'copaair.com', 'hilton.com', 'marriott.com', 'hyatt.com', 'accor.com', 'ihg.com',
        'wyndhamhotels.com', 'choicehotels.com', 'bestwestern.com', 'radissonhotels.com', 'shangri-la.com',
        'fourseasons.com', 'ritzcarlton.com', 'mandarinoriental.com', 'kempinski.com', 'jumeirah.com', 'peninsula.com',
        'aman.com', 'sixsenses.com', 'oneandonlyresorts.com', 'rosewoodhotels.com', 'waldorfastoria.com',
        'stregis.com', 'whotels.com', 'sheraton.com', 'westin.com', 'lemeridien.com', 'renaissance-hotels.com',
        'aloft-hotels.com', 'element-hotels.com', 'tribute-portfolio.com', 'autograph-collection.com',
        'luxurycollection.com', 'designhotels.com', 'moxy-hotels.com', 'ac-hotels.com', 'protea-hotels.com'
    ],
    'İş': [
        'salesforce.com', 'hubspot.com', 'oracle.com', 'sap.com', 'servicenow.com', 'workday.com', 'adp.com',
        'paychex.com', 'intuit.com', 'xero.com', 'freshbooks.com', 'waveapps.com', 'zoho.com', 'zendesk.com',
        'freshworks.com', 'intercom.com', 'drift.com', 'mailchimp.com', 'constantcontact.com', 'aweber.com',
        'convertkit.com', 'activecampaign.com', 'getresponse.com', 'sendinblue.com', 'mailerlite.com',
        'surveymonkey.com', 'typeform.com', 'jotform.com', 'google.com/forms', 'calendly.com', 'doodle.com',
        'acuityscheduling.com', 'hubstaff.com', 'toggl.com', 'harvest.com', 'clockify.me', 'timedoctor.com',
        'rescue.com', 'teamviewer.com', 'anydesk.com', 'logmein.com', 'citrix.com', 'vmware.com', 'box.com',
        'dropbox.com', 'wetransfer.com', 'docusign.com', 'pandadoc.com', 'hellosign.com', 'adobe.com/sign',
        'canva.com', 'figma.com', 'framer.com', 'miro.com', 'mural.co', 'lucidchart.com', 'whimsical.com',
        'airtable.com', 'notion.so', 'coda.io', 'clickup.com', 'monday.com', 'asana.com', 'trello.com', 'jira.com',
        'linear.app', 'basecamp.com', 'wrike.com', 'smartsheet.com', 'evernote.com', 'onenote.com', 'keep.google.com',
        'todoist.com', 'ticktick.com', 'any.do', 'things.app', 'omnifocus.com', 'habitica.com', 'forestapp.cc'
    ],
    'Teknoloji': [
        'amd.com', 'intel.com', 'nvidia.com', 'qualcomm.com', 'arm.com', 'tsmc.com', 'samsung.com/semiconductor',
        'skhynix.com', 'micron.com', 'western-digital.com', 'seagate.com', 'kingston.com', 'corsair.com',
        'gskill.com', 'thermaltake.com', 'coolermaster.com', 'nzxt.com', 'fractal-design.com', 'lian-li.com',
        'phanteks.com', 'bequiet.com', 'noctua.at', 'arctic.de', 'asus.com', 'msi.com', 'gigabyte.com', 'asrock.com',
        'evga.com', 'zotac.com', 'palit.com', 'pny.com', 'galax.com', 'colorful.cn', 'razer.com', 'logitech.com',
        'steelseries.com', 'hyperx.com', 'roccat.com', 'madcatz.com', 'turtlebeach.com', 'astro.family', 'sennheiser.com',
        'beyerdynamic.com', 'akg.com', 'audio-technica.com', 'shure.com', 'jabra.com', 'plantronics.com', 'poly.com',
        'cisco.com', 'juniper.net', 'arubanetworks.com', 'ubnt.com', 'mikrotik.com', 'netgear.com', 'tp-link.com',
        'd-link.com', 'zyxel.com', 'linksys.com', 'tenda.cn', 'mercusys.com', 'keenetic.com', 'synology.com',
        'qnap.com', 'asustor.com', 'terramaster.com', 'wdc.com', 'lacie.com', 'toshiba.com', 'epson.com', 'canon.com',
        'hp.com', 'brother.com', 'xerox.com', 'lexmark.com', 'kyocera.com', 'ricoh.com', 'konicaminolta.com'
    ],
    'Haber': [
        'lemonde.fr', 'lefigaro.fr', 'liberation.fr', 'lesechos.fr', 'elpais.com', 'elmundo.es', 'abc.es',
        'lavanguardia.com', 'corriere.it', 'repubblica.it', 'lastampa.it', 'ilsole24ore.com', 'bild.de',
        'spiegel.de', 'zeit.de', 'faz.net', 'sueddeutsche.de', 'welt.de', 'handelsblatt.com', 'thetimes.co.uk',
        'telegraph.co.uk', 'independent.co.uk', 'guardian.co.uk', 'ft.com', 'economist.com', 'newyorker.com',
        'theatlantic.com', 'slate.com', 'salon.com', 'vox.com', 'axios.com', 'politico.com', 'thehill.com',
        'usnews.com', 'newsweek.com', 'time.com', 'fortune.com', 'forbes.com', 'bloomberg.com', 'reuters.com',
        'apnews.com', 'afp.com', 'upi.com', 'npr.org', 'pbs.org', 'c-span.org', 'democracynow.org', 'aljazeera.com',
        'rt.com', 'sputniknews.com', 'xinhuanet.com', 'chinadaily.com.cn', 'scmp.com', 'japantimes.co.jp',
        'koreatimes.co.kr', 'timesofindia.indiatimes.com', 'hindustantimes.com', 'dawn.com', 'haaretz.com',
        'jpost.com', 'al-monitor.com', 'middleeasteye.net', 'arabnews.com', 'thenational.ae', 'gulfnews.com',
        'khaleejtimes.com', 'dailysabah.com', 'hurriyetdailynews.com', 'trtworld.com', 'aa.com.tr/en'
    ],
    'Alışveriş': [
        'migros.com.tr', 'carrefoursa.com', 'a101.com.tr', 'bim.com.tr', 'sokmarket.com.tr', 'macrocenter.com.tr',
        'file.com.tr', 'kimmarket.com', 'happycenter.com.tr', 'altunbilekler.com.tr', 'yunusmarket.com.tr',
        'cagdasmarket.com', 'sarideremarket.com', 'ozdilek.com.tr', 'metro-tr.com', 'bizimtoptan.com.tr',
        'avansas.com', 'ofix.com', 'koctas.com.tr', 'praktiker.com.tr', 'bauhaus.com.tr', 'tekzen.com.tr',
        'ikea.com.tr', 'vivense.com', 'dogtas.com', 'kelebek.com', 'enzahome.com.tr', 'bellona.com.tr',
        'istikbal.com.tr', 'kilimmobilya.com.tr', 'mondi.com.tr', 'yataşbedding.com.tr', 'isbiryatak.com',
        'bambiyatak.com.tr', 'linens.com.tr', 'englishhome.com', 'madamecoco.com', 'pasabahce.com', 'porland.com',
        'karaca.com', 'korkmaz.com.tr', 'bernardo.com.tr', 'tantitoni.com.tr', 'tefal.com.tr', 'arzum.com.tr',
        'fakir.com.tr', 'philips.com.tr', 'dyson.com.tr', 'bosch-home.com.tr', 'siemens-home.bsh-group.com/tr',
        'profilo.com', 'vestel.com.tr', 'arcelik.com.tr', 'beko.com.tr', 'grundig.com.tr', 'altus.com.tr',
        'regal-tr.com', 'samsung.com/tr', 'lg.com/tr', 'sony.com.tr', 'jbl.com.tr', 'harman.com', 'bose.com.tr'
    ]
};

async function seedUltra() {
    await initDatabase();

    console.log('🌱 KGI: ULTRA Seeding...');
    let total = 0;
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
                    stmt.run(d, cat, 'Global Leader');
                    total++;
                } catch (e) { }
            }
        }
    })();

    console.log(`✅ ULTRA Seed Complete: ${total} elite domains added.`);
}

seedUltra();
