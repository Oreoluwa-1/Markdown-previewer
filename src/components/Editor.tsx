"use client";

type Props = {
  markdown: string;
  setMarkdown: (value: string) => void;
};

export default function Editor({ markdown, setMarkdown }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <h2 className="font-semibold text-lg mb-2">Editor</h2>
      <textarea
        value={markdown}
        onChange={(e) => setMarkdown(e.target.value)}
        className="w-full h-[70vh] p-3 border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="Write some markdown..."
      />
    </div>
  );
}
