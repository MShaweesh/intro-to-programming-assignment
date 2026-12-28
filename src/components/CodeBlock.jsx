import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const KEYWORDS = new Set([
  'import',
  'as',
  'def',
  'return',
  'if',
  'else',
  'for',
  'in',
  'or',
  'and',
  'lambda',
]);

const BUILTINS = new Set([
  'print',
  'len',
  'range',
  'float',
  'input',
  'list',
  'map',
  'np',
]);

function highlightLine(line) {
  const commentIdx = line.indexOf('#');
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const tokens = [];
  const regex = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(codePart)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(<span key={`t-${lastIndex}`}>{codePart.slice(lastIndex, match.index)}</span>);
    }
    const val = match[0];
    if (val.startsWith('"') || val.startsWith("'")) {
      tokens.push(
        <span key={`s-${match.index}`} className="tok-str">
          {val}
        </span>
      );
    } else if (/^\d/.test(val)) {
      tokens.push(
        <span key={`n-${match.index}`} className="tok-num">
          {val}
        </span>
      );
    } else if (KEYWORDS.has(val)) {
      tokens.push(
        <span key={`k-${match.index}`} className="tok-kw">
          {val}
        </span>
      );
    } else if (BUILTINS.has(val)) {
      tokens.push(
        <span key={`b-${match.index}`} className="tok-fn">
          {val}
        </span>
      );
    } else {
      tokens.push(<span key={`i-${match.index}`}>{val}</span>);
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < codePart.length) {
    tokens.push(<span key={`r-${lastIndex}`}>{codePart.slice(lastIndex)}</span>);
  }
  if (commentPart) {
    tokens.push(
      <span key="comment" className="tok-com">
        {commentPart}
      </span>
    );
  }
  return tokens;
}

export default function CodeBlock({ code, filename, copyLabel, copiedLabel }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const lines = code.split('\n');

  return (
    <div className="code-frame">
      <div className="code-head">
        <div className="code-meta">
          <span className="lang-chip">PY</span>
          <span>{filename}</span>
        </div>
        <button type="button" className="copy-btn" onClick={handleCopy}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>
      <pre className="code-pre">
        <code>
          {lines.map((line, idx) => (
            <div className="code-line" key={idx}>
              <span className="line-num">{idx + 1}</span>
              <span>{highlightLine(line)}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
