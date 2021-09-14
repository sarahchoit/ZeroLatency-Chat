const promptBank = require('../src/promptBank');

const [countArg] = process.argv.slice(2);
const count = Number(countArg) || 2;

promptBank.randomPrompts(count).forEach((prompt, index) => {
  console.log(`Prompt ${index + 1}: ${prompt.text} (${prompt.mood})`);
});
