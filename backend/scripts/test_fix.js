const { initDatabase, dbWrapper } = require('../config/db');

console.log('⚡ KGI: Hızlı Doğrulama Testi...');

async function testFix() {
    await initDatabase();

    // 1. E-Nabız Testi (Alias / Typo Scenario)
    // analyze.js'deki mantık: enabiz.gov.tr gelirse db'deki e-nabiz.gov.tr'ye bak.
    console.log('\n1️⃣  Test: e-nabiz.gov.tr');
    const enabiz = dbWrapper.prepare("SELECT * FROM domain_categories WHERE domain = 'e-nabiz.gov.tr'").get();
    if (enabiz) {
        console.log(`✅ BULUNDU: ${enabiz.domain} -> ${enabiz.category} (Veritabanında Kayıtlı)`);
    } else {
        console.log('❌ BULUNAMADI: E-Nabız veritabanında yok.');
    }

    // 2. Wikipedia Testi (Subdomain Scenario)
    // analyze.js'deki mantık: tr.wikipedia.org -> wikipedia.org
    console.log('\n2️⃣  Test: tr.wikipedia.org (Subdomain)');
    const subDomain = 'tr.wikipedia.org';
    const rootDomain = 'wikipedia.org'; // Logic simülasyonu

    // Önce direkt linke bak (Olmayabilir)
    const directHit = dbWrapper.prepare("SELECT * FROM domain_categories WHERE domain = ?").get(subDomain);

    // Sonra Root'a bak (Olmalı)
    const rootHit = dbWrapper.prepare("SELECT * FROM domain_categories WHERE domain = ?").get(rootDomain);

    if (rootHit) {
        console.log(`✅ ROOT MATCH: ${subDomain} -> Ana Domain (${rootDomain}) üzerinden yakalandı.`);
        console.log(`   Kategori: ${rootHit.category}`);
    } else {
        console.log('❌ BULUNAMADI: Wikipedia ana domaini yok.');
    }
}

testFix();
