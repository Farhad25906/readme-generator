/* eslint-disable @next/next/no-img-element */

import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function renderReadmeMarkdown(markdown: string) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h1 className="mt-0 mb-4 text-4xl font-black tracking-tight">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="mt-8 mb-3 text-2xl font-bold tracking-tight">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="mt-6 mb-2 text-xl font-semibold tracking-tight">{children}</h3>
        ),
        p: ({ children }) => (
          <p className="my-3 leading-7 text-zinc-700 dark:text-zinc-300">{children}</p>
        ),
        a: ({ children, href }) => (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline underline-offset-4 dark:text-blue-400"
          >
            {children}
          </a>
        ),
        blockquote: ({ children }) => (
          <blockquote className="my-4 border-l-4 border-blue-400 bg-blue-50 px-4 py-3 text-zinc-700 dark:border-blue-500 dark:bg-blue-950/30 dark:text-zinc-200">
            {children}
          </blockquote>
        ),
        ul: ({ children }) => <ul className="my-3 list-disc space-y-1 pl-6">{children}</ul>,
        ol: ({ children }) => <ol className="my-3 list-decimal space-y-1 pl-6">{children}</ol>,
        li: ({ children }) => <li className="leading-7">{children}</li>,
        table: ({ children }) => (
          <div className="my-4 w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700">
            <table className="w-full text-left text-sm">{children}</table>
          </div>
        ),
        thead: ({ children }) => <thead className="bg-zinc-50 dark:bg-zinc-900">{children}</thead>,
        th: ({ children }) => (
          <th className="border-b border-zinc-200 px-4 py-2 font-semibold dark:border-zinc-800">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="border-b border-zinc-200 px-4 py-2 align-top dark:border-zinc-800">
            {children}
          </td>
        ),
        code: ({ className, children, ...props }) => {
          const isBlock = /language-/.test(className ?? "");

          if (isBlock) {
            return (
              <pre className="my-4 overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-950 p-4 text-sm text-zinc-100 dark:border-zinc-700">
                <code className={cn("font-mono", className)} {...props}>
                  {children}
                </code>
              </pre>
            );
          }

          return (
            <code
              className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.95em] text-pink-700 dark:bg-zinc-800 dark:text-pink-300"
              {...props}
            >
              {children}
            </code>
          );
        },
        img: ({ alt, src }) => (
          <img
            alt={alt ?? ""}
            src={typeof src === "string" ? src : ""}
            className="my-3 max-w-full rounded-lg border border-zinc-200 dark:border-zinc-700"
          />
        ),
        hr: () => <hr className="my-6 border-zinc-200 dark:border-zinc-800" />,
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}
