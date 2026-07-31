export type ReadmeGeneratorTheme = "light" | "dark";

export type ReadmeGeneratorMobileView = "editor" | "preview";

export type ReadmeGeneratorDownloadState = "idle" | "copying" | "downloading";

export interface ReadmeTemplate {
  id: string;
  name: string;
  description: string;
  content: string;
}
