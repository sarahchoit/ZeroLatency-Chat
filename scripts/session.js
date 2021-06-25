const ledger = require('../src/ledger');
const promptBank = require('../src/promptBank');

const snippets = [
  'Sketch a todo for the new prompt bank refresh',
  'Re-run the timeline to feel the evening cadence',
  'Ping the TODO list and layer in a status note',
];

snippets.forEach((text, index) => {
  ledger.addEntry(text, index === 0 ? 'planning' : 'reflection');
});

console.log('Session log complete. Timeline preview:');
promptBank.randomPrompts(2).forEach((prompt, idx) => {
  console.log(`${idx + 1}. ${prompt.text}`);
});
ledger.timeline(3).forEach((entry) => {
  console.log(`- [${entry.tag}] ${entry.text}`);
});
