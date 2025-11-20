import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { render } from "@react-email/render";
import React from "react";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string[] }> }
) {
  const { id } = await params;
  
  if (!id || id.length !== 2) {
    return NextResponse.json({ error: "Invalid ID format" }, { status: 400 });
  }

  const [category, exampleId] = id;
  const examplesDir = path.join(process.cwd(), "src/email-examples");
  const examplePath = path.join(examplesDir, category, exampleId, "example.tsx");

  if (!fs.existsSync(examplePath)) {
    return NextResponse.json({ error: "Example not found" }, { status: 404 });
  }

  // Read source code
  const reactCode = fs.readFileSync(examplePath, "utf-8");

  try {
    // Dynamic import of the component
    // Note: This relies on Webpack handling the dynamic import. 
    // We use a relative path that covers the src directory.
    // In Next.js App Router, we need to be careful with dynamic imports of non-page files.
    // Using a template string with a known prefix usually works.
    const mod = await import(`@/email-examples/${category}/${exampleId}/example`);
    const Component = mod.default;

    if (!Component) {
      return NextResponse.json({ error: "Component not found in file" }, { status: 500 });
    }

    const html = await render(React.createElement(Component), { pretty: true });
    const text = await render(React.createElement(Component), { plainText: true });

    return NextResponse.json({
      id: `${category}/${exampleId}`,
      name: exampleId.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase()),
      category,
      description: `Example ${exampleId}`,
      code: {
        react: reactCode,
        html,
        text,
      },
    });
  } catch (error) {
    console.error("Error rendering email:", error);
    return NextResponse.json({ error: "Failed to render email" }, { status: 500 });
  }
}
