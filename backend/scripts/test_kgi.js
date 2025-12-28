const { dbWrapper, initDatabase } = require('../config/db');

// Mock Fetch if running standalone
if (!global.fetch) global.fetch = require('node-fetch');

async function testKGI() {
    await initDatabase();

    console.log('\n🧪 Testing KGI (KeeperLink Global Intelligence)...\n');

    // 1. Test Seed Data (Should be instant)
    console.log('1️⃣  Testing Seed Data (Sahibinden.com)');
    const seedTest = dbWrapper.prepare('SELECT * FROM domain_categories WHERE domain = ?').get('sahibinden.com');
    if (seedTest) {
        console.log(`✅ Cache HIT: ${seedTest.domain} -> ${seedTest.category} (${seedTest.sub_category})`);
    } else {
        console.error('❌ Cache MISS: Seed data failed!');
    }

    // 2. Test Learning (Simulate AI result insertion)
    console.log('\n2️⃣  Testing Learning Capability');
    const testDomain = 'test-learning.com';
    dbWrapper.prepare(`
        INSERT OR REPLACE INTO domain_categories (domain, category, sub_category) 
        VALUES (?, ?, ?)
    `).run(testDomain, 'TestCategory', 'LearningWork');

    const learnTest = dbWrapper.prepare('SELECT * FROM domain_categories WHERE domain = ?').get(testDomain);
    if (learnTest && learnTest.category === 'TestCategory') {
        console.log(`✅ Learning Success: ${testDomain} saved to Memory.`);
    } else {
        console.error('❌ Learning Failed.');
    }

    // 3. Count Total Knowledge
    const count = dbWrapper.prepare('SELECT COUNT(*) as c FROM domain_categories').get().c;
    console.log(`\n🧠 Total Intelligent Domains in Memory: ${count}`);
}

testKGI();
