#!/usr/bin/env node
const ledger = require('./ledger');
const promptBank = require('./promptBank');
const tagger = require('./tagger');

const [, , command, ...rest] = process.argv;

if (!command || command === 'help') {
  console.log('Usage: ledger <command> [args]');
  console.log('  log <message> [tag] - save a micro entry');
  console.log('  timeline [count] - show recent entries');
  console.log('  stats - summary of the ledger');
  process.exit(0);
}

if (command === 'log') {
  const message = rest[0];
  const mood = rest[1];
  const tag = tagger.tagForMood(mood);
  if (!message) {
    console.error('Please provide something to log.');
    process.exit(1);
  }
  const entry = ledger.addEntry(message, tag);
  console.log('Logged entry', entry.id, `[${entry.tag}]`);
  process.exit(0);
}

if (command === 'timeline') {
  const count = Number(rest[0]) || 3;
  ledger.timeline(count).forEach((entry, index) => {
    console.log(`${index + 1}. [${entry.tag}] ${entry.text}`);
  });
  process.exit(0);
}

if (command === 'stats') {
  const { total, mostRecent } = ledger.stats();
  console.log(`Total entries: ${total}`);
  if (mostRecent) {
    console.log(`Latest: [${mostRecent.tag}] ${mostRecent.text}`);
  }
  process.exit(0);
}

if (command === 'prompt') {
  promptBank.randomPrompts(2).forEach((entry, index) => {
    console.log(`${index + 1}. [${entry.mood}] ${entry.text}`);
  });
  process.exit(0);
}

console.log(`Unknown command "${command}". Run with no args for help.`);
process.exit(1);
