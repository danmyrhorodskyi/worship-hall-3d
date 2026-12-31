import { hall1Definition } from './hall1.js';
import { hall2Definition } from './hall2.js';

/**
 * Registry of available 3D cutaway halls shown in the navigation menu.
 *
 * To add a new hall:
 * 1. Create `src/halls/hallN.js` exporting a hall definition object with:
 *    `{ id, name, shortName, subtitle, meta, badge, iconType, fogDensity, controls, defaultPreset, cameraPresets, moods, toggles, build(scene) }`
 * 2. Import it here and append it to `HALLS`.
 */
export const HALLS = [hall1Definition, hall2Definition];

export function getHallById(id) {
  return HALLS.find((h) => h.id === id) || HALLS[0];
}
