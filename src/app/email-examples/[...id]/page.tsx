"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";

interface ExampleDetail {
  id: string;
  name: string;
  category: string;
  description: string;
  code: {
    react: string;
    html: string;
    text?: string;
  };
}

export default function ExampleDetailPage({ params }: { params: Promise<{ id: string[] }> }) {
  const resolvedParams = use(params);
  const idPath = resolvedParams.id.join("/");
  
  const [example, setExample] = useState<ExampleDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"preview" | "react" | "html">("preview");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied">("idle");

  useEffect(() => {
    fetch(`/api/email-examples/${idPath}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        setExample(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [idPath]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopyStatus("copied");
    setTimeout(() => setCopyStatus("idle"), 2000);
  };

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  if (!example) {
    return <div className="p-8">Example not found.</div>;
  }

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Link href="/email-examples" className="text-gray-500 hover:text-gray-900">
            ← Back
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{example.name}</h1>
            <p className="text-sm text-gray-500">{example.category}</p>
          </div>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab("preview")}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
              activeTab === "preview" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Preview
          </button>
          <button
            onClick={() => setActiveTab("react")}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
              activeTab === "react" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            React
          </button>
          <button
            onClick={() => setActiveTab("html")}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
              activeTab === "html" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            HTML
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-hidden relative">
        {activeTab === "preview" && (
          <div className="h-full w-full bg-white">
            <iframe
              srcDoc={example.code.html}
              className="w-full h-full border-0"
              title="Email Preview"
            />
          </div>
        )}

        {(activeTab === "react" || activeTab === "html") && (
          <div className="h-full flex flex-col">
            <div className="bg-gray-900 text-gray-200 p-4 flex justify-between items-center border-b border-gray-800">
              <span className="text-xs font-mono opacity-70">
                {activeTab === "react" ? "example.tsx" : "output.html"}
              </span>
              <button
                onClick={() => handleCopy(activeTab === "react" ? example.code.react : example.code.html)}
                className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded transition-colors"
              >
                {copyStatus === "copied" ? "Copied!" : "Copy Code"}
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-gray-950 p-6">
              <pre className="font-mono text-sm text-gray-300 whitespace-pre-wrap">
                {activeTab === "react" ? example.code.react : example.code.html}
              </pre>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
