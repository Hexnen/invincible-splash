# Moinen's Invincible: Comic Splash

[![Foundry VTT v14](https://img.shields.io/badge/Foundry_VTT-v14-f06a2f)](https://foundryvtt.com)
[![Latest release](https://img.shields.io/github/v/release/Hexnen/invincible-splash?label=release)](https://github.com/Hexnen/invincible-splash/releases/latest)

Comic-book splash words after every roll of the Invincible system. Each roll gets a word sized to how good it was, a
rarity ribbon, a sixes badge and a stress badge for pushes. Rare successes take over the whole screen.

> This module is now part of [Moinen's Invincible - Plus Ultra](https://github.com/Hexnen/invincible-plus-ultra).
> If you use Plus Ultra, disable this one; its settings are copied over once.

![A full-screen SMASH! splash with a rarity ribbon and a 4x sixes badge](docs/images/fullscreen-splash.webp)
<sub>A rare result: the full-screen splash with its rarity ribbon ("1 in 115") and the sixes badge.</sub>

## Features

| | |
|---|---|
| **Splash words** | A word after each roll, chosen by the roll and sized by how strong it was |
| **Milestones** | A hero's first success, first double and personal best get their own ribbon |
| **Rarity ribbon** | How unlikely the result was, for example "1 in 2.5" |
| **Badges** | Sixes rolled, and stress taken when you push |
| **Over the token or on screen** | Over the roller's token, or centred on screen; falls back to the screen when the token is out of view |
| **Full screen for rare successes** | From a threshold you choose |
| **Chat badge** | The rarity ribbon on the roll card too |

## How it looks

![Left: a splash over a hero token. Right: the same roll's chat card with the rarity badge](docs/images/token-splash.webp)
<sub>Left: a success over the roller's token, with the hero's "First double!" milestone. Right: the roll card with the same rarity badge.</sub>

A still picture shows one frame; in play each splash lands, holds and leaves in about two seconds.

## Settings

Every player sets their own splashes: on or off, other players' rolls, placement, size, display time, effects and
motion (follows the system's reduced-motion setting by default). The GM has a few world settings: milestone
tracking and how often the narrator speaks up after a dry spell.

![The module's settings in Configure Settings](docs/images/settings.webp)
<sub>The module's settings. The ones with the person icon are per player.</sub>

## Installation

In Foundry, open **Add-on Modules → Install Module** and paste this manifest URL:

```
https://github.com/Hexnen/invincible-splash/releases/latest/download/module.json
```

**Requirements**

- Foundry VTT v14.
- The Invincible system, version 2.1.8 or newer.
- Recommended: Dice So Nice. The splash waits for the 3D dice to land.

## For module developers

`game.modules.get("invincible-splash").api.preview({ n, sixes, pushed, stress, screen })` shows a splash without a
roll, which helps when you test a scene or a theme. `api.clear()` removes whatever is on screen.

## Credits

An unofficial fan module for the Invincible roleplaying game system.

Made by Hexnen. Bugs and ideas: [issues](https://github.com/Hexnen/invincible-splash/issues).
