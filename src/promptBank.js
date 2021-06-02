const prompts = require('../data/prompts.json');

/**
 * Fetch randomly sorted prompt pool for evenings when focus is scattered.
 */
function randomPrompts(count = 2) {
  const shuffled = prompts.slice().sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

module.exports = {
  randomPrompts
};
