// Run each check on a freshly loaded app in an isolated Playwright context.
import assert from "node:assert/strict";

export const checks = {
  async J14(page) {
    for (let n=0;n<12;n++) {
      await page.locator(".color-tile").first().press("Enter");
      await page.locator("#color-next").press("Enter");
    }
    assert.equal(await page.evaluate(() => document.activeElement.id),"color-result");
    await page.keyboard.press("Enter");
    assert.ok(await page.isVisible("#color-result"));
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.id),"color-save");
    await page.locator("#color-restart").press("Enter");
    assert.ok(await page.isHidden("#color-result"));
  },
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
  async I11(page) {
    await page.setViewportSize({width:680, height:340});
    const first = page.locator("#color-grid button").first();
    await first.evaluate(e => e.scrollIntoView({block:"center"}));
    const visibleFocus = locator => locator.evaluate(e => {
      const r = e.getBoundingClientRect();
      return document.activeElement === e && r.top >= 0 && r.bottom <= innerHeight;
    });
    await first.press("Enter");
    const next = page.locator("#color-next");
    assert(await visibleFocus(next), "Next button outside the viewport");
    await next.press("Enter");
    assert(await visibleFocus(first), "First tile outside the viewport");
    assert.match(await page.innerText("#color-round"), /02/);
  },
};
