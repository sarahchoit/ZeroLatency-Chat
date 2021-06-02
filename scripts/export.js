const ledger = require('../src/ledger');

const output = ledger.timeline(10);
console.log('Simulated export:');
output.forEach((entry) => {
  console.log(`- ${entry.recordedAt} ${entry.text}`);
});
console.log(`Entries exported: ${output.length}`);
