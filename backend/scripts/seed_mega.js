const { initDatabase, dbWrapper } = require('../config/db');

console.log('🌍 KGI: MEGA Seeding (1000+ New Domains)...');

// Categories map
const categories = {
    'Yazılım': [
        'apache.org', 'nginx.com', 'ubuntu.com', 'debian.org', 'redhat.com', 'suse.com', 'centos.org', 'archlinux.org',
        'freebsd.org', 'gentoo.org', 'fedora.org', 'linuxmint.com', 'manjaro.org', 'elementary.io', 'kali.org',
        'raspberrypi.org', 'arduino.cc', 'python.org', 'pypi.org', 'anaconda.com', 'jupyter.org', 'pandas.pydata.org',
        'numpy.org', 'scipy.org', 'matplotlib.org', 'tensorflow.org', 'pytorch.org', 'keras.io', 'scikit-learn.org',
        'opencv.org', 'nltk.org', 'spacy.io', 'huggingface.co', 'openai.com', 'deepmind.com', 'anthropic.com',
        'stability.ai', 'midjourney.com', 'jasper.ai', 'copy.ai', 'writesonic.com', 'notion.ai', 'wandb.ai',
        'replicate.com', 'banana.dev', 'modal.com', 'railway.app', 'fly.io', 'render.com', 'netlify.com', 'vercel.com',
        'heroku.com', 'digitalocean.com', 'linode.com', 'vultr.com', 'hetzner.com', 'ovh.com', 'bluehost.com',
        'hostgator.com', 'godaddy.com', 'namecheap.com', 'domain.com', 'cloudflare.com', 'fastly.com', 'akamai.com',
        'datadoghq.com', 'newrelic.com', 'sentry.io', 'logrocket.com', 'splunk.com', 'elastic.co', 'kibana.com',
        'grafana.com', 'prometheus.io', 'influxdata.com', 'pagerduty.com', 'opsgenie.com', 'statuspage.io',
        'jira.com', 'confluence.com', 'bitbucket.org', 'gitlab.com', 'github.com', 'sourceforge.net', 'launchpad.net',
        'circleci.com', 'travis-ci.com', 'jenkins.io', 'teamcity.com', 'bamboo.com', 'sonarqube.org', 'snyk.io',
        'checkmarx.com', 'veracode.com', 'fortify.com', 'owasp.org', 'kali.org', 'metasploit.com', 'wireshark.org',
        'nmap.org', 'burpsuite.com', 'postman.com', 'insomnia.rest', 'swagger.io', 'graphql.org', 'apollo.com',
        'hasura.io', 'prisma.io', 'sequelize.org', 'typeorm.io', 'mongoosejs.com', 'knexjs.org', 'objection.js',
        'socket.io', 'websockets.org', 'webrtc.org', 'electronjs.org', 'tauri.app', 'reactnative.dev', 'flutter.dev',
        'ionicframework.com', 'xamarin.com', 'unity.com', 'unrealengine.com', 'godotengine.org', 'construct.net',
        'gamemaker.io', 'defold.com', 'phaser.io', 'threejs.org', 'babylonjs.com', 'aframe.io', 'pixijs.com'
    ],
    'Finans': [
        'ubs.com', 'credit-suisse.com', 'deutsche-bank.com', 'commerzbank.de', 'bnpparibas.com', 'societegenerale.com',
        'credit-agricole.com', 'santander.com', 'bbva.com', 'caixabank.com', 'intesa.it', 'unicredit.eu', 'ing.com',
        'abnamro.com', 'rabobank.com', 'nordea.com', 'danskebank.com', 'swedbank.com', 'handelsbanken.com',
        'seb.se', 'dnb.no', 'barclays.co.uk', 'lloydsbank.com', 'natwest.com', 'rbs.co.uk', 'hsbc.com',
        'standardchartered.com', 'sc.com', 'ocbc.com', 'dbs.com', 'uob.com.sg', 'mizuho-fg.co.jp', 'smbc.co.jp',
        'mufg.jp', 'nomura.com', 'icbc.com.cn', 'boc.cn', 'ccb.com', 'abchina.com', 'commbank.com.au', 'westpac.com.au',
        'anz.com', 'nab.com.au', 'rbc.com', 'td.com', 'scotiabank.com', 'bmo.com', 'cibc.com', 'jpmorgan.com',
        'goldmansachs.com', 'morganstanley.com', 'citi.com', 'wellsfargo.com', 'bankofamerica.com', 'usbank.com',
        'pnc.com', 'capitalone.com', 'truist.com', 'schwab.com', 'fidelity.com', 'vanguard.com', 'blackrock.com',
        'statestreet.com', 'pimco.com', 'bridgewater.com', 'aqr.com', 'two-sigma.com', 'renaissancetechnologies.com',
        'citadel.com', 'millenniumgp.com', 'point72.com', 'exodus.com', 'ledger.com', 'trezor.io', 'metamask.io',
        'trustwallet.com', 'myetherwallet.com', 'etherscan.io', 'bscscan.com', 'tronscan.org', 'solscan.io',
        'defillama.com', 'dappradar.com', 'opensea.io', 'rarible.com', 'superrare.com', 'foundation.app', 'looksrare.org',
        'magicheden.io', 'uniswap.org', 'pancakeswap.finance', 'sushi.com', 'curve.fi', 'aave.com', 'compound.finance',
        'makerdao.com', 'yearn.finance', 'balancer.fi', 'synthetix.io', '1inch.io', 'dybx.org', 'loopring.org'
    ],
    'Eğlence': [
        'ea.com', 'ubisoft.com', 'activision.com', 'blizzard.com', 'take2games.com', 'rockstargames.com', '2k.com',
        'nintendo.com', 'playstation.com', 'xbox.com', 'sega.com', 'capcom.com', 'konami.com', 'bandainamcoent.com',
        'square-enix.com', 'riotgames.com', 'epicgames.com', 'valve.com', 'steampowered.com', 'gog.com', 'itch.io',
        'humblebundle.com', 'greenmangaming.com', 'fanatical.com', 'indiegala.com', 'gamersgate.com', 'cdkeys.com',
        'eneba.com', 'kinguin.net', 'g2a.com', 'instant-gaming.com', 'mmoga.com', 'gamestop.com', 'bestbuy.com',
        'game.co.uk', 'ign.com', 'gamespot.com', 'kotaku.com', 'polygon.com', 'pcgamer.com', 'eurogamer.net',
        'rockpapershotgun.com', 'destructoid.com', 'gameinformer.com', 'pocketgamer.com', 'toucharcade.com',
        'metacritic.com', 'opencritic.com', 'howlongtobeat.com', 'igdb.com', 'mobygames.com', 'giantbomb.com',
        'twitch.tv', 'youtube.com/gaming', 'facebook.com/gaming', 'trovo.live', 'dlive.tv', 'nimo.tv',
        'discord.com', 'teamspeak.com', 'mumble.info', 'ventrilo.com', 'raidcall.com', 'curseforge.com', 'nexusmods.com',
        'moddb.com', 'planetminecraft.com', 'minecraftforum.net', 'wowhead.com', 'mmo-champion.com', 'icy-veins.com',
        'raider.io', 'warcraftlogs.com', 'op.gg', 'u.gg', 'blitz.gg', 'mobalytics.gg', 'tracker.gg', 'dotabuff.com'
    ],
    'Alışveriş': [
        'walmart.com', 'target.com', 'costco.com', 'bestbuy.com', 'homedepot.com', 'lowes.com', 'ikea.com',
        'wayfair.com', 'overstock.com', 'macys.com', 'nordstrom.com', 'kohls.com', 'jcpenney.com', 'sears.com',
        'bloomingdales.com', 'saksfifthavenue.com', 'neimanmarcus.com', 'gap.com', 'oldnavy.com', 'bananarepublic.com',
        'abercrombie.com', 'hollisterco.com', 'americaneagle.com', 'urbanoutfitters.com', 'anthropologie.com',
        'freepeople.com', 'zara.com', 'hm.com', 'uniqlo.com', 'asos.com', 'boohoo.com', 'missguided.com',
        'prettylittlething.com', 'nastygal.com', 'shein.com', 'romwe.com', 'zaful.com', 'rosegal.com', 'lightinthebox.com',
        'dx.com', 'geekbuying.com', 'tomtop.com', 'cafago.com', 'focalprice.com', 'tinydeal.com', 'chinavasion.com',
        'sephora.com', 'ulta.com', 'maccosmetics.com', 'nyxcosmetics.com', 'maybelline.com', 'loreal.com',
        'estee-lauder.com', 'clinique.com', 'lancome.com', 'dior.com', 'chanel.com', 'ysl.com', 'givenchy.com',
        'guerlain.com', 'clarins.com', 'shiseido.com', 'kiehls.com', 'origins.com', 'aveda.com', 'bumbleandbumble.com',
        'lush.com', 'bodyshop.com', 'bathandbodyworks.com', 'victoriassecret.com', 'calvinklein.com', 'tommy.com',
        'ralphlauren.com', 'lacoste.com', 'fredperry.com', 'hugoboss.com', 'armani.com', 'versace.com', 'gucci.com',
        'prada.com', 'dolcegabbana.com', 'fendi.com', 'balenciaga.com', 'burberry.com', 'hermes.com', 'louisvuitton.com'
    ],
    'Eğitim': [
        'edx.org', 'coursera.org', 'udacity.com', 'udemy.com', 'pluralsight.com', 'linkedin.com/learning',
        'skillshare.com', 'khanacademy.org', 'codecademy.com', 'datacamp.com', 'dataquest.io', 'freecodecamp.org',
        'theodinproject.com', 'scrimba.com', 'egghead.io', 'frontendmasters.com', 'laracasts.com', 'gorails.com',
        'driftingruby.com', 'railscasts.com', 'codewars.com', 'leetcode.com', 'hackerrank.com', 'topcoder.com',
        'codechef.com', 'projecteuler.net', 'exercism.io', 'adventofcode.com', 'kaggle.com', 'drivenodata.org',
        'innocentive.com', 'quirky.com', 'startupschool.org', 'ycombinator.com', 'techstars.com', '500.co',
        'plugandplaytechcenter.com', 'masschallenge.org', 'sosv.com', 'antler.co', 'entrepreneurfirst.org.uk',
        'founderinstitute.fi', 'stanford.edu', 'mit.edu', 'harvard.edu', 'ox.ac.uk', 'cam.ac.uk', 'caltech.edu',
        'princeton.edu', 'yale.edu', 'columbia.edu', 'uchicago.edu', 'upenn.edu', 'cornell.edu', 'jhu.edu',
        'ucl.ac.uk', 'imperial.ac.uk', 'ethz.ch', 'epfl.ch', 'nus.edu.sg', 'ntu.edu.sg', 'tsinghua.edu.cn',
        'pku.edu.cn', 'u-tokyo.ac.jp', 'kyoto-u.ac.jp', 'snu.ac.kr', 'kaist.ac.kr', 'hku.hk', 'ust.hk',
        'unimelb.edu.au', 'sydney.edu.au', 'anu.edu.au', 'utoronto.ca', 'mcgill.ca', 'ubc.ca', 'lmu.de', 'tum.de',
        'heidelberg.de', 'hu-berlin.de', 'fu-berlin.de', 'uni-bonn.de', 'uni-freiburg.de', 'uni-goettingen.de',
        'uni-tuebingen.de', 'uni-hamburg.de', 'uni-koeln.de', 'kit.edu', 'rwth-aachen.de', 'tu-berlin.de'
    ]
};

async function seedMega() {
    await initDatabase();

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
                    stmt.run(d, cat, 'Global Giant');
                    total++;
                } catch (e) { }
            }
        }
    })();
    console.log(`✅ MEGA Seed Complete: ${total} global domains added.`);
}

seedMega();
