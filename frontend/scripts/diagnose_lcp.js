const fs = require('fs');
const path = require('path');

try {
    const dir = '.lighthouseci';
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.json') && f.startsWith('lhr-'));

    if (files.length === 0) {
        console.log('No Lighthouse JSON reports found.');
        process.exit(0);
    }

    files.sort();
    const latest = files[files.length - 1];
    const reportPath = path.join(dir, latest);
    console.log(`Analyzing: ${reportPath}`);

    const rawData = fs.readFileSync(reportPath, 'utf8');
    const data = JSON.parse(rawData);

    const lcpAudit = data.audits['largest-contentful-paint'];
    const lcpElement = data.audits['largest-contentful-paint-element'];

    if (lcpAudit) {
        console.log('\n--- LCP METRICS ---');
        console.log(`LCP Value: ${lcpAudit.displayValue}`);
        console.log(`Score: ${lcpAudit.score}`);
    } else {
        console.log('LCP Audit missing.');
    }

    if (lcpElement && lcpElement.details && lcpElement.details.items && lcpElement.details.items.length > 0) {
        const item = lcpElement.details.items[0];
        console.log('\n--- LCP ELEMENT ---');
        if (item.node) {
            console.log(`Node: ${item.node.nodeLabel}`);
            console.log(`Snippet: ${item.node.snippet}`);
        } else {
            console.log('Node details missing in LCP element.');
        }
    } else {
        console.log('LCP Element details missing.');
    }

} catch (error) {
    console.error('Error analyzing LCP:', error);
}
