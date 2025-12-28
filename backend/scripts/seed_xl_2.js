const { initDatabase, dbWrapper } = require('../config/db');

console.log('🌱 KGI: XL Seeding Part 2...');

const categories = {
    'Araçlar': [
        'cars.com', 'autotrader.com', 'kbb.com', 'edmunds.com', 'caranddriver.com', 'motortrend.com', 'topgear.com',
        'autoblog.com', 'jalopnik.com', 'thedrive.com', 'motor1.com', 'carwow.co.uk', 'pistonheads.com',
        'sahibinden.com/otomobil', 'arabam.com', 'tasit.com', 'otoshops.com', 'ikinciyeni.com', 'letgo.com',
        'rentalcars.com', 'sixt.com', 'hertz.com', 'avis.com', 'enterprise.com', 'budget.com', 'europcar.com',
        'tesla.com', 'toyota.com', 'volkswagen.com', 'ford.com', 'honda.com', 'bmw.com', 'mercedes-benz.com',
        'audi.com', 'hyundai.com', 'kia.com', 'nissan.com', 'subaru.com', 'mazda.com', 'volvo.com', 'porsche.com',
        'ferrari.com', 'lamborghini.com', 'astonmartin.com', 'mclaren.com', 'bugatti.com', 'koenigsegg.com',
        'pagani.com', 'rimac-automobili.com', 'lucidmotors.com', 'rivian.com', 'nio.com', 'xpeng.com', 'byd.com',
        'uber.com', 'lyft.com', 'grab.com', 'didi.com', 'bolt.eu', 'blablacar.com', 'turo.com', 'zipcar.com',
        'otokokpit.com', 'otomobil.com.tr', 'otopark.com', 'log.com.tr/otomobil', 'webtekno.com/otomobil',
        'motor1.com/tr', 'tr.motor1.com', 'sekizsilindir.com', 'otostil.com', 'otohaber.com.tr', 'otosafari.com'
    ],
    'Emlak': [
        'zillow.com', 'realtor.com', 'trulia.com', 'redfin.com', 'apartments.com', 'homes.com', 'loopnet.com',
        'rightmove.co.uk', 'zoopla.co.uk', 'onthemarket.com', 'realestate.com.au', 'domain.com.au',
        'sahibinden.com/emlak', 'hepsiemlak.com', 'emlakjet.com', 'zingat.com', 'tapu.com', 'milliyetemlak.com',
        'emlakkulisi.com', 'emlakpenceresi.com', 'airbnb.com', 'booking.com', 'vrbo.com', 'homeaway.com',
        'wecreatehomes.net', 'propertyfinder.ae', 'bayut.com', 'dubizzle.com', 'funda.nl', 'seloger.com',
        'leboncoin.fr', 'idealista.com', 'immobilienscout24.de', 'wg-gesucht.de', 'hemnet.se', 'daft.ie',
        'remax.com', 'century21.com', 'coldwellbanker.com', 'kw.com', 'sothebysrealty.com', 'christiesrealestate.com',
        'savills.com', 'knightfrank.com', 'cbre.com', 'jll.com', 'cushmanwakefield.com', 'colliers.com',
        'toki.gov.tr', 'emlakkonut.com.tr', 'gyoder.org.tr', 'konutder.org.tr', 'tgem.gov.tr', 'webtapu.tkgm.gov.tr'
    ],
    'Sinema': [
        'imdb.com', 'rottentomatoes.com', 'metacritic.com', 'letterboxd.com', 'themoviedb.org', 'boxofficemojo.com',
        'allmovie.com', 'rogerebert.com', 'collider.com', 'screenrant.com', 'indiewire.com', 'variety.com',
        'hollywoodreporter.com', 'deadline.com', 'empireonline.com', 'totalfilm.com', 'bfi.org.uk', 'criterion.com',
        'mubi.com', 'netflix.com', 'hbo.com', 'disneyplus.com', 'primevideo.com', 'hulu.com', 'peacocktv.com',
        'paramountplus.com', 'appletv.com', 'sinemalar.com', 'beyazperde.com', 'filmloverss.com', 'altyazi.net',
        'biletinial.com', 'paribucineverse.com', 'filmhafizasi.com', 'otekisinema.com', 'sinefil.com',
        'boxofficeturkiye.com', 'sadibey.com', 'tersninja.com', 'cinerituel.com', 'fil.m.wikipedia.org',
        'fandango.com', 'moviefone.com', 'cinemablend.com', 'slashfilm.com', 'comingsoon.net', 'darkhorizons.com',
        'joblo.com', 'aintitcool.com', 'filmcomment.com', 'sightandsound.com', 'cahiersducinema.com'
    ],
    'Müzik': [
        'spotify.com', 'applemusic.com', 'soundcloud.com', 'bandcamp.com', 'tidal.com', 'deezer.com', 'pandora.com',
        'youtube.com/music', 'amazon.com/music', 'napster.com', 'qobuz.com', 'beatport.com', 'traxsource.com',
        'juno.co.uk', 'discogs.com', 'allmusic.com', 'last.fm', 'genius.com', 'azlyrics.com', 'pitchfork.com',
        'rollingstone.com', 'nme.com', 'billboard.com', 'consequence.net', 'stereogum.com', 'residentadvisor.net',
        'djmag.com', 'mixmag.net', 'kerrang.com', 'metalhammer.com', 'classicfm.com', 'grammy.com', 'songkick.com',
        'bandsintown.com', 'ticketmaster.com', 'livenation.com', 'stubhub.com', 'viagogo.com', 'eventim.com',
        'kralmuzik.com.tr', 'powerturk.com', 'joyfm.com.tr', 'karnaval.com', 'palstation106.com', 'fenomen.com.tr',
        'muzikhabercisi.com', 'dreamtv.com.tr', 'numberone.com.tr', 'cazkolik.com', 'rockistasyonu.com',
        'pasifagresif.com', 'birbabaidie.com', 'hafizest.com', 'muziktek.net', 'garaj.org', 'anatoliarecords.com'
    ],
    'İş': [
        'linkedin.com', 'glassdoor.com', 'indeed.com', 'monster.com', 'careerbuilder.com', 'simplyhired.com',
        'ziprecruiter.com', 'upwork.com', 'fiverr.com', 'freelancer.com', 'toptal.com', 'guru.com', 'peopleperhour.com',
        '99designs.com', 'wework.com', 'regus.com', 'slack.com', 'zoom.us', 'microsoft.com/teams', 'google.com/meet',
        'salesforce.com', 'hubspot.com', 'oracle.com', 'sap.com', 'servicenow.com', 'atlassian.com', 'monday.com',
        'asana.com', 'trello.com', 'clickup.com', 'notion.so', 'airtable.com', 'miro.com', 'mural.co', 'lucidchart.com',
        'kariyer.net', 'yenibiris.com', 'eleman.net', 'secretcv.com', 'isinolsun.com', 'armut.com', 'bionluk.com',
        'sadeceon.com', 'doktortakvimi.com', 'avukat.com', 'proz.com', 'behance.net', 'dribbble.com', 'github.com',
        'stackoverflow.com/jobs', 'weworkremotely.com', 'remoteok.io', 'flexjobs.com', 'angel.co', 'crunchbase.com'
    ],
    'İletişim': [
        'gmail.com', 'outlook.com', 'yahoo.com', 'protonmail.com', 'aol.com', 'zoho.com/mail', 'icloud.com',
        'whatsapp.com', 'telegram.org', 'signal.org', 'messenger.com', 'skype.com', 'viber.com', 'line.me',
        'wechat.com', 'kakaotalk.com', 'discord.com', 'slack.com', 'zoom.us', 'teams.microsoft.com', 'meet.google.com',
        'webex.com', 'gotomeeting.com', 'bluejeans.com', 'whereby.com', 'jitsi.org', 'clubhouse.com', 'twitter.com',
        'facebook.com', 'instagram.com', 'linkedin.com', 'snapchat.com', 'tiktok.com', 'turkcell.com.tr',
        'vodafone.com.tr', 'turktelekom.com.tr', 'ttnet.com.tr', 'superonline.net', 'kablonet.com.tr',
        'millenicom.com.tr', 'turk.net', 'netspeed.com.tr', 'goknet.com.tr', 'fixnet.com.tr', 'bip.com'
    ]
};

async function seedPart2() {
    await initDatabase();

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
    console.log('✅ Part 2 Complete.');
}

seedPart2();
