// Run each check on a freshly loaded app in an isolated Playwright context.
import assert from "node:assert/strict";

export const checks = {
  async H08(page) {
    for (let n = 0; n < 12; n++) {
      await page.click("#color-grid button");
      await page.click("#color-next");
    }
    await page.click("#color-save");
    const remove = page.locator("#color-saved .saved-run button");
    await remove.waitFor();
    await page.reload();
    const completion = await page.innerText("#completion-status");
    await remove.click();
    const dialog = page.locator("dialog[open]");
    assert(await dialog.isVisible(), "Individual deletion must be confirmed");
    assert.match(await dialog.innerText(), /색/);
    await page.keyboard.press("Escape");
    assert(await remove.isVisible());
    await remove.click();
    await dialog.locator("button").last().click();
    await remove.waitFor({state:"detached"});
    await page.reload();
    assert.equal(await remove.count(), 0);
    assert.equal(await page.innerText("#completion-status"), completion);
  },
};
