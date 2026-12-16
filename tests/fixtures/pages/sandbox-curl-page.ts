// The Playground /<lang>/sandbox/ and its curl carousel /<lang>/sandbox/curl/?code=<preset> (RSP-26): a pretend page
// sends a request, pretend Chrome DevTools list it, "Copy as cURL (bash)" puts the command on the real clipboard and a
// pretend terminal runs the changed command against a pretend server (site/js/curl-emu.js).
import type { Page, Locator } from '@playwright/test';
import { TID } from '../locators';

export class SandboxCurlPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** The curl carousel with one preset; the clipboard is allowed, as a visitor's browser asks for it on a click. */
  async open(lang: string, code: string): Promise<void> {
    await this.page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await this.page.goto(`/${lang}/sandbox/curl/?code=${code}`);
  }
  async openPlayground(lang: string): Promise<void> {
    await this.page.goto(`/${lang}/sandbox/`);
  }

  // ── the Playground page ──
  get playground(): Locator {
    return this.page.getByTestId(TID.sandboxPage);
  }
  get curlLink(): Locator {
    return this.page.getByTestId(TID.sandboxCurlLink);
  }

  // ── the carousel: presets, steps, task ──
  preset(code: string): Locator {
    return this.page.getByTestId(TID.sbxPreset(code));
  }
  get app(): Locator {
    return this.page.getByTestId(TID.sbxApp);
  }
  step(n: 1 | 2 | 3): Locator {
    return this.page.getByTestId(TID.sbxStep(n));
  }
  get taskTitle(): Locator {
    return this.page.getByTestId(TID.sbxTaskTitle);
  }
  get taskText(): Locator {
    return this.page.getByTestId(TID.sbxTaskText);
  }
  get fold(): Locator {
    return this.page.getByTestId(TID.sbxFold);
  }
  get browserWindow(): Locator {
    return this.page.getByTestId(TID.sbxWindow);
  }

  // ── review 2026-12-13: the presets as a carousel, the creature card link, the art, the browser tabs ──
  get prevPreset(): Locator {
    return this.page.getByTestId('sbx-prev');
  }
  get nextPreset(): Locator {
    return this.page.getByTestId('sbx-next');
  }
  get presetCount(): Locator {
    return this.page.getByTestId('sbx-count');
  }
  get creatureLink(): Locator {
    return this.page.getByTestId('sbx-creature-link');
  }
  get doneCreatureLink(): Locator {
    return this.page.getByTestId('sbx-done-creature-link');
  }
  get hero(): Locator {
    return this.page.getByTestId('sbx-hero');
  }
  get lead(): Locator {
    return this.page.getByTestId('sbx-lead');
  }
  get note(): Locator {
    return this.page.getByTestId('sbx-note');
  }
  browserTab(id: 'chrome' | 'firefox' | 'safari'): Locator {
    return this.page.getByTestId(`sbx-browser-tab-${id}`);
  }
  browserPanel(id: 'chrome' | 'firefox' | 'safari'): Locator {
    return this.page.getByTestId(`sbx-browser-panel-${id}`);
  }

  // ── step 1: the pretend page ──
  get send(): Locator {
    return this.page.getByTestId(TID.sbxSend);
  }
  get demoMessage(): Locator {
    return this.page.getByTestId(TID.sbxDemoMsg);
  }
  field(name: 'name' | 'code' | 'email' | 'password' | 'user'): Locator {
    return this.page.getByTestId(`sbx-f-${name}`);
  }

  // ── step 2: pretend DevTools ──
  get requests(): Locator {
    return this.page.getByTestId(TID.sbxRequest);
  }
  get requestStatuses(): Locator {
    return this.page.getByTestId(TID.sbxRequestStatus);
  }
  get pane(): Locator {
    return this.page.getByTestId(TID.sbxPane);
  }
  paneTab(name: string): Locator {
    return this.page.getByTestId(TID.sbxPaneTab).filter({ hasText: new RegExp(`^${name}$`) });
  }
  get paneBody(): Locator {
    return this.page.getByTestId(TID.sbxPaneBody);
  }
  /** The ⋮ button of each request row (Copilot C10). */
  get requestMore(): Locator {
    return this.page.getByTestId('sbx-request-more');
  }
  get menu(): Locator {
    return this.page.getByTestId(TID.sbxMenu);
  }
  get submenu(): Locator {
    return this.page.getByTestId(TID.sbxSubmenu);
  }
  menuItem(act: 'copy' | 'url' | 'cmd' | 'bash' | 'x'): Locator {
    return this.page.getByTestId(TID.sbxMenuItem(act));
  }

  /** Right-click the request → Copy → Copy as cURL (bash), with the mouse. */
  async copyAsCurl(row = 0): Promise<void> {
    await this.requests.nth(row).click({ button: 'right' });
    await this.menuItem('copy').hover();
    await this.menuItem('bash').click();
  }
  /** The same with the keyboard only: focus the row, Shift+F10, → into Copy, Enter on Copy as cURL (bash). */
  async copyAsCurlByKeyboard(): Promise<void> {
    await this.requests.first().focus();
    await this.page.keyboard.press('Shift+F10');
    await this.page.keyboard.press('ArrowRight');
    await this.page.keyboard.press('Enter');
  }
  async clipboard(): Promise<string> {
    return this.page.evaluate(() => navigator.clipboard.readText());
  }

  // ── step 3: the terminal ──
  get terminal(): Locator {
    return this.page.getByTestId(TID.sbxTerminal);
  }
  get command(): Locator {
    return this.page.getByTestId(TID.sbxCommand);
  }
  get runButton(): Locator {
    return this.page.getByTestId(TID.sbxRun);
  }
  get pasteButton(): Locator {
    return this.page.getByTestId(TID.sbxPaste);
  }
  get waitButton(): Locator {
    return this.page.getByTestId(TID.sbxWait);
  }
  get output(): Locator {
    return this.page.getByTestId(TID.sbxOutput);
  }
  get statusLines(): Locator {
    return this.page.getByTestId(TID.sbxStatusLine);
  }
  get error(): Locator {
    return this.page.getByTestId(TID.sbxError);
  }
  /** -w output (e.g. the bare status code of -w '%{http_code}') */
  get writeOut(): Locator {
    return this.page.getByTestId('sbx-write-out');
  }
  /** The carousel's flags: the short cheat sheet under the terminal (flag → what it does). */
  get flags(): Locator {
    return this.page.getByTestId('sbx-flag');
  }
  flagText(i: number): Locator {
    return this.flags.nth(i).locator('xpath=following-sibling::dd[1]');
  }
  get result(): Locator {
    return this.page.getByTestId(TID.sbxResult);
  }
  /** Paste with the keyboard, as a learner does (Cmd+V on a Mac, Ctrl+V elsewhere). */
  async pasteByKeyboard(): Promise<void> {
    await this.command.focus();
    await this.page.keyboard.press('ControlOrMeta+V');
  }
  async runCommand(text: string): Promise<void> {
    await this.command.fill(text);
    await this.runButton.click();
  }
}
