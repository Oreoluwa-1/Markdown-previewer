"use client";

import { marked } from "marked";
import hljs from "highlight.js";
import DOMPurify from "dompurify";
import "highlight.js/styles/atom-one-dark.css";
import React from "react";

type Props = {
  markdown: string;
};

marked.setOptions({
  breaks: true,
  
  // @ts-expect-error: highlight is a valid option for marked, but may not be typed in some versions
highlight: function (code: string, lang: string) {
    if (lang && hljs.getLanguage(lang)) {
      return hljs.highlight(code, { language: lang }).value;
    }
    return hljs.highlightAuto(code).value;
  },
});

export default function Preview({ markdown }: Props) {
  // Ensure rawHtml is always a string, not a Promise
  const rawHtml =
    typeof marked.parse === "function"
      ? marked.parse(markdown)
      : marked(markdown);

  // If marked.parse returns a Promise, handle it (for future compatibility)
  const [safeHtml, setSafeHtml] = React.useState<string>("");

  React.useEffect(() => {
    const getHtml = async () => {
      let html: string;
      if (rawHtml instanceof Promise) {
        html = await rawHtml;
      } else {
        html = rawHtml as string;
      }
      setSafeHtml(DOMPurify.sanitize(html, { RETURN_TRUSTED_TYPE: false }));
    };
    getHtml();
  }, [markdown, rawHtml]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 overflow-auto">
      <h2 className="font-semibold text-lg mb-2">Preview</h2>
      <div
        className="prose prose-indigo max-w-none"
        dangerouslySetInnerHTML={{ __html: safeHtml }}
      />
    </div>
  );
}
