const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

test('both language modes activate the extension and offer SCL snippets', () => {
  const manifest = require('../package.json');
  for (const language of ['siemensscl', 'step7-scl']) {
    assert.ok(manifest.activationEvents.includes(`onLanguage:${language}`));
    const snippet = manifest.contributes.snippets.find(s => s.language === language);
    assert.ok(snippet);
    const contents = JSON.parse(fs.readFileSync(path.join(__dirname, '..', snippet.path), 'utf8'));
    assert.ok(Object.keys(contents).length > 0);
  }
});

test('block pairs work for both SCL languages and read-only views', () => {
  let selector, provider;
  class Range {
    constructor(start, end) { this.start = start; this.end = end; }
    contains(p) { return p >= this.start && p <= this.end; }
  }
  const vscode = {
    Range, DocumentHighlightKind: { Read: 0 },
    DocumentHighlight: class { constructor(range) { this.range = range; } },
    languages: { registerDocumentHighlightProvider(s, p) { selector = s; provider = p; return {}; } },
  };
  const sandbox = { require: () => vscode, module: { exports: {} } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../extension.js'), 'utf8'), sandbox);
  sandbox.module.exports.activate({ subscriptions: [] });
  for (const languageId of ['siemensscl', 'step7-scl']) {
    for (const scheme of ['file', 'step7-readonly']) {
      assert.ok(selector.some(s => s.language === languageId && (!s.scheme || s.scheme === scheme)));
      const text = 'FUNCTION FC1 : VOID\nBEGIN\nEND_FUNCTION';
      const doc = { languageId, uri: { scheme }, version: 1,
        getText: r => r ? text.slice(r.start, r.end) : text,
        positionAt: n => n, getWordRangeAtPosition: () => new Range(0, 8) };
      const result = provider.provideDocumentHighlights(doc, 2);
      assert.equal(result.length, 2);
      assert.equal(doc.getText(result[0].range), 'FUNCTION');
      assert.equal(doc.getText(result[1].range), 'END_FUNCTION');
    }
  }
});
