const http = require('http');

console.log('🚫 KGI No-AI Test...');

const url = 'http://completely-unknown-random-site-12345.com';

const start = Date.now();
http.get(`http://localhost:3000/api/analyze?url=${url}`, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        const duration = Date.now() - start;
        console.log(`⏱️ Duration: ${duration}ms`);
        console.log(`📦 Response: ${data}`);

        if (duration < 1000 && data.includes('Genel')) {
            console.log('✅ SUCCESS: AI bypassed, instant fallback.');
        } else {
            console.log('❌ FAIL: Slow response or wrong category.');
        }
    });
});
