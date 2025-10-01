"use client";

import { useState } from "react";
import Editor from "@/components/Editor";
import Preview from "@/components/Preview";

export default function Home() {
  const [markdown, setMarkdown] = useState<string>("# Hello World \n\nStart typing your **Markdown** here...");

  return (
    <main className="min-h-screen text-gray-950 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-indigo-600">
        Markdown Previewer 
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Editor */}
        <Editor markdown={markdown} setMarkdown={setMarkdown} />

        {/* Preview */}
        <Preview markdown={markdown} />
      </div>
    </main>
  );
}
