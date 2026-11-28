# Army of Zombies: Chronicles of Father Johnathan Blackwood

**Version:** `0.12`  
A 2D gothic parallax action-platformer inspired by *Ghosts 'n Goblins*, built with vanilla HTML5 Canvas, Web Audio API synthesis, and zero external runtime dependencies.

## Features
- **6 Campaign Stages + Training Cloister:** Journey from St. Cuthbert's Kirk in Northumbria through Crossmoor, Blackwood, the Firth Viaduct, Old Town Edinburgh, and Edinburgh Cathedral.
- **Classic 3-Tier Vestment System:** Golden Archangel (3-hit) → Iron Templar (2-hit) → Drawers (1-hit).
- **4 Relic Weapons + Rosary Smite:** Crucifix, Holy Water, Broadsword (melee + projectile deflect), and Rapid Daggers, plus a rechargeable screen-clearing Rosary Smite (`E`).
- **Comic-Book Cutscenes & Pilgrimage World Map:** Multi-panel pre/post-stage cutscenes and an interactive route map between stages.
- **Procedural 16-Bit Art & WebAudio Organ:** Offscreen pixel-art sprite/background banks and a multi-track pipe organ sequencer with 18+ synthesized SFX.
- **Keyboard & Gamepad Support:** 8-way keyboard aiming and 360° analog stick aiming.

## Controls
| Action | Keys |
| :--- | :--- |
| Move | `A` / `D` or `←` / `→` |
| Aim Up | `W` / `↑` |
| Kneel / Drop Through Platform | `S` / `↓` (+ `Space` to drop) |
| Jump / Double Jump | `Space` |
| Attack | `J` or `Z` |
| Dodge Roll | `K`, `X`, or `Shift` |
| Switch Relic Weapon | `Q` or `L` |
| Rosary Smite | `E` |
| Pause / Fullscreen (while paused) | `Esc` / `F` |

## Documentation
See [ARCHITECTURE.md](ARCHITECTURE.md) for the full technical architecture, module dependency graph, game loop, and rendering pipeline.
