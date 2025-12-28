const http = require('http');

const testCases = [
    'http://super-wiki-pedia.net', // Keyword: wiki -> Eğitim
    'http://mega-shop-store.com',  // Keyword: shop -> Alışveriş
    'http://daily-crypto-news.io', // Keyword: crypto -> Finans
    'http://football-lovers-club.org' // Keyword: football -> Spor
];

function check(url) {
    return new Promise((resolve) => {
        const start = Date.now();
        // Send actual URL as parameter, but request to localhost
        const api = `http://localhost:3000/api/analyze?url=${encodeURIComponent(url)}`;

        http.get(api, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                const duration = Date.now() - start;
                try {
                    const json = JSON.parse(data);
                    console.log(`\nURL: ${url}`);
                    console.log(`⏱️ Time: ${duration}ms`);
                    console.log(`📊 Result: ${json.category} / ${json.sub_category}`);
                    console.log(`SOURCE: ${json.source}`);
                } catch (e) { console.log('Error parsing JSON'); }
                resolve();
            });
        }).on('error', err => {
            console.error('Error:', err.message);
            resolve();
        });
    });
}

async function run() {
    console.log('🏎️ KGI Reflex Engine Test (Native HTTP)...');
    for (const url of testCases) {
        await check(url);
    }
}

run();
