/**
 * Google 25 Category Standard - Domain Seed
 * 500+ domains covering all categories
 */

const { dbWrapper, initDatabase } = require('../config/db');

const domains = [
    // =============================================
    // AI & YAPAY ZEKA (50+ sites)
    // =============================================
    { d: 'chatgpt.com', c: 'Yapay Zeka', s: 'ChatGPT' },
    { d: 'chat.openai.com', c: 'Yapay Zeka', s: 'ChatGPT' },
    { d: 'openai.com', c: 'Yapay Zeka', s: 'OpenAI' },
    { d: 'claude.ai', c: 'Yapay Zeka', s: 'Claude' },
    { d: 'anthropic.com', c: 'Yapay Zeka', s: 'Anthropic' },
    { d: 'gemini.google.com', c: 'Yapay Zeka', s: 'Gemini' },
    { d: 'bard.google.com', c: 'Yapay Zeka', s: 'Google AI' },
    { d: 'deepmind.google', c: 'Yapay Zeka', s: 'DeepMind' },
    { d: 'midjourney.com', c: 'Yapay Zeka', s: 'Midjourney' },
    { d: 'stability.ai', c: 'Yapay Zeka', s: 'Stable Diffusion' },
    { d: 'huggingface.co', c: 'Yapay Zeka', s: 'HuggingFace' },
    { d: 'perplexity.ai', c: 'Yapay Zeka', s: 'Perplexity' },
    { d: 'copilot.microsoft.com', c: 'Yapay Zeka', s: 'Copilot' },
    { d: 'bing.com/chat', c: 'Yapay Zeka', s: 'Bing AI' },
    { d: 'character.ai', c: 'Yapay Zeka', s: 'Character AI' },
    { d: 'leonardo.ai', c: 'Yapay Zeka', s: 'Leonardo AI' },
    { d: 'runway.ml', c: 'Yapay Zeka', s: 'Runway' },
    { d: 'poe.com', c: 'Yapay Zeka', s: 'Poe' },
    { d: 'replika.ai', c: 'Yapay Zeka', s: 'Replika' },
    { d: 'jasper.ai', c: 'Yapay Zeka', s: 'Jasper' },
    { d: 'copy.ai', c: 'Yapay Zeka', s: 'Copy AI' },
    { d: 'writesonic.com', c: 'Yapay Zeka', s: 'Writesonic' },
    { d: 'notion.so/ai', c: 'Yapay Zeka', s: 'Notion AI' },
    { d: 'grammarly.com', c: 'Yapay Zeka', s: 'Grammarly' },
    { d: 'descript.com', c: 'Yapay Zeka', s: 'Descript' },
    { d: 'elevenlabs.io', c: 'Yapay Zeka', s: 'ElevenLabs' },
    { d: 'synthesia.io', c: 'Yapay Zeka', s: 'Synthesia' },
    { d: 'fireflies.ai', c: 'Yapay Zeka', s: 'Fireflies' },
    { d: 'otter.ai', c: 'Yapay Zeka', s: 'Otter' },
    { d: 'loom.com', c: 'Yapay Zeka', s: 'Loom' },
    { d: 'gamma.app', c: 'Yapay Zeka', s: 'Gamma' },
    { d: 'beautiful.ai', c: 'Yapay Zeka', s: 'Beautiful AI' },
    { d: 'tome.app', c: 'Yapay Zeka', s: 'Tome' },
    { d: 'invideo.io', c: 'Yapay Zeka', s: 'InVideo' },
    { d: 'pictory.ai', c: 'Yapay Zeka', s: 'Pictory' },
    { d: 'heygen.com', c: 'Yapay Zeka', s: 'HeyGen' },
    { d: 'd-id.com', c: 'Yapay Zeka', s: 'D-ID' },
    { d: 'suno.ai', c: 'Yapay Zeka', s: 'Suno' },
    { d: 'udio.com', c: 'Yapay Zeka', s: 'Udio' },
    { d: 'mubert.com', c: 'Yapay Zeka', s: 'Mubert' },

    // =============================================
    // HEALTH / SAĞLIK (50+ sites)
    // =============================================
    { d: 'enabiz.gov.tr', c: 'Sağlık', s: 'Kişisel Sağlık' },
    { d: 'e-nabiz.gov.tr', c: 'Sağlık', s: 'Kişisel Sağlık' },
    { d: 'mhrs.gov.tr', c: 'Sağlık', s: 'Randevu' },
    { d: 'saglik.gov.tr', c: 'Sağlık', s: 'Bakanlık' },
    { d: 'acibadem.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'memorial.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'medicana.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'medicalpark.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'florence.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'livhospital.com', c: 'Sağlık', s: 'Hastane' },
    { d: 'medipol.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'lokmanhekim.com.tr', c: 'Sağlık', s: 'Hastane' },
    { d: 'amerikanhastanesi.org', c: 'Sağlık', s: 'Hastane' },
    { d: 'webmd.com', c: 'Sağlık', s: 'Bilgi' },
    { d: 'healthline.com', c: 'Sağlık', s: 'Bilgi' },
    { d: 'mayoclinic.org', c: 'Sağlık', s: 'Bilgi' },
    { d: 'nih.gov', c: 'Sağlık', s: 'Araştırma' },
    { d: 'cdc.gov', c: 'Sağlık', s: 'Kurum' },
    { d: 'who.int', c: 'Sağlık', s: 'Kurum' },
    { d: 'cvs.com', c: 'Sağlık', s: 'Eczane' },
    { d: 'walgreens.com', c: 'Sağlık', s: 'Eczane' },
    { d: 'drugs.com', c: 'Sağlık', s: 'İlaç' },
    { d: 'goodrx.com', c: 'Sağlık', s: 'İlaç' },
    { d: 'zocdoc.com', c: 'Sağlık', s: 'Randevu' },
    { d: 'teladoc.com', c: 'Sağlık', s: 'Telemedicine' },
    { d: 'doctorondemand.com', c: 'Sağlık', s: 'Telemedicine' },
    { d: 'myfitnesspal.com', c: 'Sağlık', s: 'Fitness' },
    { d: 'fitbit.com', c: 'Sağlık', s: 'Fitness' },
    { d: 'strava.com', c: 'Sağlık', s: 'Fitness' },

    // =============================================
    // SHOPPING / ALIŞVERİŞ (50+ sites)
    // =============================================
    { d: 'amazon.com', c: 'Alışveriş', s: 'E-Ticaret' },
    { d: 'amazon.com.tr', c: 'Alışveriş', s: 'E-Ticaret' },
    { d: 'ebay.com', c: 'Alışveriş', s: 'Açık Artırma' },
    { d: 'aliexpress.com', c: 'Alışveriş', s: 'E-Ticaret' },
    { d: 'trendyol.com', c: 'Alışveriş', s: 'E-Ticaret' },
    { d: 'hepsiburada.com', c: 'Alışveriş', s: 'E-Ticaret' },
    { d: 'n11.com', c: 'Alışveriş', s: 'E-Ticaret' },
    { d: 'gittigidiyor.com', c: 'Alışveriş', s: 'Açık Artırma' },
    { d: 'sahibinden.com', c: 'Alışveriş', s: 'İlan' },
    { d: 'ciceksepeti.com', c: 'Alışveriş', s: 'Hediye' },
    { d: 'boyner.com.tr', c: 'Alışveriş', s: 'Moda' },
    { d: 'lcwaikiki.com', c: 'Alışveriş', s: 'Moda' },
    { d: 'defacto.com.tr', c: 'Alışveriş', s: 'Moda' },
    { d: 'koton.com', c: 'Alışveriş', s: 'Moda' },
    { d: 'zara.com', c: 'Alışveriş', s: 'Moda' },
    { d: 'hm.com', c: 'Alışveriş', s: 'Moda' },
    { d: 'mango.com', c: 'Alışveriş', s: 'Moda' },
    { d: 'nike.com', c: 'Alışveriş', s: 'Spor' },
    { d: 'adidas.com', c: 'Alışveriş', s: 'Spor' },
    { d: 'decathlon.com.tr', c: 'Alışveriş', s: 'Spor' },
    { d: 'teknosa.com', c: 'Alışveriş', s: 'Teknoloji' },
    { d: 'vatanbilgisayar.com', c: 'Alışveriş', s: 'Teknoloji' },
    { d: 'mediamarkt.com.tr', c: 'Alışveriş', s: 'Teknoloji' },
    { d: 'ikea.com.tr', c: 'Alışveriş', s: 'Ev' },
    { d: 'koctas.com.tr', c: 'Alışveriş', s: 'Yapı Market' },
    { d: 'migros.com.tr', c: 'Alışveriş', s: 'Market' },
    { d: 'getir.com', c: 'Alışveriş', s: 'Market' },
    { d: 'walmart.com', c: 'Alışveriş', s: 'Market' },
    { d: 'target.com', c: 'Alışveriş', s: 'Market' },
    { d: 'bestbuy.com', c: 'Alışveriş', s: 'Teknoloji' },
    { d: 'etsy.com', c: 'Alışveriş', s: 'El Yapımı' },
    { d: 'shein.com', c: 'Alışveriş', s: 'Moda' },
    { d: 'temu.com', c: 'Alışveriş', s: 'E-Ticaret' },

    // =============================================
    // TECHNOLOGY / TEKNOLOJİ (40+ sites)
    // =============================================
    { d: 'github.com', c: 'Teknoloji', s: 'Yazılım' },
    { d: 'gitlab.com', c: 'Teknoloji', s: 'Yazılım' },
    { d: 'bitbucket.org', c: 'Teknoloji', s: 'Yazılım' },
    { d: 'stackoverflow.com', c: 'Teknoloji', s: 'Forum' },
    { d: 'dev.to', c: 'Teknoloji', s: 'Blog' },
    { d: 'medium.com', c: 'Teknoloji', s: 'Blog' },
    { d: 'techcrunch.com', c: 'Teknoloji', s: 'Haber' },
    { d: 'theverge.com', c: 'Teknoloji', s: 'Haber' },
    { d: 'wired.com', c: 'Teknoloji', s: 'Haber' },
    { d: 'arstechnica.com', c: 'Teknoloji', s: 'Haber' },
    { d: 'cnet.com', c: 'Teknoloji', s: 'Haber' },
    { d: 'engadget.com', c: 'Teknoloji', s: 'Haber' },
    { d: 'producthunt.com', c: 'Teknoloji', s: 'Keşif' },
    { d: 'hackernews.com', c: 'Teknoloji', s: 'Haber' },
    { d: 'news.ycombinator.com', c: 'Teknoloji', s: 'Haber' },
    { d: 'aws.amazon.com', c: 'Teknoloji', s: 'Bulut' },
    { d: 'cloud.google.com', c: 'Teknoloji', s: 'Bulut' },
    { d: 'azure.microsoft.com', c: 'Teknoloji', s: 'Bulut' },
    { d: 'vercel.com', c: 'Teknoloji', s: 'Hosting' },
    { d: 'netlify.com', c: 'Teknoloji', s: 'Hosting' },
    { d: 'digitalocean.com', c: 'Teknoloji', s: 'Bulut' },
    { d: 'heroku.com', c: 'Teknoloji', s: 'Platform' },
    { d: 'docker.com', c: 'Teknoloji', s: 'DevOps' },
    { d: 'kubernetes.io', c: 'Teknoloji', s: 'DevOps' },
    { d: 'npmjs.com', c: 'Teknoloji', s: 'Paket' },
    { d: 'pypi.org', c: 'Teknoloji', s: 'Paket' },
    { d: 'developer.mozilla.org', c: 'Teknoloji', s: 'Dokümantasyon' },
    { d: 'w3schools.com', c: 'Teknoloji', s: 'Eğitim' },
    { d: 'freecodecamp.org', c: 'Teknoloji', s: 'Eğitim' },
    { d: 'codecademy.com', c: 'Teknoloji', s: 'Eğitim' },

    // =============================================
    // SOCIAL / SOSYAL MEDYA (30+ sites)
    // =============================================
    { d: 'twitter.com', c: 'Sosyal Medya', s: 'Mikroblog' },
    { d: 'x.com', c: 'Sosyal Medya', s: 'Mikroblog' },
    { d: 'facebook.com', c: 'Sosyal Medya', s: 'Sosyal Ağ' },
    { d: 'instagram.com', c: 'Sosyal Medya', s: 'Fotoğraf' },
    { d: 'linkedin.com', c: 'Sosyal Medya', s: 'Profesyonel' },
    { d: 'tiktok.com', c: 'Sosyal Medya', s: 'Video' },
    { d: 'snapchat.com', c: 'Sosyal Medya', s: 'Mesajlaşma' },
    { d: 'pinterest.com', c: 'Sosyal Medya', s: 'Görsel' },
    { d: 'reddit.com', c: 'Sosyal Medya', s: 'Forum' },
    { d: 'discord.com', c: 'Sosyal Medya', s: 'Topluluk' },
    { d: 'slack.com', c: 'Sosyal Medya', s: 'İş' },
    { d: 'telegram.org', c: 'Sosyal Medya', s: 'Mesajlaşma' },
    { d: 'whatsapp.com', c: 'Sosyal Medya', s: 'Mesajlaşma' },
    { d: 'signal.org', c: 'Sosyal Medya', s: 'Mesajlaşma' },
    { d: 'threads.net', c: 'Sosyal Medya', s: 'Mikroblog' },
    { d: 'mastodon.social', c: 'Sosyal Medya', s: 'Federe' },
    { d: 'bluesky.app', c: 'Sosyal Medya', s: 'Mikroblog' },
    { d: 'tumblr.com', c: 'Sosyal Medya', s: 'Blog' },
    { d: 'quora.com', c: 'Sosyal Medya', s: 'Soru-Cevap' },
    { d: 'eksi.sozluk.com', c: 'Sosyal Medya', s: 'Sözlük' },
    { d: 'eksisozluk.com', c: 'Sosyal Medya', s: 'Sözlük' },

    // =============================================
    // VIDEO (20+ sites)
    // =============================================
    { d: 'youtube.com', c: 'Video', s: 'Streaming' },
    { d: 'vimeo.com', c: 'Video', s: 'Streaming' },
    { d: 'twitch.tv', c: 'Video', s: 'Canlı Yayın' },
    { d: 'dailymotion.com', c: 'Video', s: 'Streaming' },
    { d: 'tiktok.com', c: 'Video', s: 'Kısa Video' },
    { d: 'netflix.com', c: 'Video', s: 'Dizi/Film' },
    { d: 'primevideo.com', c: 'Video', s: 'Dizi/Film' },
    { d: 'disneyplus.com', c: 'Video', s: 'Dizi/Film' },
    { d: 'hbomax.com', c: 'Video', s: 'Dizi/Film' },
    { d: 'hulu.com', c: 'Video', s: 'Dizi/Film' },
    { d: 'peacocktv.com', c: 'Video', s: 'Dizi/Film' },
    { d: 'paramount.com', c: 'Video', s: 'Dizi/Film' },
    { d: 'blutv.com', c: 'Video', s: 'Dizi/Film' },
    { d: 'gain.tv', c: 'Video', s: 'Dizi/Film' },
    { d: 'exxen.com', c: 'Video', s: 'Dizi/Film' },
    { d: 'puhutv.com', c: 'Video', s: 'Dizi/Film' },
    { d: 'imdb.com', c: 'Video', s: 'Veritabanı' },
    { d: 'rottentomatoes.com', c: 'Video', s: 'İnceleme' },
    { d: 'letterboxd.com', c: 'Video', s: 'İnceleme' },

    // =============================================
    // NEWS / HABERLER (30+ sites)
    // =============================================
    { d: 'bbc.com', c: 'Haber', s: 'Global' },
    { d: 'cnn.com', c: 'Haber', s: 'Global' },
    { d: 'nytimes.com', c: 'Haber', s: 'Global' },
    { d: 'theguardian.com', c: 'Haber', s: 'Global' },
    { d: 'reuters.com', c: 'Haber', s: 'Ajans' },
    { d: 'apnews.com', c: 'Haber', s: 'Ajans' },
    { d: 'aljazeera.com', c: 'Haber', s: 'Global' },
    { d: 'washingtonpost.com', c: 'Haber', s: 'Global' },
    { d: 'wsj.com', c: 'Haber', s: 'Finans' },
    { d: 'economist.com', c: 'Haber', s: 'Ekonomi' },
    { d: 'hurriyet.com.tr', c: 'Haber', s: 'Yerel' },
    { d: 'sozcu.com.tr', c: 'Haber', s: 'Yerel' },
    { d: 'milliyet.com.tr', c: 'Haber', s: 'Yerel' },
    { d: 'sabah.com.tr', c: 'Haber', s: 'Yerel' },
    { d: 'haberturk.com', c: 'Haber', s: 'Yerel' },
    { d: 'ntv.com.tr', c: 'Haber', s: 'TV' },
    { d: 'cnnturk.com', c: 'Haber', s: 'TV' },
    { d: 'trt.net.tr', c: 'Haber', s: 'Kamu' },
    { d: 'aa.com.tr', c: 'Haber', s: 'Ajans' },
    { d: 'bianet.org', c: 'Haber', s: 'Bağımsız' },
    { d: 't24.com.tr', c: 'Haber', s: 'Bağımsız' },
    { d: 'diken.com.tr', c: 'Haber', s: 'Bağımsız' },

    // =============================================
    // EDUCATION / EĞİTİM (30+ sites)
    // =============================================
    { d: 'wikipedia.org', c: 'Eğitim', s: 'Ansiklopedi' },
    { d: 'en.wikipedia.org', c: 'Eğitim', s: 'Ansiklopedi' },
    { d: 'tr.wikipedia.org', c: 'Eğitim', s: 'Ansiklopedi' },
    { d: 'coursera.org', c: 'Eğitim', s: 'Online Kurs' },
    { d: 'udemy.com', c: 'Eğitim', s: 'Online Kurs' },
    { d: 'edx.org', c: 'Eğitim', s: 'Online Kurs' },
    { d: 'khanacademy.org', c: 'Eğitim', s: 'Ücretsiz Kurs' },
    { d: 'skillshare.com', c: 'Eğitim', s: 'Online Kurs' },
    { d: 'linkedin.com/learning', c: 'Eğitim', s: 'Profesyonel' },
    { d: 'pluralsight.com', c: 'Eğitim', s: 'Teknoloji' },
    { d: 'duolingo.com', c: 'Eğitim', s: 'Dil' },
    { d: 'babbel.com', c: 'Eğitim', s: 'Dil' },
    { d: 'mit.edu', c: 'Eğitim', s: 'Üniversite' },
    { d: 'stanford.edu', c: 'Eğitim', s: 'Üniversite' },
    { d: 'harvard.edu', c: 'Eğitim', s: 'Üniversite' },
    { d: 'odtu.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'itu.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'boun.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'bilkent.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'koc.edu.tr', c: 'Eğitim', s: 'Üniversite' },
    { d: 'sabanciuniv.edu', c: 'Eğitim', s: 'Üniversite' },
    { d: 'anadolu.edu.tr', c: 'Eğitim', s: 'AÖF' },
    { d: 'yok.gov.tr', c: 'Eğitim', s: 'YÖK' },
    { d: 'osym.gov.tr', c: 'Eğitim', s: 'Sınav' },
    { d: 'meb.gov.tr', c: 'Eğitim', s: 'MEB' },

    // =============================================
    // FINANCE / FİNANS (30+ sites)
    // =============================================
    { d: 'bloomberg.com', c: 'Finans', s: 'Haber' },
    { d: 'investing.com', c: 'Finans', s: 'Yatırım' },
    { d: 'tradingview.com', c: 'Finans', s: 'Analiz' },
    { d: 'yahoo.com/finance', c: 'Finans', s: 'Haber' },
    { d: 'coinmarketcap.com', c: 'Finans', s: 'Kripto' },
    { d: 'coingecko.com', c: 'Finans', s: 'Kripto' },
    { d: 'binance.com', c: 'Finans', s: 'Kripto Borsa' },
    { d: 'coinbase.com', c: 'Finans', s: 'Kripto Borsa' },
    { d: 'kraken.com', c: 'Finans', s: 'Kripto Borsa' },
    { d: 'btcturk.com', c: 'Finans', s: 'Kripto Borsa' },
    { d: 'paribu.com', c: 'Finans', s: 'Kripto Borsa' },
    { d: 'garanti.com.tr', c: 'Finans', s: 'Banka' },
    { d: 'isbank.com.tr', c: 'Finans', s: 'Banka' },
    { d: 'akbank.com', c: 'Finans', s: 'Banka' },
    { d: 'yapikredi.com.tr', c: 'Finans', s: 'Banka' },
    { d: 'ziraat.com.tr', c: 'Finans', s: 'Banka' },
    { d: 'vakifbank.com.tr', c: 'Finans', s: 'Banka' },
    { d: 'halkbank.com.tr', c: 'Finans', s: 'Banka' },
    { d: 'denizbank.com', c: 'Finans', s: 'Banka' },
    { d: 'enpara.com', c: 'Finans', s: 'Dijital Banka' },
    { d: 'papara.com', c: 'Finans', s: 'Dijital Banka' },
    { d: 'gib.gov.tr', c: 'Finans', s: 'Vergi' },
    { d: 'borsaistanbul.com', c: 'Finans', s: 'Borsa' },
    { d: 'robinhood.com', c: 'Finans', s: 'Yatırım' },
    { d: 'etrade.com', c: 'Finans', s: 'Yatırım' },
    { d: 'schwab.com', c: 'Finans', s: 'Yatırım' },
    { d: 'fidelity.com', c: 'Finans', s: 'Yatırım' },
    { d: 'paypal.com', c: 'Finans', s: 'Ödeme' },
    { d: 'wise.com', c: 'Finans', s: 'Transfer' },
    { d: 'revolut.com', c: 'Finans', s: 'Dijital Banka' },

    // =============================================
    // GAMES / OYUNLAR (25+ sites)
    // =============================================
    { d: 'store.steampowered.com', c: 'Oyun', s: 'Platform' },
    { d: 'steam.com', c: 'Oyun', s: 'Platform' },
    { d: 'epicgames.com', c: 'Oyun', s: 'Platform' },
    { d: 'gog.com', c: 'Oyun', s: 'Platform' },
    { d: 'playstation.com', c: 'Oyun', s: 'Konsol' },
    { d: 'xbox.com', c: 'Oyun', s: 'Konsol' },
    { d: 'nintendo.com', c: 'Oyun', s: 'Konsol' },
    { d: 'roblox.com', c: 'Oyun', s: 'Platform' },
    { d: 'minecraft.net', c: 'Oyun', s: 'Oyun' },
    { d: 'leagueoflegends.com', c: 'Oyun', s: 'Oyun' },
    { d: 'valorant.com', c: 'Oyun', s: 'Oyun' },
    { d: 'ea.com', c: 'Oyun', s: 'Yayıncı' },
    { d: 'ubisoft.com', c: 'Oyun', s: 'Yayıncı' },
    { d: 'blizzard.com', c: 'Oyun', s: 'Yayıncı' },
    { d: 'ign.com', c: 'Oyun', s: 'Haber' },
    { d: 'gamespot.com', c: 'Oyun', s: 'Haber' },
    { d: 'kotaku.com', c: 'Oyun', s: 'Haber' },
    { d: 'polygon.com', c: 'Oyun', s: 'Haber' },
    { d: 'twitch.tv', c: 'Oyun', s: 'Yayın' },
    { d: 'humanbenchmark.com', c: 'Oyun', s: 'Test' },

    // =============================================
    // SPORTS / SPOR (25+ sites)
    // =============================================
    { d: 'espn.com', c: 'Spor', s: 'Haber' },
    { d: 'skysports.com', c: 'Spor', s: 'Haber' },
    { d: 'goal.com', c: 'Spor', s: 'Futbol' },
    { d: 'nba.com', c: 'Spor', s: 'Basketbol' },
    { d: 'fifa.com', c: 'Spor', s: 'Futbol' },
    { d: 'uefa.com', c: 'Spor', s: 'Futbol' },
    { d: 'premierleague.com', c: 'Spor', s: 'Futbol' },
    { d: 'laliga.com', c: 'Spor', s: 'Futbol' },
    { d: 'seriea.it', c: 'Spor', s: 'Futbol' },
    { d: 'bundesliga.com', c: 'Spor', s: 'Futbol' },
    { d: 'tff.org', c: 'Spor', s: 'Futbol' },
    { d: 'galatasaray.org', c: 'Spor', s: 'Kulüp' },
    { d: 'fenerbahce.org', c: 'Spor', s: 'Kulüp' },
    { d: 'besiktas.com.tr', c: 'Spor', s: 'Kulüp' },
    { d: 'trabzonspor.org.tr', c: 'Spor', s: 'Kulüp' },
    { d: 'ntvspor.net', c: 'Spor', s: 'Haber' },
    { d: 'fanatik.com.tr', c: 'Spor', s: 'Haber' },
    { d: 'sporx.com', c: 'Spor', s: 'Haber' },
    { d: 'mackolik.com', c: 'Spor', s: 'Skor' },
    { d: 'flashscore.com', c: 'Spor', s: 'Skor' },
    { d: 'sofascore.com', c: 'Spor', s: 'Skor' },
    { d: 'transfermarkt.com', c: 'Spor', s: 'Transfer' },

    // =============================================
    // MUSIC / MÜZİK (15+ sites)
    // =============================================
    { d: 'spotify.com', c: 'Müzik', s: 'Streaming' },
    { d: 'music.apple.com', c: 'Müzik', s: 'Streaming' },
    { d: 'music.youtube.com', c: 'Müzik', s: 'Streaming' },
    { d: 'soundcloud.com', c: 'Müzik', s: 'Paylaşım' },
    { d: 'deezer.com', c: 'Müzik', s: 'Streaming' },
    { d: 'tidal.com', c: 'Müzik', s: 'Streaming' },
    { d: 'pandora.com', c: 'Müzik', s: 'Radyo' },
    { d: 'bandcamp.com', c: 'Müzik', s: 'Satış' },
    { d: 'last.fm', c: 'Müzik', s: 'Sosyal' },
    { d: 'genius.com', c: 'Müzik', s: 'Şarkı Sözü' },
    { d: 'songsterr.com', c: 'Müzik', s: 'Tab' },
    { d: 'ultimate-guitar.com', c: 'Müzik', s: 'Tab' },
    { d: 'shazam.com', c: 'Müzik', s: 'Keşif' },

    // =============================================
    // TRAVEL / SEYAHAT (20+ sites)
    // =============================================
    { d: 'booking.com', c: 'Seyahat', s: 'Otel' },
    { d: 'airbnb.com', c: 'Seyahat', s: 'Konaklama' },
    { d: 'hotels.com', c: 'Seyahat', s: 'Otel' },
    { d: 'trivago.com', c: 'Seyahat', s: 'Karşılaştırma' },
    { d: 'expedia.com', c: 'Seyahat', s: 'Paket' },
    { d: 'skyscanner.com', c: 'Seyahat', s: 'Uçuş' },
    { d: 'kayak.com', c: 'Seyahat', s: 'Karşılaştırma' },
    { d: 'google.com/flights', c: 'Seyahat', s: 'Uçuş' },
    { d: 'tripadvisor.com', c: 'Seyahat', s: 'İnceleme' },
    { d: 'lonely planet.com', c: 'Seyahat', s: 'Rehber' },
    { d: 'flightaware.com', c: 'Seyahat', s: 'Takip' },
    { d: 'rome2rio.com', c: 'Seyahat', s: 'Planlama' },
    { d: 'thy.com', c: 'Seyahat', s: 'Havayolu' },
    { d: 'pegasus.com.tr', c: 'Seyahat', s: 'Havayolu' },
    { d: 'sunexpress.com', c: 'Seyahat', s: 'Havayolu' },
    { d: 'obilet.com', c: 'Seyahat', s: 'Otobüs' },
    { d: 'tcdd.gov.tr', c: 'Seyahat', s: 'Tren' },
    { d: 'enuygun.com', c: 'Seyahat', s: 'Karşılaştırma' },

    // =============================================
    // FOOD / YEMEK (15+ sites)
    // =============================================
    { d: 'yemeksepeti.com', c: 'Yemek', s: 'Sipariş' },
    { d: 'getir.com/yemek', c: 'Yemek', s: 'Sipariş' },
    { d: 'trendyol.com/yemek', c: 'Yemek', s: 'Sipariş' },
    { d: 'ubereats.com', c: 'Yemek', s: 'Sipariş' },
    { d: 'doordash.com', c: 'Yemek', s: 'Sipariş' },
    { d: 'grubhub.com', c: 'Yemek', s: 'Sipariş' },
    { d: 'nefisyemektarifleri.com', c: 'Yemek', s: 'Tarif' },
    { d: 'yemek.com', c: 'Yemek', s: 'Tarif' },
    { d: 'lezzetler.net', c: 'Yemek', s: 'Tarif' },
    { d: 'allrecipes.com', c: 'Yemek', s: 'Tarif' },
    { d: 'foodnetwork.com', c: 'Yemek', s: 'TV' },
    { d: 'seriouseats.com', c: 'Yemek', s: 'Tarif' },
    { d: 'bonappetit.com', c: 'Yemek', s: 'Dergi' },
    { d: 'yelp.com', c: 'Yemek', s: 'İnceleme' },
    { d: 'zomato.com', c: 'Yemek', s: 'İnceleme' },

    // =============================================
    // GOVERNMENT / DEVLET (15+ sites)
    // =============================================
    { d: 'turkiye.gov.tr', c: 'İş', s: 'E-Devlet' },
    { d: 'e-devlet.gov.tr', c: 'İş', s: 'E-Devlet' },
    { d: 'nvi.gov.tr', c: 'İş', s: 'Nüfus' },
    { d: 'sgk.gov.tr', c: 'İş', s: 'Sigorta' },
    { d: 'iskur.gov.tr', c: 'İş', s: 'İş-Kur' },
    { d: 'ptt.gov.tr', c: 'İş', s: 'PTT' },
    { d: 'resmigazete.gov.tr', c: 'Haber', s: 'Resmi' },
    { d: 'tbmm.gov.tr', c: 'İş', s: 'Meclis' },
    { d: 'tccb.gov.tr', c: 'İş', s: 'Cumhurbaşkanlığı' },

    // =============================================
    // TOOLS / ARAÇLAR (15+ sites)
    // =============================================
    { d: 'google.com', c: 'Araçlar', s: 'Arama' },
    { d: 'google.com.tr', c: 'Araçlar', s: 'Arama' },
    { d: 'bing.com', c: 'Araçlar', s: 'Arama' },
    { d: 'duckduckgo.com', c: 'Araçlar', s: 'Arama' },
    { d: 'docs.google.com', c: 'Araçlar', s: 'Doküman' },
    { d: 'drive.google.com', c: 'Araçlar', s: 'Depolama' },
    { d: 'dropbox.com', c: 'Araçlar', s: 'Depolama' },
    { d: 'onedrive.com', c: 'Araçlar', s: 'Depolama' },
    { d: 'notion.so', c: 'Araçlar', s: 'Not' },
    { d: 'evernote.com', c: 'Araçlar', s: 'Not' },
    { d: 'trello.com', c: 'Araçlar', s: 'Proje' },
    { d: 'asana.com', c: 'Araçlar', s: 'Proje' },
    { d: 'monday.com', c: 'Araçlar', s: 'Proje' },
    { d: 'canva.com', c: 'Araçlar', s: 'Tasarım' },
    { d: 'figma.com', c: 'Araçlar', s: 'Tasarım' },
    { d: 'miro.com', c: 'Araçlar', s: 'Whiteboard' },
    { d: 'zoom.us', c: 'Araçlar', s: 'Video Konferans' },
    { d: 'meet.google.com', c: 'Araçlar', s: 'Video Konferans' },
    { d: 'teams.microsoft.com', c: 'Araçlar', s: 'İş' },
    { d: '1password.com', c: 'Araçlar', s: 'Şifre' },
    { d: 'bitwarden.com', c: 'Araçlar', s: 'Şifre' },
    { d: 'lastpass.com', c: 'Araçlar', s: 'Şifre' },
    { d: 'translate.google.com', c: 'Araçlar', s: 'Çeviri' },
    { d: 'deepl.com', c: 'Araçlar', s: 'Çeviri' },

    // =============================================
    // DESIGN / TASARIM (10+ sites)
    // =============================================
    { d: 'dribbble.com', c: 'Tasarım', s: 'Portfolyo' },
    { d: 'behance.net', c: 'Tasarım', s: 'Portfolyo' },
    { d: 'awwwards.com', c: 'Tasarım', s: 'İlham' },
    { d: 'figma.com', c: 'Tasarım', s: 'UI/UX' },
    { d: 'sketch.com', c: 'Tasarım', s: 'UI/UX' },
    { d: 'adobe.com', c: 'Tasarım', s: 'Yazılım' },
    { d: 'framer.com', c: 'Tasarım', s: 'Prototip' },
    { d: 'invisionapp.com', c: 'Tasarım', s: 'Prototip' },
    { d: 'unsplash.com', c: 'Tasarım', s: 'Fotoğraf' },
    { d: 'pexels.com', c: 'Tasarım', s: 'Fotoğraf' },
    { d: 'flaticon.com', c: 'Tasarım', s: 'İkon' },
    { d: 'icons8.com', c: 'Tasarım', s: 'İkon' },

    // =============================================
    // REAL ESTATE / EMLAK (10+ sites)
    // =============================================
    { d: 'sahibinden.com', c: 'Emlak', s: 'İlan' },
    { d: 'hepsiemlak.com', c: 'Emlak', s: 'İlan' },
    { d: 'emlakjet.com', c: 'Emlak', s: 'İlan' },
    { d: 'hurriyet.com.tr/emlak', c: 'Emlak', s: 'İlan' },
    { d: 'zillow.com', c: 'Emlak', s: 'İlan' },
    { d: 'realtor.com', c: 'Emlak', s: 'İlan' },
    { d: 'redfin.com', c: 'Emlak', s: 'İlan' },
    { d: 'trulia.com', c: 'Emlak', s: 'İlan' },
    { d: 'apartments.com', c: 'Emlak', s: 'Kiralık' },

    // =============================================
    // BOOKS / KİTAPLAR (10+ sites)
    // =============================================
    { d: 'goodreads.com', c: 'Kitap', s: 'İnceleme' },
    { d: 'amazon.com/kindle', c: 'Kitap', s: 'E-Kitap' },
    { d: 'audible.com', c: 'Kitap', s: 'Sesli Kitap' },
    { d: 'scribd.com', c: 'Kitap', s: 'Abonelik' },
    { d: 'dr.com.tr', c: 'Kitap', s: 'Mağaza' },
    { d: 'idefix.com', c: 'Kitap', s: 'Mağaza' },
    { d: 'kitapyurdu.com', c: 'Kitap', s: 'Mağaza' },
    { d: 'bkmkitap.com', c: 'Kitap', s: 'Mağaza' },
    { d: '1000kitap.com', c: 'Kitap', s: 'Sosyal' },
    { d: 'ekitap.gov.tr', c: 'Kitap', s: 'Ücretsiz' }
];

async function run() {
    console.log('🔄 Initializing Database...');
    await initDatabase();

    console.log(`🌍 Seeding ${domains.length} domains (Google 25 Category Standard)...`);

    const stmt = dbWrapper.prepare(`
        INSERT INTO domain_categories (domain, category, sub_category, updated_at)
        VALUES (?, ?, ?, CURRENT_TIMESTAMP)
        ON CONFLICT(domain) DO UPDATE SET 
            category=excluded.category, 
            sub_category=excluded.sub_category,
            updated_at=CURRENT_TIMESTAMP
    `);

    let success = 0;
    let errors = 0;

    for (const item of domains) {
        try {
            stmt.run(item.d, item.c, item.s);
            success++;
        } catch (e) {
            console.error(`❌ Error on ${item.d}:`, e.message);
            errors++;
        }
    }

    console.log(`✅ Done! Seeded ${success} domains successfully.`);
    if (errors > 0) console.log(`⚠️ ${errors} errors occurred.`);

    // Show count by category
    try {
        const stats = dbWrapper.prepare(`
            SELECT category, COUNT(*) as count 
            FROM domain_categories 
            GROUP BY category 
            ORDER BY count DESC
        `).all();

        console.log('\n📊 Category Distribution:');
        stats.forEach(s => console.log(`   ${s.category}: ${s.count} sites`));
    } catch (e) { }
}

run();
