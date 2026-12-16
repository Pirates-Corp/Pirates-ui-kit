import { ReactNode, useState } from 'react';

// Small tokenizer for TSX/JS/shell snippets: enough colour to scan code,
// no dependency. Order matters: comments, strings, JSX tags, keywords, numbers.
const TOKEN =
  /(\/\/.*$|\/\*[\s\S]*?\*\/)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*)|\b(import|from|export|default|const|let|var|return|function|type|interface|true|false|null|undefined|if|else|new|as|npm|install)\b|\b(\d+(?:\.\d+)?)\b/gm;

const CLASSES = ['tok-comment', 'tok-string', 'tok-tag', 'tok-keyword', 'tok-number'];

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) out.push(code.slice(last, index));
    const group = match.slice(1).findIndex((g) => g !== undefined);
    if (CLASSES[group] === 'tok-tag') {
      const prefix = match[0].startsWith('</') ? '</' : '<';
      out.push(prefix);
      out.push(
        <span key={index} className="tok-tag">
          {match[0].slice(prefix.length)}
        </span>
      );
    } else {
      out.push(
        <span key={index} className={CLASSES[group]}>
          {match[0]}
        </span>
      );
    }
    last = index + match[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can be unavailable on insecure origins; nothing to do.
    }
  };
  return (
    <button type="button" className="doc-btn" onClick={copy}>
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export function CodeBlock({
  code,
  label,
  bare,
}: {
  code: string;
  label?: string;
  bare?: boolean;
}) {
  const trimmed = code.trim();
  return (
    <div className={`code-block${bare ? ' code-block--bare' : ''}`}>
      {!bare && (
        <div className="code-block__bar">
          <span>{label ?? 'tsx'}</span>
          <CopyButton text={trimmed} />
        </div>
      )}
      <pre>
        <code>{highlight(trimmed)}</code>
      </pre>
    </div>
  );
}
