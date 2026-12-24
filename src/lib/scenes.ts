import type { SceneId } from './scrollState'
import { clamp } from './utils'

interface SceneMeta {
  id: SceneId
  label: string
}

export const SCENES: SceneMeta[] = [
  { id: 'hero', label: 'Presentación' },
  { id: 'experience', label: 'Experiencia' },
  { id: 'projects', label: 'Proyectos' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'about', label: 'Sobre mí' },
  { id: 'contact', label: 'Contacto' },
]

interface SceneStart {
  id: SceneId
  start: number
}

export function measureSceneStarts(story: HTMLElement, distance: number): SceneStart[] {
  const storyTop = story.getBoundingClientRect().top
  const readingLine = window.innerHeight * 0.3

  return SCENES.flatMap(({ id }) => {
    const section = story.querySelector(`[data-scene="${id}"]`)
    if (!section) return []
    const top = section.getBoundingClientRect().top - storyTop - readingLine
    return { id, start: clamp(top / Math.max(1, distance)) }
  })
}

export function sceneFromProgress(progress: number, starts: SceneStart[]) {
  const index = starts.findLastIndex((scene) => progress >= scene.start)
  const scene = starts[index]
  if (!scene) return { id: 'hero' as const, local: 0 }
  const end = starts[index + 1]?.start ?? 1
  return { id: scene.id, local: clamp((progress - scene.start) / (end - scene.start || 1)) }
}
