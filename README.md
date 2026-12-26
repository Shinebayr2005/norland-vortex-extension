# Norland Vortex Extension

Adds [Norland](https://store.steampowered.com/app/1857090/) (Steam) to the [Vortex](https://www.nexusmods.com/about/vortex/) mod manager.

- Finds the Steam copy of the game.
- Installs mods next to `Norland.exe`.
- Puts mods made as `version.dll` or `avrt.dll` in the right place, even if they were packed inside a folder.

## Install by hand

1. Close Vortex.
2. Make a folder named `Norland Vortex Extension` in `%APPDATA%\Vortex\plugins`.
3. Copy `index.js`, `info.json` and `gameart.png` into it and start Vortex.

## Make a release

Put `index.js`, `info.json` and `gameart.png` directly in a zip, not inside a folder. Raise `version` in `info.json` first.

## Tested

Vortex 2.0.2 on Windows 11. Version 0.2.0 loads and finds the game. Installing a mod was tested with version 0.1.0 and Population Mod 1.1. Installing a mod made as `avrt.dll` has not been tested in Vortex yet.

## Credits

The code and picture were made with Claude (Anthropic). Not made or supported by the developers of Norland or by Nexus Mods.

## License

[MIT](LICENSE)
