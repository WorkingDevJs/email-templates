import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const examplesDir = path.join(process.cwd(), "src/email-examples");
  
  if (!fs.existsSync(examplesDir)) {
    return NextResponse.json({ examples: [] });
  }

  const categories = fs.readdirSync(examplesDir).filter((file) => {
    return fs.statSync(path.join(examplesDir, file)).isDirectory();
  });

  const examples = [];

  for (const category of categories) {
    const categoryDir = path.join(examplesDir, category);
    const exampleFolders = fs.readdirSync(categoryDir).filter((file) => {
      return fs.statSync(path.join(categoryDir, file)).isDirectory();
    });

    for (const exampleId of exampleFolders) {
      examples.push({
        id: `${category}/${exampleId}`,
        name: exampleId.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase()), // Simple title case
        category: category,
        description: `Example ${exampleId} in ${category}`, // Placeholder
        tags: [],
      });
    }
  }

  return NextResponse.json({ examples });
}
