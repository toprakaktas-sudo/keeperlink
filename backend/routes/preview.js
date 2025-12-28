/**
 * Link Preview API
 * Fetches metadata (title, description, image) from URLs
 */

const express = require('express');
const router = express.Router();

// Simple HTML parser for meta tags
function extractMetaTags(html, url) {
    const result = {
        title: '',
        description: '',
        image: '',
        favicon: '',
        siteName: ''
    };

    // Extract title - try og:title first, then <title>
    const ogTitle = html.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']+)["']/i);
    const titleTag = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    result.title = ogTitle ? ogTitle[1] : (titleTag ? titleTag[1].trim() : '');

    // Extract description
    const ogDesc = html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i);
    const metaDesc = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i);
    result.description = ogDesc ? ogDesc[1] : (metaDesc ? metaDesc[1] : '');

    // Extract image
    const ogImage = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i);
    const twitterImage = html.match(/<meta[^>]*name=["']twitter:image["'][^>]*content=["']([^"']+)["']/i);
    result.image = ogImage ? ogImage[1] : (twitterImage ? twitterImage[1] : '');

    // Extract site name
    const ogSiteName = html.match(/<meta[^>]*property=["']og:site_name["'][^>]*content=["']([^"']+)["']/i);
    result.siteName = ogSiteName ? ogSiteName[1] : '';

    // Extract favicon
    const faviconLink = html.match(/<link[^>]*rel=["'](?:shortcut )?icon["'][^>]*href=["']([^"']+)["']/i);
    const appleTouchIcon = html.match(/<link[^>]*rel=["']apple-touch-icon["'][^>]*href=["']([^"']+)["']/i);

    let faviconUrl = faviconLink ? faviconLink[1] : (appleTouchIcon ? appleTouchIcon[1] : '');

    // Make favicon URL absolute
    if (faviconUrl && !faviconUrl.startsWith('http')) {
        try {
            const urlObj = new URL(url);
            if (faviconUrl.startsWith('//')) {
                faviconUrl = urlObj.protocol + faviconUrl;
            } else if (faviconUrl.startsWith('/')) {
                faviconUrl = `${urlObj.protocol}//${urlObj.host}${faviconUrl}`;
            } else {
                faviconUrl = `${urlObj.protocol}//${urlObj.host}/${faviconUrl}`;
            }
        } catch (e) {
            faviconUrl = '';
        }
    }

    // Default favicon fallback
    if (!faviconUrl) {
        try {
            const urlObj = new URL(url);
            faviconUrl = `${urlObj.protocol}//${urlObj.host}/favicon.ico`;
        } catch (e) {
            faviconUrl = '';
        }
    }

    result.favicon = faviconUrl;

    // Make image URL absolute
    if (result.image && !result.image.startsWith('http')) {
        try {
            const urlObj = new URL(url);
            if (result.image.startsWith('//')) {
                result.image = urlObj.protocol + result.image;
            } else if (result.image.startsWith('/')) {
                result.image = `${urlObj.protocol}//${urlObj.host}${result.image}`;
            }
        } catch (e) { }
    }

    return result;
}

// GET /api/preview?url=...
router.get('/', async (req, res) => {
    const { url } = req.query;

    if (!url) {
        return res.status(400).json({ error: 'URL is required' });
    }

    // Validate URL
    try {
        new URL(url);
    } catch (e) {
        return res.status(400).json({ error: 'Invalid URL' });
    }

    try {
        // Fetch the URL with timeout
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);

        const response = await fetch(url, {
            signal: controller.signal,
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; KeeperLink/1.0; +https://keeperlink.app)',
                'Accept': 'text/html,application/xhtml+xml',
                'Accept-Language': 'en-US,en;q=0.9,tr;q=0.8'
            }
        });

        clearTimeout(timeout);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const contentType = response.headers.get('content-type') || '';

        // If not HTML, return basic info
        if (!contentType.includes('text/html')) {
            const urlObj = new URL(url);
            return res.json({
                title: urlObj.hostname,
                description: '',
                image: '',
                favicon: `${urlObj.protocol}//${urlObj.host}/favicon.ico`,
                siteName: urlObj.hostname
            });
        }

        const html = await response.text();
        const meta = extractMetaTags(html, url);

        // Fallback title to hostname
        if (!meta.title) {
            meta.title = new URL(url).hostname;
        }

        res.json(meta);

    } catch (error) {
        console.error('Preview error:', error.message);

        // Return fallback data
        try {
            const urlObj = new URL(url);
            res.json({
                title: urlObj.hostname,
                description: '',
                image: '',
                favicon: `${urlObj.protocol}//${urlObj.host}/favicon.ico`,
                siteName: urlObj.hostname,
                error: 'Could not fetch full preview'
            });
        } catch (e) {
            res.status(500).json({ error: 'Failed to fetch preview' });
        }
    }
});

module.exports = router;
