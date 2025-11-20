"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Example {
  id: string;
  name: string;
  category: string;
  description: string;
}

export default function EmailExamplesPage() {
  const [examples, setExamples] = useState<Example[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/email-examples")
      .then((res) => res.json())
      .then((data) => {
        setExamples(data.examples);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-900">Email Templates</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {examples.map((example) => (
            <Link 
              key={example.id} 
              href={`/email-examples/${example.id}`}
              className="block group"
            >
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 transition-all hover:shadow-md hover:border-blue-500">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    {example.category}
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600">
                  {example.name}
                </h2>
                <p className="text-gray-600 text-sm">
                  {example.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {examples.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No examples found.
          </div>
        )}
      </div>
    </div>
  );
}
