'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');

const source = fs.readFileSync('assets/js/app.js', 'utf8');

const resetResult = source.match(/const resetResult = \(\) => \{([\s\S]*?)\n  \};/);
assert.ok(resetResult, 'resetResult must exist');
assert.match(resetResult[1], /URL\.revokeObjectURL\(state\.resultUrl\)/, 'clearing a result must release its object URL');
assert.match(resetResult[1], /state\.resultUrl = null/, 'cleared result URL reference must be reset');

const resultLink = source.match(/const resultLink = \(blob, name, label = 'Download file'\) => \{([\s\S]*?)\n  \};/);
assert.ok(resultLink, 'resultLink must exist');
assert.match(resultLink[1], /state\.resultUrl = url/, 'the active result URL must be tracked for cleanup');

const loadOrganizer = source.match(/const loadOrganizer = async \(file\) => \{([\s\S]*?)\n  \};/);
assert.ok(loadOrganizer, 'loadOrganizer must exist');
assert.match(loadOrganizer[1], /^\s*clearOrganizerState\(\);/, 'old organizer data must be cleared before loading a replacement');
assert.match(loadOrganizer[1], /catch \(error\)[\s\S]*?clearOrganizerState\(\);[\s\S]*?throw error/, 'failed organizer loads must clear partial or stale state');

const clearOrganizerState = source.match(/const clearOrganizerState = \(\) => \{([\s\S]*?)\n  \};/);
assert.ok(clearOrganizerState, 'clearOrganizerState must exist');
assert.match(clearOrganizerState[1], /page\.preview\.width = 0/, 'discarded page preview canvases must release their backing dimensions');
assert.match(clearOrganizerState[1], /state\.pdfBytes = null/, 'discarded organizer source bytes must be cleared');

console.log('PDFKit runtime contract checks passed.');
