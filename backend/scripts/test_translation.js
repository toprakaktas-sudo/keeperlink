const http = require('http');

console.log('🌍 KGI Translation Test...');

const url = 'https://trendyol.com'; // In DB as 'Alışveriş'

function test() {
    http.get(`http://localhost:3000/api/analyze?url=${url}`, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            console.log(`URL: ${url}`);
            console.log(`Response: ${data}`);
            if (data.includes('"category":"Shopping"')) {
                console.log('✅ SUCCESS: Alışveriş -> Shopping translation worked!');
            } else {
                console.log('❌ FAIL: Translation failed or category mismatch.');
            }
        });
    });
}

test();
