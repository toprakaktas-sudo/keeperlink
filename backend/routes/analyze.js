const express = require('express');
const router = express.Router();
require('dotenv').config();

// KGI Database
const { dbWrapper } = require('../config/db');

// Category Translation Map (Turkish DB -> English System Keys)
// Based on Google's 25 Category Standard
const TR_TO_EN_CATS = {
    // Shopping & Commerce
    'Alışveriş': 'Shopping',
    'E-Ticaret': 'Shopping',
    'Mağaza': 'Shopping',

    // Sports
    'Spor': 'Sports',
    'Futbol': 'Sports',
    'Basketbol': 'Sports',

    // News & Media
    'Haber': 'News',
    'Medya': 'News',
    'Basın': 'News',

    // Technology & Software
    'Teknoloji': 'Technology',
    'Yazılım': 'Technology',
    'Kodlama': 'Technology',
    'Geliştirici': 'Technology',

    // Finance & Business
    'Finans': 'Finance',
    'Banka': 'Finance',
    'Borsa': 'Finance',
    'Kripto': 'Finance',
    'İş': 'Business',
    'Kariyer': 'Business',

    // Education & Science
    'Eğitim': 'Education',
    'Üniversite': 'Education',
    'Akademik': 'Education',
    'Bilim': 'Science',
    'Araştırma': 'Science',

    // Social & Communication
    'Sosyal Medya': 'Social',
    'Sosyal': 'Social',
    'İletişim': 'Communication',

    // Entertainment & Games
    'Oyun': 'Games',
    'Eğlence': 'Entertainment',
    'Sinema': 'Entertainment',
    'Film': 'Entertainment',

    // Video & Music
    'Video': 'Video',
    'Müzik': 'Music',
    'Ses': 'Music',

    // Health - CRITICAL FIX
    'Sağlık': 'Health',
    'Hastane': 'Health',
    'Tıp': 'Health',
    'Eczane': 'Health',
    'Kişisel Sağlık': 'Health',

    // AI - NEW CATEGORY
    'Yapay Zeka': 'AI',
    'AI': 'AI',

    // Travel & Food
    'Seyahat': 'Travel',
    'Yemek': 'Food & Drink',
    'Restoran': 'Food & Drink',

    // Other
    'Tasarım': 'Design',
    'Araçlar': 'Tools',
    'Emlak': 'Real Estate',
    'Fotoğraf': 'Photography',
    'Hava': 'Weather',
    'Kitap': 'Books',
    'Genel': 'General',
    'Devlet': 'Government'
};

// Helper to get clean domain
const getDomain = (u) => {
    try {
        const hostname = new URL(u).hostname;
        return hostname.replace(/^www\./, '');
    } catch { return null; }
};

router.get('/', async (req, res) => {
    const { url } = req.query;
    if (!url) return res.status(400).json({ error: 'URL required' });

    // 1. Determine Category (DB or Reflex)
    const hostname = getDomain(url);
    let result = { category: 'General', sub_category: '', source: 'KGI_Fallback' };

    // Helper to check DB
    const checkDB = (d) => {
        try {
            return dbWrapper.prepare('SELECT category, sub_category FROM domain_categories WHERE domain = ?').get(d);
        } catch { return null; }
    };

    if (hostname) {
        // A. DB Exact
        let cached = checkDB(hostname);

        // B. DB Root Fallback
        if (!cached) {
            const parts = hostname.split('.');
            if (parts.length > 2) {
                const root = parts.slice(-2).join('.');
                if (root !== hostname) cached = checkDB(root);
            }
        }

        // C. Alias
        if (!cached) {
            const aliases = { 'enabiz.gov.tr': 'e-nabiz.gov.tr', 'e-nabiz.gov.tr': 'enabiz.gov.tr' };
            if (aliases[hostname]) cached = checkDB(aliases[hostname]);
        }

        if (cached) {
            result = { ...cached, source: 'KGI_Database' };
        } else {
            // D. Reflex Layer
            const reflexRules = [
                { keyword: 'wiki', category: 'Eğitim', sub: 'Referans' },
                { keyword: 'edu', category: 'Eğitim', sub: 'Akademik' },
                { keyword: 'okul', category: 'Eğitim', sub: 'Okul' },
                { keyword: 'k12', category: 'Eğitim', sub: 'Eğitim' },
                { keyword: 'ders', category: 'Eğitim', sub: 'Ders' },
                { keyword: 'shop', category: 'Alışveriş', sub: 'E-Ticaret' },
                { keyword: 'store', category: 'Alışveriş', sub: 'Mağaza' },
                { keyword: 'market', category: 'Alışveriş', sub: 'Market' },
                { keyword: 'magaza', category: 'Alışveriş', sub: 'Mağaza' },
                { keyword: 'sepet', category: 'Alışveriş', sub: 'E-Ticaret' },
                { keyword: 'news', category: 'Haber', sub: 'Global' },
                { keyword: 'haber', category: 'Haber', sub: 'Yerel' },
                { keyword: 'gazete', category: 'Haber', sub: 'Basın' },
                { keyword: 'media', category: 'Haber', sub: 'Medya' },
                { keyword: 'sport', category: 'Spor', sub: 'Genel' },
                { keyword: 'futbol', category: 'Spor', sub: 'Futbol' },
                { keyword: 'basket', category: 'Spor', sub: 'Basketbol' },
                { keyword: 'lig', category: 'Spor', sub: 'Lig' },
                { keyword: 'game', category: 'Oyun', sub: 'Oyun' },
                { keyword: 'play', category: 'Eğlence', sub: 'Oyun' },
                { keyword: 'oyun', category: 'Oyun', sub: 'Oyun' },
                { keyword: 'video', category: 'Video', sub: 'Video' },
                // Streaming & Video Platforms - CRITICAL for twitch, kick, youtube
                { keyword: 'twitch', category: 'Video', sub: 'Canlı Yayın' },
                { keyword: 'kick', category: 'Video', sub: 'Canlı Yayın' },
                { keyword: 'youtube', category: 'Video', sub: 'Video' },
                { keyword: 'netflix', category: 'Video', sub: 'Dizi/Film' },
                { keyword: 'disney', category: 'Video', sub: 'Dizi/Film' },
                { keyword: 'hulu', category: 'Video', sub: 'Dizi/Film' },
                { keyword: 'prime', category: 'Video', sub: 'Dizi/Film' },
                { keyword: 'hbo', category: 'Video', sub: 'Dizi/Film' },
                { keyword: 'vimeo', category: 'Video', sub: 'Video' },
                { keyword: 'dailymotion', category: 'Video', sub: 'Video' },
                { keyword: 'tiktok', category: 'Sosyal Medya', sub: 'Video' },
                { keyword: 'film', category: 'Video', sub: 'Film' },
                { keyword: 'movie', category: 'Video', sub: 'Film' },
                { keyword: 'music', category: 'Müzik', sub: 'Müzik' },
                { keyword: 'spotify', category: 'Müzik', sub: 'Müzik Akışı' },
                { keyword: 'soundcloud', category: 'Müzik', sub: 'Müzik' },
                { keyword: 'audio', category: 'Müzik', sub: 'Ses' },
                { keyword: 'bank', category: 'Finans', sub: 'Banka' },
                { keyword: 'finans', category: 'Finans', sub: 'Finans' },
                { keyword: 'para', category: 'Finans', sub: 'Ekonomi' },
                { keyword: 'borsa', category: 'Finans', sub: 'Borsa' },
                { keyword: 'crypto', category: 'Finans', sub: 'Kripto' },
                { keyword: 'coin', category: 'Finans', sub: 'Kripto' },
                { keyword: 'tech', category: 'Teknoloji', sub: 'Teknoloji' },
                { keyword: 'soft', category: 'Yazılım', sub: 'Yazılım' },
                { keyword: 'code', category: 'Yazılım', sub: 'Kodlama' },
                { keyword: 'dev', category: 'Yazılım', sub: 'Geliştirici' },
                { keyword: 'git', category: 'Yazılım', sub: 'Kodlama' },
                { keyword: 'api', category: 'Yazılım', sub: 'API' },
                { keyword: 'gov', category: 'Devlet', sub: 'Devlet' },
                { keyword: 'kariyer', category: 'İş', sub: 'Kariyer' },
                { keyword: 'job', category: 'İş', sub: 'Kariyer' },
                // AI & ML Tools - Critical for cursor.com, chatgpt, etc.
                { keyword: 'cursor', category: 'Yapay Zeka', sub: 'AI Editör' },
                { keyword: 'openai', category: 'Yapay Zeka', sub: 'LLM' },
                { keyword: 'chatgpt', category: 'Yapay Zeka', sub: 'Sohbet' },
                { keyword: 'claude', category: 'Yapay Zeka', sub: 'LLM' },
                { keyword: 'anthropic', category: 'Yapay Zeka', sub: 'LLM' },
                { keyword: 'gemini', category: 'Yapay Zeka', sub: 'LLM' },
                { keyword: 'copilot', category: 'Yapay Zeka', sub: 'AI Editör' },
                { keyword: 'midjourney', category: 'Yapay Zeka', sub: 'Görsel AI' },
                { keyword: 'huggingface', category: 'Yapay Zeka', sub: 'ML Platform' },
                { keyword: 'perplexity', category: 'Yapay Zeka', sub: 'AI Arama' },
                { keyword: 'replicate', category: 'Yapay Zeka', sub: 'AI API' },
                { keyword: 'stability', category: 'Yapay Zeka', sub: 'Görsel AI' },
                // Social Media Platforms
                { keyword: 'instagram', category: 'Sosyal Medya', sub: 'Sosyal' },
                { keyword: 'facebook', category: 'Sosyal Medya', sub: 'Sosyal' },
                { keyword: 'twitter', category: 'Sosyal Medya', sub: 'Sosyal' },
                { keyword: 'linkedin', category: 'Sosyal Medya', sub: 'Kariyer' },
                { keyword: 'reddit', category: 'Sosyal Medya', sub: 'Forum' },
                { keyword: 'discord', category: 'İletişim', sub: 'Sohbet' },
                { keyword: 'whatsapp', category: 'İletişim', sub: 'Mesajlaşma' },
                { keyword: 'telegram', category: 'İletişim', sub: 'Mesajlaşma' },
                { keyword: 'snapchat', category: 'Sosyal Medya', sub: 'Sosyal' },
                { keyword: 'pinterest', category: 'Sosyal Medya', sub: 'Görsel' },
                // E-Commerce - Turkish & Global
                { keyword: 'amazon', category: 'Alışveriş', sub: 'E-Ticaret' },
                { keyword: 'ebay', category: 'Alışveriş', sub: 'E-Ticaret' },
                { keyword: 'aliexpress', category: 'Alışveriş', sub: 'E-Ticaret' },
                { keyword: 'trendyol', category: 'Alışveriş', sub: 'E-Ticaret' },
                { keyword: 'hepsiburada', category: 'Alışveriş', sub: 'E-Ticaret' },
                { keyword: 'n11', category: 'Alışveriş', sub: 'E-Ticaret' },
                { keyword: 'gittigidiyor', category: 'Alışveriş', sub: 'E-Ticaret' },
                { keyword: 'sahibinden', category: 'Alışveriş', sub: 'İlan' },
                { keyword: 'letgo', category: 'Alışveriş', sub: 'İkinci El' },
                // Development & Tech
                { keyword: 'github', category: 'Yazılım', sub: 'Kod Barındırma' },
                { keyword: 'gitlab', category: 'Yazılım', sub: 'Kod Barındırma' },
                { keyword: 'stackoverflow', category: 'Yazılım', sub: 'Soru-Cevap' },
                { keyword: 'npm', category: 'Yazılım', sub: 'Paket Yönetimi' },
                { keyword: 'vercel', category: 'Yazılım', sub: 'Hosting' },
                { keyword: 'netlify', category: 'Yazılım', sub: 'Hosting' },
                // News - Turkish
                { keyword: 'sozcu', category: 'Haber', sub: 'Gazete' },
                { keyword: 'hurriyet', category: 'Haber', sub: 'Gazete' },
                { keyword: 'sabah', category: 'Haber', sub: 'Gazete' },
                { keyword: 'milliyet', category: 'Haber', sub: 'Gazete' },
                { keyword: 'ntv', category: 'Haber', sub: 'TV' },
                { keyword: 'cnn', category: 'Haber', sub: 'Global' },
                { keyword: 'bbc', category: 'Haber', sub: 'Global' }
            ];

            const lowerUrl = url.toLowerCase();
            for (const rule of reflexRules) {
                if (lowerUrl.includes(rule.keyword)) {
                    result = { category: rule.category, sub_category: rule.sub, source: 'KGI_Reflex' };
                    // Learn Reflex
                    try {
                        dbWrapper.prepare(`
                            INSERT INTO domain_categories (domain, category, sub_category, updated_at)
                            VALUES (?, ?, ?, CURRENT_TIMESTAMP)
                            ON CONFLICT(domain) DO UPDATE SET category=excluded.category, updated_at=CURRENT_TIMESTAMP
                        `).run(hostname, rule.category, rule.sub);
                    } catch (e) { }
                    break;
                }
            }
        }
    }

    // 2. Translate Category
    if (result.category && TR_TO_EN_CATS[result.category]) {
        console.log(`[KGI] 🔄 Translating: ${result.category} -> ${TR_TO_EN_CATS[result.category]}`);
        result.category = TR_TO_EN_CATS[result.category];
    }

    // 3. Fetch Title & Description (Restore Preview)
    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4000); // 4s timeout for fetch

        const response = await fetch(url, {
            signal: controller.signal,
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            }
        });
        clearTimeout(timeout);

        if (response.ok) {
            const html = await response.text();
            const title = (html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1] || '').trim();
            const metaDesc = (html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i)?.[1] || '').trim();

            result.title = title || null;
            result.description = metaDesc || null;
        }
    } catch (e) {
        console.error(`[KGI] Title Fetch Error: ${e.message}`);
    }

    // 4. Return Final JSON
    res.json(result);
});

module.exports = router;
