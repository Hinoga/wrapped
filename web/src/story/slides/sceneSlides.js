import { quoteScene } from './quoteScene.js'
import { momentScene } from './momentScene.js'
import { pickScene } from './pickScene.js'
import { mosaicScene } from './mosaicScene.js'

const BUILDERS = { quote: quoteScene, moment: momentScene, pick: pickScene, mosaic: mosaicScene }

export function sceneSlides({ config }) {
  return config.scenes.map((scene, index) => BUILDERS[scene.type](scene, index, config.photos, config.names))
}
