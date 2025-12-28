/**
 * KeeperBot Chat Route - Gemini AI Powered
 */

const express = require('express');
const router = express.Router();
require('dotenv').config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

// System prompt for KeeperBot
const SYSTEM_PROMPT = `Sen KeeperBot'sun - Keeperlink uygulamasının yapay zeka asistanısın.

Görevlerin:
1. Kullanıcıların kaydettiği linkler hakkında sorularını yanıtlamak
2. Link önerileri yapmak
3. Kategoriler hakkında bilgi vermek
4. Genel sorulara yardımcı olmak

Kurallar:
- Türkçe yanıt ver
- Kısa ve öz ol (maks 2-3 cümle)
- Dostça ve yardımsever ol
- Link yönetimi konusunda uzman gibi davran
- Emoji kullanabilirsin ama abartma

Mevcut kategoriler: Genel, Teknoloji, Spor, Alışveriş, Haberler, Video, Sosyal, Eğitim, Finans, Yapay Zeka, Oyunlar, Sağlık, Eğlence, Müzik, Seyahat, Yemek, İş, İletişim, Araçlar, Fotoğraf, Tasarım`;

router.post('/', async (req, res) => {
    const { message, links } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Mesaj gerekli' });
    }

    if (!GEMINI_API_KEY) {
        return res.status(500).json({ error: 'API key tanımlı değil' });
    }

    try {
        // Build context with user's links if provided
        let context = SYSTEM_PROMPT;
        if (links && links.length > 0) {
            const linkSummary = links.slice(0, 20).map(l => `- ${l.title} (${l.category}): ${l.url}`).join('\n');
            context += `\n\nKullanıcının kayıtlı linkleri (son 20):\n${linkSummary}`;
        }

        const response = await fetch(`${GEMINI_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [
                        { text: context },
                        { text: `Kullanıcı: ${message}` }
                    ]
                }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 256
                }
            })
        });

        if (!response.ok) {
            const errorData = await response.text();
            console.error('Gemini API Error:', errorData);
            throw new Error('AI servisi yanıt vermedi');
        }

        const data = await response.json();
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Üzgünüm, yanıt oluşturamadım.';

        res.json({ reply });

    } catch (error) {
        console.error('Chat Error:', error);
        res.json({ reply: 'Şu an yanıt veremiyorum. Lütfen tekrar deneyin. 🤖' });
    }
});

module.exports = router;
