"use client";

import { marked } from "marked";
import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import js from "react-syntax-highlighter/dist/esm/languages/hljs/javascript";
import atomOneDark from "react-syntax-highlighter/dist/esm/styles/hljs/atom-one-dark";

type Props = {
  markdown: string;
};

// Register JavaScript highlighting
SyntaxHighlighter.registerLanguage("javascript", js);

// Configure marked for syntax highlighting
marked.setOptions({
  breaks: true,
  highlight: function (code, lang) {
    return (
      <SyntaxHighlighter language={lang || "javascript"} style={atomOneDark}>
        {code}
      </SyntaxHighlighter>
    );
  },
});

export default function Preview({ markdown }: Props) {
  const html = marked(markdown);

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 overflow-auto">
      <h2 className="font-semibold text-lg mb-2">Preview</h2>
      <div
        className="prose prose-indigo max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
