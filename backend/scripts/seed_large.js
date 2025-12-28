const { initDatabase, dbWrapper } = require('../config/db');

console.log('🌍 KGI: Massive Seeding Started...');

const categories = {
    'Yazılım': [
        'github.com', 'gitlab.com', 'stackoverflow.com', 'npmjs.com', 'pypi.org', 'docker.com', 'kubernetes.io',
        'react.dev', 'vuejs.org', 'angular.io', 'svelte.dev', 'nextjs.org', 'vercel.com', 'netlify.com',
        'digitalocean.com', 'aws.amazon.com', 'azure.microsoft.com', 'google.cloud', 'firebase.google.com', 'heroku.com',
        'codesandbox.io', 'codepen.io', 'jsfiddle.net', 'replit.com', 'glitch.com', 'dev.to', 'hashnode.com',
        'freecodecamp.org', 'w3schools.com', 'mdn.mozilla.org', 'geeksforgeeks.org', 'tutorialspoint.com', 'javatpoint.com',
        'jetbrains.com', 'vscode.dev', 'sublimetext.com', 'atom.io', 'brackets.io', 'vim.org', 'emacs.org',
        'python.org', 'nodejs.org', 'golang.org', 'rust-lang.org', 'ruby-lang.org', 'php.net', 'java.com',
        'swift.org', 'kotlinlang.org', 'scala-lang.org', 'haskell.org', 'perl.org', 'lua.org', 'julialang.org',
        'r-project.org', 'matlab.com', 'wolfram.com', 'scratch.mit.edu', 'arduino.cc', 'raspberrypi.org',
        'ubuntu.com', 'debian.org', 'archlinux.org', 'fedora.org', 'centos.org', 'opensuse.org', 'linuxmint.com',
        'kali.org', 'redhat.com', 'suse.com', 'oracle.com', 'mysql.com', 'postgresql.org', 'sqlite.org',
        'mongodb.com', 'redis.io', 'elasticsearch.com', 'cassandra.apache.org', 'mariadb.org', 'cockroachlabs.com',
        'neo4j.com', 'couchbase.com', 'influxdata.com', 'prometheus.io', 'grafana.com', 'datadoghq.com',
        'newrelic.com', 'sentry.io', 'logrocket.com', 'splunk.com', 'elastic.co', 'kibana.com', 'jenkins.io',
        'travis-ci.com', 'circleci.com', 'gitlab-ci.com', 'bitbucket.org', 'jira.com', 'confluence.com', 'trello.com',
        'asana.com', 'monday.com', 'clickup.com', 'notion.so', 'linear.app', 'basecamp.com'
    ],
    'Tasarım': [
        'figma.com', 'adobe.com', 'canva.com', 'behance.net', 'dribbble.com', 'pinterest.com', 'unsplash.com',
        'pexels.com', 'pixabay.com', 'freepik.com', 'shutterstock.com', 'istockphoto.com', 'gettyimages.com',
        'flaticon.com', 'fontawesome.com', 'iconfinder.com', 'thenounproject.com', 'material.io', 'getbootstrap.com',
        'tailwindcss.com', 'chakra-ui.com', 'ant.design', 'mui.com', 'bulma.io', 'foundation.zurb.com',
        'webflow.com', 'wix.com', 'squarespace.com', 'wordpress.com', 'shopify.com', 'framer.com', 'invisionapp.com',
        'sketch.com', 'zeplin.io', 'marvelapp.com', 'balsamiq.com', 'axure.com', 'proto.io', 'uxpin.com',
        'hotjar.com', 'crazyegg.com', 'usertesting.com', 'optimizely.com', 'vwo.com', 'google.com/fonts',
        'awwwards.com', 'smashingmagazine.com', 'css-tricks.com', 'alistapart.com', 'webdesign.tutsplus.com',
        'sitepoint.com', 'designer-news.co', 'producthunt.com', 'indiehackers.com', 'landingfolio.com',
        'lapa.ninja', 'onepagelove.com', 'pages.xyz', 'godly.website', 'siteinspire.com', 'httpster.net',
        'type-scale.com', 'coolors.co', 'color.adobe.com', 'colors.co', 'paletton.com', 'colorhunt.co',
        'brandcolors.net', 'fontpair.co', 'fonts.adobe.com', 'dafont.com', '1001fonts.com', 'fontsquirrel.com',
        'myfonts.com', 'typography.com', 'linotype.com', 'monotype.com', 'creativemarket.com', 'envato.com',
        'themeforest.net', 'codecanyon.net', 'videohive.net', 'audiojungle.net', 'graphicriver.net', '3docean.net',
        'turbosquid.com', 'cgtrader.com', 'sketchfab.com', 'blender.org', 'autodesk.com', 'maxon.net',
        'cinema4d.com', 'houdini.com', 'zbrush.com', 'substance3d.com', 'unity.com', 'unrealengine.com'
    ],
    'Sağlık': [
        'e-nabiz.gov.tr', 'mhrs.gov.tr', 'saglik.gov.tr', 'medicalpark.com.tr', 'acibadem.com.tr',
        'memorial.com.tr', 'florence.com.tr', 'medicana.com.tr', 'mayoclinic.org', 'webmd.com',
        'healthline.com', 'nih.gov', 'cdc.gov', 'who.int', 'medscape.com', 'drugs.com',
        'pfizer.com', 'modernatx.com', 'astrazeneca.com', 'biontech.de', 'novartis.com'
    ],
    'Eğitim': [
        'wikipedia.org', 'turkiye.gov.tr', 'resmigazete.gov.tr', 'meb.gov.tr', 'yok.gov.tr', 'osym.gov.tr',
        'udemy.com', 'coursera.org', 'edx.org', 'khanacademy.org', 'pluralsight.com', 'udacity.com', 'codecademy.com',
        'skillshare.com', 'linkedin.com/learning', 'masterclass.com', 'futurelearn.com', 'canvas.instructure.com',
        'blackboard.com', 'moodle.org', 'google.com/classroom', 'quizlet.com', 'kahoot.com', 'duolingo.com',
        'babbel.com', 'rosetta-stone.com', 'busuu.com', 'memrise.com', 'lingoda.com', 'italki.com', 'preply.com',
        'cambly.com', 'open.edu', 'mit.edu', 'harvard.edu', 'stanford.edu', 'ox.ac.uk', 'cam.ac.uk', 'yale.edu',
        'princeton.edu', 'columbia.edu', 'caltech.edu', 'uchicago.edu', 'ucl.ac.uk', 'imperial.ac.uk', 'ethz.ch',
        'utoronto.ca', 'mcgill.ca', 'ubc.ca', 'unimelb.edu.au', 'sydney.edu.au', 'anu.edu.au', 'nus.edu.sg',
        'ntu.edu.sg', 'tsinghua.edu.cn', 'pku.edu.cn', 'u-tokyo.ac.jp', 'kyoto-u.ac.jp', 'snu.ac.kr', 'kaist.ac.kr',
        'hku.hk', 'ust.hk', 'metu.edu.tr', 'boun.edu.tr', 'itu.edu.tr', 'bilkent.edu.tr', 'koc.edu.tr',
        'sabanciuniv.edu', 'hacettepe.edu.tr', 'ankara.edu.tr', 'istanbul.edu.tr', 'gazi.edu.tr', 'ege.edu.tr',
        'deu.edu.tr', 'anadolu.edu.tr', 'atauni.edu.tr', 'akdeniz.edu.tr', 'cukurova.edu.tr', 'omu.edu.tr',
        'ktu.edu.tr', 'uludag.edu.tr', 'sakarya.edu.tr', 'kocaeli.edu.tr', 'marmara.edu.tr', 'yildiz.edu.tr',
        'msgsu.edu.tr', 'gsu.edu.tr', 'tedu.edu.tr', 'yasar.edu.tr', 'baskent.edu.tr', 'atilim.edu.tr',
        'cankaya.edu.tr', 'tobbetu.edu.tr', 'ozyegin.edu.tr', 'bahcesehir.edu.tr', 'yeditepe.edu.tr', 'bilgi.edu.tr',
        'beykent.edu.tr', 'aydin.edu.tr', 'medipol.edu.tr', 'gelisim.edu.tr', 'nisantasi.edu.tr', 'uskudar.edu.tr'
    ],
    'Haber': [
        'cnn.com', 'bbc.com', 'reuters.com', 'aljazeera.com', 'nytimes.com', 'washingtonpost.com', 'theguardian.com',
        'dailymail.co.uk', 'foxnews.com', 'nbcnews.com', 'abcnews.go.com', 'cbsnews.com', 'usatoday.com',
        'bloomberg.com', 'forbes.com', 'wsj.com', 'ft.com', 'economist.com', 'businessinsider.com', 'cnbc.com',
        'techcrunch.com', 'wired.com', 'theverge.com', 'engadget.com', 'gizmodo.com', 'mashable.com', 'arstechnica.com',
        'venturebeat.com', 'recode.net', 'polygon.com', 'kotaku.com', 'ign.com', 'gamespot.com', 'pcgamer.com',
        'eurogamer.net', 'hurriyet.com.tr', 'milliyet.com.tr', 'sozcu.com.tr', 'sabah.com.tr', 'haberturk.com',
        'ntv.com.tr', 'cnnturk.com', 'trthaber.com', 'aa.com.tr', 'dha.com.tr', 'iha.com.tr', 'cumhuriyet.com.tr',
        'birgun.net', 'evrensel.net', 'gazeteduvar.com.tr', 't24.com.tr', 'diken.com.tr', 'bianet.org', 'odatv4.com',
        'ensonhaber.com', 'internethaber.com', 'haber7.com', 'yeniakit.com.tr', 'turkiyegazetesi.com.tr',
        'aksam.com.tr', 'karar.com', 'yenisafak.com', 'milligazete.com.tr', 'aydinlik.com.tr', 'sol.org.tr',
        'memurlar.net', 'kamudanhaber.net', 'kamupersoneli.net', 'finansgundem.com', 'borsagundem.com',
        'dunya.com', 'uzmanpara.milliyet.com.tr', 'bigpara.hurriyet.com.tr', 'paragaranti.com', 'doviz.com',
        'altin.in', 'paracevirici.com', 'xe.com', 'tradingview.com', 'investing.com', 'marketwatch.com',
        'seekingalpha.com', 'fool.com', 'morningstar.com', 'barrons.com', 'kiplinger.com', 'money.cnn.com'
    ],
    'Eğlence': [
        'youtube.com', 'netflix.com', 'twitch.tv', 'tiktok.com', 'disneyplus.com', 'hulu.com', 'hbomax.com',
        'primevideo.com', 'spotify.com', 'applemusic.com', 'soundcloud.com', 'bandcamp.com', 'mixcloud.com',
        'last.fm', 'genius.com', 'azlyrics.com', 'imdb.com', 'rottentomatoes.com', 'metacritic.com', 'letterboxd.com',
        'themoviedb.org', 'fandangonow.com', 'vudu.com', 'plex.tv', 'kodi.tv', 'steamcommunity.com', 'roblox.com',
        'minecraft.net', 'fortnite.com', 'leagueoflegends.com', 'dota2.com', 'csgo.com', 'pubg.com', 'overwatch.com',
        'valorant.com', 'callofduty.com', 'fifa.com', 'nba.com', 'nfl.com', 'mlb.com', 'nhl.com', 'uefa.com',
        'fifa.com', 'formula1.com', 'motogp.com', 'wwe.com', 'ufc.com', 'espn.com', 'bleacherreport.com',
        'cbssports.com', 'nbcsports.com', 'skysports.com', 'eurosport.com', 'goal.com', 'transfermarkt.com',
        'mackolik.com', 'sporx.com', 'fotomac.com.tr', 'fanatik.com.tr', 'aspor.com.tr', 'trtspor.com.tr',
        'beinsports.com.tr', 'ssportplus.com', 'exxen.com', 'blutv.com', 'puhutv.com', 'gain.tv', 'todtv.com.tr',
        'filmbox.com', 'mubi.com', 'crunchyroll.com', 'funimation.com', 'webtoon.com', 'tapas.io', 'wattpad.com',
        'goodreads.com', 'audible.com', 'storytel.com', 'scribd.com', 'kindle.com', 'kobo.com', 'nook.com',
        'bookdepository.com', 'abebooks.com', 'thriftbooks.com', 'books.google.com', 'gutenberg.org', 'archive.org',
        'librivox.org', 'openlibrary.org', 'worldcat.org', 'loc.gov', 'bl.uk', 'bnf.fr', 'dnb.de', 'mk.gov.tr'
    ],
    'Alışveriş': [
        'amazon.com', 'ebay.com', 'walmart.com', 'target.com', 'bestbuy.com', 'costco.com', 'homedepot.com',
        'lowes.com', 'ikea.com', 'wayfair.com', 'overstock.com', 'etsy.com', 'aliexpress.com', 'alibaba.com',
        'dhgate.com', 'banggood.com', 'gearbest.com', 'wish.com', 'shein.com', 'zara.com', 'hm.com', 'uniqlo.com',
        'asos.com', 'boohoo.com', 'prettylittlething.com', 'fashionnova.com', 'nike.com', 'adidas.com', 'puma.com',
        'underarmour.com', 'reebok.com', 'newbalance.com', 'vans.com', 'converse.com', 'crocs.com', 'birkenstock.com',
        'gucci.com', 'louisvuitton.com', 'chanel.com', 'hermes.com', 'prada.com', 'dior.com', 'versace.com',
        'burberry.com', 'armani.com', 'dolcegabbana.com', 'fendi.com', 'balenciaga.com', 'saintlaurent.com',
        'givenchy.com', 'valentino.com', 'alexandermcqueen.com', 'bottegaveneta.com', 'loewe.com', 'celine.com',
        'hepsiburada.com', 'trendyol.com', 'n11.com', 'gittigidiyor.com', 'ciceksepeti.com', 'amazon.com.tr',
        'morhipo.com', 'boyner.com.tr', 'lcwaikiki.com', 'defacto.com.tr', 'koton.com', 'mavi.com', 'colins.com.tr',
        'ltbjeans.com', 'loft.com.tr', 'sarar.com', 'kiğili.com', 'altinyildizclassics.com', 'network.com.tr',
        'beymen.com', 'vakko.com', 'desa.com.tr', 'derimod.com.tr', 'flo.com.tr', 'instreet.com.tr', 'ayakkabidunyasi.com.tr',
        'teknosa.com', 'vatanbilgisayar.com', 'mediamarkt.com.tr', 'itopya.com', 'gamegaraj.com', 'incehesap.com',
        'sinerji.gen.tr', 'gaming.gen.tr', 'migros.com.tr', 'carrefoursa.com', 'a101.com.tr', 'bim.com.tr',
        'sokmarket.com.tr', 'getir.com', 'yemeksepeti.com', 'istegelsin.com', 'tazedirekt.com', 'macrocenter.com.tr'
    ],
    'Seyahat': [
        'booking.com', 'airbnb.com', 'expedia.com', 'tripadvisor.com', 'agoda.com', 'hotels.com', 'kayak.com',
        'skyscanner.com', 'momondo.com', 'priceline.com', 'travelocity.com', 'orbitz.com', 'hotwire.com', 'cheapflights.com',
        'studentuniverse.com', 'hostelworld.com', 'couchsurfing.com', 'vrbo.com', 'homeaway.com', 'flipkey.com',
        'trivago.com', 'trip.com', 'ctrip.com', 'makemytrip.com', 'cleartrip.com', 'yatra.com', 'goibibo.com',
        'ixigo.com', 'redbus.in', 'uber.com', 'lyft.com', 'grab.com', 'gojek.com', 'didi.com', 'cabify.com',
        'careem.com', 'ola.cabs', 'gett.com', 'bolt.eu', 'free-now.com', 'blablacar.com', 'turo.com', 'getaround.com',
        'zipcar.com', 'enterprise.com', 'hertz.com', 'avis.com', 'budget.com', 'alamo.com', 'nationalcar.com',
        'sixt.com', 'europcar.com', 'dollar.com', 'thrifty.com', 'paylesscar.com', 'ace.com', 'foxrentacar.com',
        'thy.com', 'pegasus.com.tr', 'sunexpress.com', 'anadolujet.com', 'corendonairlines.com', 'lufthansa.com',
        'airfrance.com', 'klm.com', 'britishairways.com', 'emirates.com', 'qatarairways.com', 'etihad.com',
        'singaporeair.com', 'cathaypacific.com', 'ana.co.jp', 'jal.co.jp', 'koreanair.com', 'delta.com',
        'united.com', 'aa.com', 'southwest.com', 'jetblue.com', 'alaskaair.com', 'spirit.com', 'frontier.com',
        'etstur.com', 'jollytur.com', 'tatilbudur.com', 'touristica.com.tr', 'setur.com.tr', 'coraltravel.com.tr',
        'prontotour.com', 'cafetur.com', 'biletall.com', 'obilet.com', 'enuygun.com', 'turna.com', 'bilet.com'
    ],
    'Sosyal Medya': [
        'facebook.com', 'instagram.com', 'twitter.com', 'linkedin.com', 'snapchat.com', 'tiktok.com', 'pinterest.com',
        'reddit.com', 'tumblr.com', 'flickr.com', 'quora.com', 'discord.com', 'slack.com', 'whatsapp.com',
        'telegram.org', 'signal.org', 'viber.com', 'wechat.com', 'line.me', 'kakaotalk.com', 'skype.com',
        'zoom.us', 'teams.microsoft.com', 'meet.google.com', 'clubhouse.com', 'medium.com', 'substack.com',
        'patreon.com', 'onlyfans.com', 'twitch.tv', 'youtube.com', 'vimeo.com', 'dailymotion.com', 'metacafe.com',
        'veoh.com', '9gag.com', 'imgur.com', 'giphy.com', 'tenor.com', 'deviantart.com', 'artstation.com',
        'behance.net', 'dribbble.com', '500px.com', 'vk.com', 'ok.ru', 'weibo.com', 'douyin.com', 'bilibili.com',
        'zhihu.com', 'xiaohongshu.com', 'qzone.qq.com', 'tieba.baidu.com', 'xing.com', 'renren.com', 'taringa.net',
        'hi5.com', 'myspace.com', 'friendster.com', 'orkut.com', 'googleplus.com', 'vine.co', 'periscope.tv',
        'meerkat.com', 'swarm.com', 'foursquare.com', 'yelp.com', 'tripadvisor.com', 'zomato.com', 'untappd.com',
        'goodreads.com', 'letterboxd.com', 'strava.com', 'runkeeper.com', 'fitbit.com', 'myfitnesspal.com',
        'endomondo.com', 'mapmyrun.com', 'runtastic.com', 'nikeplus.com', 'garmin.com', 'suunto.com', 'polar.com',
        'waze.com', 'google.com/maps', 'apple.com/maps', 'here.com', 'openstreetmap.org', 'wikimapia.org', 'yandex.com/maps'
    ]
};

async function massiveSeed() {
    await initDatabase();

    console.log('🌱 KGI: Injecting massive data...');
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
                    // Cleaner domain if needed
                    const d = domain.replace('https://', '').replace('http://', '').replace('www.', '');
                    stmt.run(d, cat, 'Popular');
                    total++;
                } catch (e) { }
            }
        }
    })();

    console.log(`✅ KGI Massive Seed Complete: ${total} domains injected!`);
}

massiveSeed();
