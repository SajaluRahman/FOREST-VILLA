import { create } from 'zustand'

export type Page = 'home' | 'about' | 'projects' | 'contact'
export type ProjectId = string | null

interface StoreState {
  page: Page
  setPage: (page: Page) => void
  selectedProject: ProjectId
  setSelectedProject: (id: ProjectId) => void
  projectModalOpen: boolean
  setProjectModalOpen: (open: boolean) => void
}

export const useStore = create<StoreState>((set) => ({
  page: 'home',
  setPage: (page) => set({ page }),
  selectedProject: null,
  setSelectedProject: (id) => set({ selectedProject: id, projectModalOpen: !!id }),
  projectModalOpen: false,
  setProjectModalOpen: (open) => set({ projectModalOpen: open, ...(open ? {} : {selectedProject: null}) }),
}))