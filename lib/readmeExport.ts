import { triggerBrowserDownload } from "@/lib/browserDownload";

export function createReadmeBlob(markdown: string): Blob {
  return new Blob([markdown], {
    type: "text/markdown;charset=utf-8",
  });
}

export function downloadReadmeMarkdown(markdown: string, filename = "README.md"): void {
  const blob = createReadmeBlob(markdown);
  triggerBrowserDownload(blob, filename);
}
