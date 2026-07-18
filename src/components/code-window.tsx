"use client";

const KEYWORDS = new Set([
  "import",
  "from",
  "as",
  "def",
  "class",
  "return",
  "if",
  "elif",
  "else",
  "for",
  "while",
  "in",
  "not",
  "and",
  "or",
  "True",
  "False",
  "None",
  "with",
  "try",
  "except",
  "finally",
  "raise",
  "pass",
  "break",
  "continue",
  "lambda",
  "yield",
  "self",
  "super",
  "async",
  "await",
]);

const BUILTINS = new Set([
  "print",
  "len",
  "range",
  "type",
  "int",
  "float",
  "str",
  "list",
  "dict",
  "set",
  "tuple",
  "bool",
  "open",
  "map",
  "filter",
  "zip",
  "enumerate",
  "sum",
  "min",
  "max",
  "abs",
  "sorted",
  "reversed",
  "isinstance",
  "hasattr",
  "getattr",
  "setattr",
]);

function tokenizeLine(line: string) {
  const tokens: {
    text: string;
    type?:
      | "keyword"
      | "builtin"
      | "string"
      | "comment"
      | "number"
      | "decorator";
  }[] = [];
  let i = 0;

  while (i < line.length) {
    if (line[i] === "#") {
      tokens.push({ text: line.slice(i), type: "comment" });
      break;
    }

    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length && line[j] !== quote) {
        if (line[j] === "\\") j++;
        j++;
      }
      if (j < line.length) j++;
      tokens.push({ text: line.slice(i, j), type: "string" });
      i = j;
      continue;
    }

    if (/\s/.test(line[i])) {
      let j = i;
      while (j < line.length && /\s/.test(line[j])) j++;
      tokens.push({ text: line.slice(i, j) });
      i = j;
      continue;
    }

    if (/[a-zA-Z_]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[a-zA-Z_0-9]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (KEYWORDS.has(word)) {
        tokens.push({ text: word, type: "keyword" });
      } else if (BUILTINS.has(word)) {
        tokens.push({ text: word, type: "builtin" });
      } else {
        tokens.push({ text: word });
      }
      i = j;
      continue;
    }

    if (line[i] === "@" && /[a-zA-Z_]/.test(line[i + 1] ?? "")) {
      let j = i;
      while (j < line.length && /[a-zA-Z_0-9.]/.test(line[j])) j++;
      tokens.push({ text: line.slice(i, j), type: "decorator" });
      i = j;
      continue;
    }

    if (/[0-9]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[0-9.]/.test(line[j])) j++;
      tokens.push({ text: line.slice(i, j), type: "number" });
      i = j;
      continue;
    }

    tokens.push({ text: line[i] });
    i++;
  }

  return tokens;
}

function highlightCode(code: string) {
  const lines = code.split("\n");
  return lines.map((line, li) => {
    const tokens = tokenizeLine(line);
    return (
      <div key={li} className="min-h-[1.35em]">
        <span className="mr-4 inline-block w-6 select-none text-right text-muted/30">
          {li + 1}
        </span>
        {tokens.map((t, ti) => {
          if (t.type === "keyword") {
            return (
              <span key={ti} className="text-accent">
                {t.text}
              </span>
            );
          }
          if (t.type === "builtin") {
            return (
              <span key={ti} className="text-accent-secondary/80">
                {t.text}
              </span>
            );
          }
          if (t.type === "string") {
            return (
              <span key={ti} className="text-amber-300/80">
                {t.text}
              </span>
            );
          }
          if (t.type === "comment") {
            return (
              <span key={ti} className="text-muted/40">
                {t.text}
              </span>
            );
          }
          if (t.type === "number") {
            return (
              <span key={ti} className="text-sky-300/80">
                {t.text}
              </span>
            );
          }
          if (t.type === "decorator") {
            return (
              <span key={ti} className="text-accent-hot/80">
                {t.text}
              </span>
            );
          }
          return <span key={ti}>{t.text}</span>;
        })}
      </div>
    );
  });
}

export function CodeWindow({
  filename,
  code,
}: {
  filename: string;
  code: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-surface-2/80 shadow-[0_0_40px_-20px_rgba(46,230,166,0.15)]">
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
        <span className="ml-3 eyebrow text-muted">{filename}</span>
      </div>
      <pre className="overflow-x-auto p-4 text-xs leading-relaxed">
        <code className="font-mono text-foreground/90">{highlightCode(code)}</code>
      </pre>
    </div>
  );
}
