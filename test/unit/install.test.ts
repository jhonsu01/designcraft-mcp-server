import { describe, expect, it } from 'vitest';
import { resolveInstall } from '../../src/config.js';

describe('install detection (Windows folders and DESIGNCRAFT_DIR)', () => {
  const win = (cli: string, env: NodeJS.ProcessEnv = { ProgramFiles: 'C:\\Program Files' }) => resolveInstall(env, (p) => p === cli, 'win32', 'C:\\Users\\u');
  it('finds designcraft-cli in Program Files and in the ArtCraft Launcher folder', () => {
    expect(win('C:\\Program Files\\DesignCraft\\designcraft-cli.exe').cli).toBe('C:\\Program Files\\DesignCraft\\designcraft-cli.exe');
    expect(win('C:\\Program Files\\ArtCraft\\DesignCraft\\designcraft-cli.exe').cli).toBe('C:\\Program Files\\ArtCraft\\DesignCraft\\designcraft-cli.exe');
  });
  it('takes DESIGNCRAFT_DIR naming a folder called like the app', () => {
    const cli = 'D:\\Tools\\DesignCraft\\designcraft-cli.exe';
    expect(win(cli, { DESIGNCRAFT_DIR: 'D:\\Tools\\DesignCraft' }).cli).toBe(cli);
  });
  it('still takes DESIGNCRAFT_DIR naming the executable itself', () => {
    const cli = 'D:\\Tools\\DesignCraft\\designcraft-cli.exe';
    expect(win(cli, { DESIGNCRAFT_DIR: cli }).cli).toBe(cli);
    const mac = resolveInstall({ DESIGNCRAFT_DIR: '/Applications/DesignCraft.app' }, (p) => p === '/Applications/DesignCraft.app/Contents/MacOS/designcraft-cli', 'darwin', '/Users/u');
    expect(mac.cli).toBe('/Applications/DesignCraft.app/Contents/MacOS/designcraft-cli');
  });
});
