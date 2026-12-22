// Run each check with a fresh Playwright page at the app root.
import assert from "node:assert/strict";

export const checks = {
  async R05(page) {
    for (let i = 0; i < 12; i++) {
      await page.locator("#color-grid button").first().click();
      await page.locator("#color-next").click();
    }
    await page.locator("#color-save").click();
    const erase = page.locator("#history-clear-all");
    await erase.click();
    const dialog = page.locator("dialog[open]");
    assert.ok(await dialog.isVisible(), "전체 삭제 확인");
    assert.equal(await dialog.locator("button:focus").innerText(), "취소");
    await page.keyboard.press("Escape");
    await page.reload();
    assert.equal(await page.locator("#color-saved .saved-run").count(), 1);
    await page.locator("#completion-clear").click();
    await dialog.getByRole("button", { name: "취소" }).click();
    assert.match(await page.locator("#completion-status").innerText(), /1\/6/);
    await erase.click();
    await dialog.getByRole("button", { name: "전체 삭제" }).click();
    assert.ok(await erase.isDisabled(), "삭제할 항목이 남지 않음");
  },
  async R12(page) {
    for (let i = 0; i < 12; i++) {
      await page.locator("#color-grid button").first().click();
      await page.locator("#color-next").click();
    }
    await page.locator("#color-save").click();
    await page.locator("#history-clear-all").click();
    await page.locator("dialog[open]").getByRole("button", { name: "전체 삭제" }).click();
    assert.equal(await page.locator("#color-saved .saved-run").count(), 0);
    assert.doesNotMatch(await page.locator("#color-save-status").innerText(), /저장했습니다/);
    assert.ok(await page.locator("#color-save").isEnabled());
    assert.match(await page.locator("#completion-status").innerText(), /1\/6/);
    await page.locator("#color-save").click();
    assert.equal(await page.locator("#color-saved .saved-run").count(), 1);
  },
  async R16(page) {
    const links = page.locator('a[href="https://hyungminyoon1.github.io/web-lab/"]');
    assert.ok(await links.count() > 0);
    for (const link of await links.all()) {
      assert.equal(await link.getAttribute("target"), "_blank");
      assert.match(await link.getAttribute("rel"), /noopener/);
      assert.match(await link.getAttribute("aria-label"), /새 탭/);
    }
    const popup = page.waitForEvent("popup");
    await links.first().click();
    const gallery = await popup;
    await gallery.waitForURL("https://hyungminyoon1.github.io/web-lab/");
    assert.ok(await gallery.locator("#catalog-search").isVisible());
    assert.equal(await gallery.evaluate(() => window.opener), null);
    await gallery.close();
  },
};
