// Run each check on a freshly loaded app in an isolated Playwright context.
import assert from "node:assert/strict";

export const checks = {
  async U04(page) {
    const other = await page.context().newPage();
    try {
      await other.goto(page.url());
      const tabs = [page, other];
      await Promise.all(tabs.map(async (tab, index) => {
        for (let round = 0; round < 12; round++) {
          await tab.locator("#color-grid button").nth(index).press("Enter");
          await tab.locator("#color-next").press("Enter");
        }
      }));
      for (const tab of tabs) await tab.focus("#color-save");
      await Promise.all(tabs.map(tab => tab.keyboard.press("Enter")));
      await page.locator("#color-saved .saved-run").nth(1).waitFor({state:"attached",timeout:3500});
      await page.reload();
      assert.equal(await page.locator("#color-saved .saved-run").count(), 2);
    } finally { await other.close(); }
  },
  async S02(page) {
    for (let round=0;round<12;round++) {
      await page.locator("#color-grid button").first().press("Enter");
      await page.locator("#color-next").press("Enter");
    }
    await page.click("#color-save");
    await page.locator("#color-saved .saved-run").waitFor();
    await page.locator("#completion-clear:enabled").waitFor();
    const snapshot=()=>page.evaluate(()=>JSON.stringify(localStorage));
    const saved=await snapshot();
    for(const selector of ["#color-saved .saved-run button","#history-clear-all","#completion-clear"]) {
      const opener=page.locator(selector).first();
      for (const escape of [true,false]) {
        // Model touch activation without implicit focus on WebKit.
        await opener.evaluate(el=>{document.activeElement.blur();el.click();});
        const dialog=page.locator("dialog[open]");
        await dialog.waitFor();
        if (escape) await page.keyboard.press("Escape");
        else await dialog.getByRole("button",{name:"취소",exact:true}).click();
        await dialog.waitFor({state:"detached"});
        assert.equal(await opener.evaluate(el=>el===document.activeElement),true);
        assert.ok(await snapshot()===saved,"Cancellation must leave the stored result intact");
      }
    }
  },
  async K12(page) {
    await page.setViewportSize({width:390,height:844});
    await page.click("[data-tab=memory]");
    await page.click("#memory-start");
    const tile=page.locator(".memory-tile").first();
    await page.locator(".memory-tile:enabled").first().waitFor();
    // Sequences do not repeat a square. This ends round 1 in at most two inputs.
    await tile.press("Enter");
    if(await tile.isEnabled()) await tile.press("Enter");
    const next=page.locator("#memory-start");
    assert.equal(await next.innerText(), "다음 순서 보기");
    assert.ok(await next.evaluate(el=>{
      const r=el.getBoundingClientRect();
      return document.activeElement===el && r.top>=-1 && r.bottom<=innerHeight+1;
    }),"The focused next-round button must be visible");
  },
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
