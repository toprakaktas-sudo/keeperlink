const { dbWrapper, initDatabase } = require('./backend/config/db');

(async () => {
    await initDatabase();
    const r = dbWrapper.prepare('SELECT * FROM domain_categories WHERE domain LIKE ?').all('%chatgpt%');
    console.log('ChatGPT results:', JSON.stringify(r, null, 2));

    const e = dbWrapper.prepare('SELECT * FROM domain_categories WHERE domain LIKE ?').all('%enabiz%');
    console.log('Enabiz results:', JSON.stringify(e, null, 2));

    const total = dbWrapper.prepare('SELECT COUNT(*) as count FROM domain_categories').get();
    console.log('Total domains:', total.count);
})();
