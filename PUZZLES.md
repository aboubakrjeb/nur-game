# How the puzzles work (for authors)

The puzzle engine is `pz-engine.js`. All puzzle content is data in `pz-chapters.js`. To add a chapter for a subject, you add scenes and a chapter there; the engine doesn't change.

## What each subject plays now
| Subject | Levels 1 to 3 | Levels 4 to 6 | Levels 7 to 20 |
|---|---|---|---|
| Islamic studies | **The keeper of time**: Dhuhr by the shortest shadow, the qibla from the sun over the Kaaba, Asr by measuring a shadow | ink-channel tiles | ink-channel tiles |
| Arabic | **The scribe's lessons**: letter forms by position (قلم), the six letters that never join forward (نور), dots on one shared skeleton (بيت) | ink-channel tiles | ink-channel tiles |
| Quran | the original story chapters (lantern, window, scribe's table, mirror, riad door, ink channels), which end on Qur'an 24:35 and 68:1 | (same chapters) | ink-channel tiles |
| Hadith | ink-channel tiles (no authored chapter yet) | | |

## The four moves
1. **Rearrange.** Drag a panel onto an empty place or swap it with another panel.
2. **Zoom.** `zoom:[{x,y,r,to}]` is a hotspot. Tapping it steps into scene `to`. `up:'scene'` adds the ⤺ button that steps back out.
3. **Layers.** `peels:[{x,y,w,h,make,keep}]` is a region you can drag out of a frame as its own scene `make`. `accept:{sceneName:resultScene}` lets a panel take a dropped panel or layer and change.
4. **Continuity.** `ports:[{e:'l'|'r'|'t'|'b', at:0-300, k:'kind'}]` are the places on a panel's edge where something leaves or enters. If two neighbouring panels have ports of the same kind at the same spot on their shared edge, the flow continues across. `src:['kind']` starts a flow. `power:[{k,e?,at?,to}]` swaps the scene while that flow enters (from that edge, at that height). The new scene can have new ports, so one alignment can set off a chain.

## A level
```js
{id:'dhuhr', grid:[2,2], par:6, reveal:'الظهر',
 title:{ar,en,nl}, hint:{ar,en,nl},
 cards:[{id:'court',scene:'court',at:0}, ...],        // at = slot index, row by row from top left
 goal:{scene:{min:'minD'}, powered:[ids], seq:[ids]}, // seq = consecutive in one row, right to left
 onSolve:{lamp:'lampLit'},
 learn:{h:{..}, ar:'Arabic line', p:{..}, src:{..}}}  // shown on the win screen
```
`NurPZ.list()` returns every authored chapter, for the admin panel.

## Admin settings the engine reads
`window.NUR_SETTINGS.hints` ('on', 'off' or 'delay' with `hintDelay` seconds) and `difficulty` ('easy' always shows hotspot glints, 'hard' hides them).
