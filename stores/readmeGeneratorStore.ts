import { create } from "zustand";
import {
  README_GENERATOR_DEFAULT_TEMPLATE_ID,
  README_TEMPLATES,
} from "@/constants/readmeTemplates";
import type {
  ReadmeGeneratorDownloadState,
  ReadmeGeneratorMobileView,
} from "@/types/readme-generator";

const DEFAULT_MARKDOWN =
  README_TEMPLATES.find((template) => template.id === README_GENERATOR_DEFAULT_TEMPLATE_ID)
    ?.content ?? "";

export interface ReadmeGeneratorState {
  markdown: string;
  activeTemplateId: string;
  isSidebarOpen: boolean;
  mobileView: ReadmeGeneratorMobileView;
  downloadState: ReadmeGeneratorDownloadState;
  setMarkdown: (markdown: string) => void;
  setTemplate: (templateId: string, markdown: string) => void;
  setSidebarOpen: (isOpen: boolean) => void;
  toggleSidebar: () => void;
  setMobileView: (view: ReadmeGeneratorMobileView) => void;
  setDownloadState: (state: ReadmeGeneratorDownloadState) => void;
  reset: () => void;
}

export const useReadmeGeneratorStore = create<ReadmeGeneratorState>((set) => ({
  markdown: DEFAULT_MARKDOWN,
  activeTemplateId: README_GENERATOR_DEFAULT_TEMPLATE_ID,
  isSidebarOpen: true,
  mobileView: "editor",
  downloadState: "idle",
  setMarkdown: (markdown) => set({ markdown }),
  setTemplate: (templateId, markdown) => set({ activeTemplateId: templateId, markdown }),
  setSidebarOpen: (isSidebarOpen) => set({ isSidebarOpen }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setMobileView: (mobileView) => set({ mobileView }),
  setDownloadState: (downloadState) => set({ downloadState }),
  reset: () =>
    set({
      markdown: DEFAULT_MARKDOWN,
      activeTemplateId: README_GENERATOR_DEFAULT_TEMPLATE_ID,
      downloadState: "idle",
      mobileView: "editor",
    }),
}));
