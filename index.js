// Vortex support for Norland - https://www.nexusmods.com/norland
const path = require('path');
const { util } = require('vortex-api');

const GAME_ID = 'norland';
const STEAMAPP_ID = '1857090';
const EXE = 'Norland.exe';
const PROXY_DLLS = ['version.dll', 'avrt.dll'];

function isProxyDll(file) {
  return PROXY_DLLS.includes(path.basename(file).toLowerCase());
}

function findGame() {
  return util.GameStoreHelper.findByAppId([STEAMAPP_ID]).then(game => game.gamePath);
}

// Mods that are a version.dll or avrt.dll: it has to sit right next to Norland.exe,
// whatever folder it was packed in. Readme files are left out of the game folder.
function testSupported(files, gameId) {
  return Promise.resolve({
    supported: gameId === GAME_ID && files.filter(isProxyDll).length === 1,
    requiredFiles: [],
  });
}

function install(files) {
  const dll = files.find(isProxyDll);
  const root = path.dirname(dll);
  const isDoc = file => /\.(txt|md|pdf)$/i.test(file);
  const instructions = files
    .filter(file => !/[\\/]$/.test(file) && !isDoc(file))
    .filter(file => root === '.' || file.startsWith(root + path.sep))
    .map(file => ({
      type: 'copy',
      source: file,
      destination: root === '.' ? file : path.relative(root, file),
    }));
  return Promise.resolve({ instructions });
}

function main(context) {
  context.registerGame({
    id: GAME_ID,
    name: 'Norland',
    mergeMods: true,
    queryPath: findGame,
    supportedTools: [],
    queryModPath: () => '',
    logo: 'gameart.png',
    executable: () => EXE,
    requiredFiles: [EXE],
    environment: { SteamAPPId: STEAMAPP_ID },
    details: { steamAppId: Number(STEAMAPP_ID), nexusPageId: GAME_ID },
  });
  context.registerInstaller('norland-version-dll', 25, testSupported, install);
  return true;
}

module.exports = { default: main };
