# How the puzzles work (for authors)

The puzzle engine is `pz-engine.js`. All puzzle content is data:
- `pz-chapters.js`: Islamic studies 1–3, Arabic 1–3, and the drawing kit (`NurPZ.kit`) the other files use
- `pz-extra.js`: Islamic studies 4–5, Arabic 4–5
- `pz-quran.js`: Quran 1–5
- `pz-hadith.js`: Hadith 1–5
- `pz-kit2.js`: extra drawing helpers (a figure, a stream, a trail, a coin) for levels 6 and up
- `pz-islamic2.js`, `pz-quran2.js`, `pz-arabic2.js`, `pz-hadith2.js`: levels 6 and up of each subject. The goal is 25 levels per subject, added in batches, easier ones first.

No prophet is drawn. A prophet's story shows his world instead: his staff, the ark, his people.

Every subject now plays only these authored levels. The old ink-pipe tile puzzle and the random fact cards are no longer used. A subject has as many levels as are written for it, and the level list, the "Level x of N" line and the end screen follow that number.

## The rule for every level
The player must **do** what the ayah or hadith says, so that the text on the result card names what they just did. For example, in Quran 24:35 the player puts the lamp in the glass, the glass in the niche, and the olive tree where both the morning and the evening sun reach it. Any verse or hadith must be checked against quran.com or sunnah.com, and the lesson's `src` names the reference.

## What each subject plays
| Subject | Levels |
|---|---|
| Islamic studies | 1 Dhuhr by the shortest shadow · 2 the qibla from the sun over the Kaaba · 3 Asr by measuring a shadow · 4 the white thread and the black thread (2:187, Bukhari 1916) · 5 night comes from the east: iftar (Bukhari 1954) · 6 wudu in the order of the verse (5:6) · 7 zakat al-fitr: a saʿ before the ʿEid prayer (Bukhari 1503) · 8 bismillah, the right hand, what is near you (Bukhari 5376) · 9 Hājar's seven runs and Zamzam (Bukhari 3364, 2:158) · 10 Jumuʿa: leave trade, then spread through the land (62:9–10) |
| Arabic | 1 letter forms by position (قلم) · 2 the six letters that never join forward (نور) · 3 dots on one shared skeleton (بيت) · 4 sun and moon letters · 5 one root, a family of words (ك ت ب) · 6 short vowels change the word: عَلَم عِلْم عَلِمَ · 7 the long vowels ا و ي: نار نور فيل · 8 the shadda: دَرَسَ/دَرَّسَ, كَسَرَ/كَسَّرَ · 9 سلام, written right to left · 10 ة for women: مُعَلِّمَة, طَالِبَة |
| Quran | 1 light upon light (24:35) · 2 every living thing from water (21:30) · 3 the bee (16:68–69) · 4 like the old date stalk (36:39) · 5 one grain, seven ears (2:261) · 6 two of every kind into the ark (11:40) · 7 twelve springs from the stone (2:60) · 8 the ant: enter your dwellings (27:18) · 9 Yūnus calls in the darknesses (21:87–88) · 10 Ibrāhīm's four birds (2:260) |
| Hadith | 1 actions are by intentions (Bukhari 1) · 2 the thorny branch (Bukhari 652) · 3 water for a thirsty dog (Bukhari 2363) · 4 the strong one controls himself in anger (Bukhari 6114) · 5 like a building, each part holding the other (Bukhari 481) · 6 feed the hungry, visit the sick, free the captive (Bukhari 5649) · 7 whoever plants a tree (Bukhari 2320) · 8 the upper hand (Bukhari 1429) · 9 love for your brother (Bukhari 13) · 10 learn the Qur'an and teach it (Bukhari 5027) |

## The four moves
1. **Rearrange.** Drag a panel onto an empty place or swap it with another panel.
2. **Zoom.** `zoom:[{x,y,r,to}]` is a hotspot. Tapping it steps into scene `to`. `up:'scene'` adds the ⤺ button that steps back out. `tap:[{x,y,r,set}]` changes the scene in place (the sun moving, time passing).
3. **Layers.** `peels:[{x,y,w,h,make,keep,left}]` is a region you can drag out of a frame as its own scene `make`. `left` is the scene the frame shows once it has been taken out. `accept:{sceneName:resultScene}` lets a panel take a dropped panel or layer and change.
4. **Continuity.** `ports:[{e:'l'|'r'|'t'|'b', at:0-300, k:'kind'}]` are the places on a panel's edge where something leaves or enters. If two neighbouring panels have ports of the same kind at the same spot on their shared edge, the flow continues across. `src:['kind']` starts a flow. `sink:1` takes a flow in without passing it on. `power:[{k,e?,at?,to}]` swaps the scene while that flow enters, and `power:[{all:[{k,e},{k,e}],to}]` swaps it only while every listed flow arrives at once (the olive tree needs the sun from both sides).

## A level
```js
{id:'nur',grid:[2,3],par:6,reveal:'نور',
 title:{ar,en,nl}, hint:{ar,en,nl},
 cards:[{id:'niche',scene:'q_niche',at:5}, ...],    // at = slot index, row by row from top left
 goal:{scene:{niche:'q_nicheLit'}, powered:[ids], seq:[ids]},
 keep:['ids that stay in the final picture'],        // optional; default: every panel the answer used
 onSolve:{id:'scene'},
 sol:[['move','sunE',0],['drop','lamp','glass'],['zoom','well'],['tap','sky'],['up','trav'],['peel','man','h_khuff','well']],
 learn:{h, ar:'full Arabic text', key:'the short line written across the board', tr:{en,nl}, p:{ar,en,nl}, src:{ar,en,nl}}}
```

## When a level is solved
The panels that took no part in the answer fade and sink away, the answer glows, and `learn.key` is written across the board. Then the result card opens with the full text, its translation and what the player just did. Tapping the board skips straight to the card.

## Testing
Every level carries `sol`, the author's solution. `NurPZ.step(step)` plays one step, and `NurPZ.isSolved()` checks the goal. The test run plays every solution in a browser and checks that no level starts already solved.

## Admin settings the engine reads
`window.NUR_SETTINGS.hints` ('on' or 'off'; there is no hint timer, a hint is open straight away) and `difficulty` ('easy' always shows hotspot glints, 'hard' hides them).
