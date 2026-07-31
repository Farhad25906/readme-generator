"use client";

import { Button } from "@/components/ui/button";
import { downloadReadmeMarkdown } from "@/lib/readmeExport";
import { renderReadmeMarkdown } from "@/lib/readmeMarkdown";
import { useReadmeGeneratorStore } from "@/stores/readmeGeneratorStore";
import { useTheme } from "next-themes";
import { markdown } from "@codemirror/lang-markdown";
import CodeMirror, { type ReactCodeMirrorRef } from "@uiw/react-codemirror";
import { githubDark, githubLight } from "@uiw/codemirror-theme-github";
import { Clipboard, Download, FileCode2, Moon, RotateCcw, SunMedium, Type } from "lucide-react";
import { forwardRef, useImperativeHandle, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export interface MarkdownEditorHandle {
  insertSnippet: (snippet: string) => void;
  focus: () => void;
}

async function copyTextToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const fallback = document.createElement("textarea");
  fallback.value = text;
  fallback.style.position = "fixed";
  fallback.style.opacity = "0";
  document.body.appendChild(fallback);
  fallback.focus();
  fallback.select();
  document.execCommand("copy");
  fallback.remove();
}

const MarkdownEditor = forwardRef<MarkdownEditorHandle, MarkdownEditorProps>(({ value, onChange }, ref) => {
  const editorRef = useRef<ReactCodeMirrorRef | null>(null);
  const { theme } = useTheme();

  const editorTheme = useMemo(() => (theme === "dark" ? githubDark : githubLight), [theme]);

  useImperativeHandle(
    ref,
    () => ({
      focus: () => {
        editorRef.current?.view?.focus();
      },
      insertSnippet: (snippet: string) => {
        const view = editorRef.current?.view;
        if (!view) return;

        const { from, to } = view.state.selection.main;
        view.dispatch({
          changes: { from, to, insert: snippet },
          selection: { anchor: from + snippet.length },
          scrollIntoView: true,
        });
        view.focus();
      },
    }),
    []
  );

  return (
    <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white/90 shadow-lg shadow-zinc-200/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80 dark:shadow-black/20">
      <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            <Type className="size-4" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Markdown Editor</h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Write content and see the preview update instantly.</p>
          </div>
        </div>
      </div>

      <div className="min-w-0">
        <CodeMirror
          ref={editorRef}
          value={value}
          height="520px"
          theme={editorTheme}
          extensions={[markdown()]}
          onChange={onChange}
          className="text-sm"
          basicSetup={{
            foldGutter: false,
            dropCursor: false,
            allowMultipleSelections: true,
            highlightActiveLineGutter: true,
            highlightSelectionMatches: true,
            searchKeymap: true,
            autocompletion: true,
          }}
          placeholder="# Start writing your README here"
        />

        <div className="border-t border-zinc-200 px-4 py-3 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          <div className="flex flex-wrap items-center gap-2">
            <span>{value.split("\n").length} lines</span>
            <span aria-hidden="true">•</span>
            <span>{value.trim() ? value.trim().split(/\s+/).length : 0} words</span>
            <span aria-hidden="true">•</span>
            <span>{value.length} characters</span>
            <span aria-hidden="true">•</span>
            <span>Live preview updates as you type</span>
          </div>
        </div>
      </div>
    </div>
  );
});

MarkdownEditor.displayName = "MarkdownEditor";

function MarkdownPreview({ markdown }: { markdown: string }) {
  const preview = useMemo(() => renderReadmeMarkdown(markdown), [markdown]);

  return (
    <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white/90 shadow-lg shadow-zinc-200/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80 dark:shadow-black/20">
      <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <FileCode2 className="size-4" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Live Preview</h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Rendered Markdown with GitHub-style formatting.</p>
          </div>
        </div>
      </div>

      <div className="max-h-[780px] overflow-auto px-5 py-5">
        <article className="mx-auto max-w-none rounded-2xl bg-white px-5 py-6 text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100">
          <div className="readme-preview">{preview}</div>
        </article>
      </div>
    </div>
  );
}

export default function ReadmeGeneratorClient() {
  const { theme, setTheme } = useTheme();
  const editorRef = useRef<MarkdownEditorHandle | null>(null);
  const [isCopying, setIsCopying] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const markdown = useReadmeGeneratorStore((state) => state.markdown);
  const downloadState = useReadmeGeneratorStore((state) => state.downloadState);
  const setMarkdown = useReadmeGeneratorStore((state) => state.setMarkdown);
  const reset = useReadmeGeneratorStore((state) => state.reset);
  const setDownloadState = useReadmeGeneratorStore((state) => state.setDownloadState);

  const handleThemeToggle = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleCopy = async () => {
    if (isCopying || isDownloading) return;

    try {
      setIsCopying(true);
      setDownloadState("copying");
      await copyTextToClipboard(markdown);
      toast.success("Markdown copied", {
        description: "The README content is ready to paste anywhere.",
      });
    } catch (error) {
      toast.error("Copy failed", {
        description: error instanceof Error ? error.message : "Unable to copy markdown",
      });
    } finally {
      setIsCopying(false);
      setDownloadState("idle");
    }
  };

  const handleDownload = () => {
    if (isCopying || isDownloading) return;

    try {
      setIsDownloading(true);
      setDownloadState("downloading");
      downloadReadmeMarkdown(markdown);
      toast.success("README downloaded", {
        description: "README.md has been saved to your device.",
      });
    } catch (error) {
      toast.error("Download failed", {
        description: error instanceof Error ? error.message : "Unable to download README",
      });
    } finally {
      setIsDownloading(false);
      setDownloadState("idle");
    }
  };

  const handleReset = () => {
    reset();
    editorRef.current?.focus();
    toast("Editor reset", {
      description: "The blank template is ready for a new README.",
    });
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.12),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.10),_transparent_24%),linear-gradient(180deg,_rgba(248,250,252,0.92),_rgba(241,245,249,0.96))] text-zinc-900 dark:bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.22),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.12),_transparent_24%),linear-gradient(180deg,_rgba(9,11,18,0.98),_rgba(15,23,42,0.98))] dark:text-zinc-100">
      <div className="mx-auto max-w-[1680px] px-4 py-4 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-20 rounded-3xl border border-zinc-200/80 bg-white/85 px-4 py-3 shadow-xl shadow-zinc-200/60 backdrop-blur dark:border-zinc-800/80 dark:bg-zinc-950/80 dark:shadow-black/25">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/30">
                <FileCode2 className="size-5" />
              </span>
              <div>
                <div className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                  README Generator
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  Markdown editor with live preview.
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleThemeToggle}
                className="rounded-full"
              >
                {theme === "dark" ? <SunMedium className="size-4" /> : <Moon className="size-4" />}
                {theme === "dark" ? "Light" : "Dark"}
              </Button>

              <Button type="button" variant="outline" size="sm" onClick={handleCopy} className="rounded-full">
                <Clipboard className="size-4" />
                {downloadState === "copying" ? "Copying..." : "Copy Markdown"}
              </Button>

              <Button type="button" variant="outline" size="sm" onClick={handleDownload} className="rounded-full">
                <Download className="size-4" />
                {downloadState === "downloading" ? "Downloading..." : "Download README"}
              </Button>

              <Button type="button" variant="outline" size="sm" onClick={handleReset} className="rounded-full">
                <RotateCcw className="size-4" />
                Reset
              </Button>
            </div>
          </div>
        </header>

      <div className="mt-5 grid gap-5 xl:grid-cols-2">
          <MarkdownEditor ref={editorRef} value={markdown} onChange={setMarkdown} />
          <MarkdownPreview markdown={markdown} />
        </div>
      </div>
    </main>
  );
}
