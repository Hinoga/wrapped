export function collectPhotoNames(scenes) {
  return [...new Set(scenes.flatMap((scene) => scene.photos ?? []))]
}
