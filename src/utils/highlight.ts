import { createHighlighterCoreSync } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import typescript from 'shiki/langs/typescript.mjs';
import { molokai } from '../theme/molokai';

const highlighter = createHighlighterCoreSync({
  themes: [molokai],
  langs: [typescript],
  engine: createJavaScriptRegexEngine()
});

export const highlight = (code: string) =>
  highlighter.codeToHtml(code, {
    lang: 'typescript',
    theme: 'Dark (molokai)',
    structure: 'inline'
  });
