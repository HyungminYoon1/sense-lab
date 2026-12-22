// Playwright checks. Supply a fresh page at the app root for each case.
import assert from "node:assert/strict";

export const checks = {
  async W02(page) {
    await page.setViewportSize({width: 320, height: 740});
    const grid = page.locator('#color-grid');
    let max = 0;
    for (let i = 0; i < 12; i++) {
      await grid.evaluate(el => el.scrollIntoView({block: 'center', behavior: 'instant'}));
      const {count, clipped, x, y} = await grid.evaluate(el => {
        const tiles = [...el.querySelectorAll('button')];
        const colors = tiles.map(t => getComputedStyle(t).backgroundColor);
        const answer = tiles[colors.findIndex(c => colors.indexOf(c) === colors.lastIndexOf(c))];
        const frame = el.closest('.color-arena').getBoundingClientRect();
        const clipped = tiles.some(tile => {
          const b = tile.getBoundingClientRect();
          return b.right > frame.right || b.left < frame.left ||
            !tile.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2));
        });
        const b = answer.getBoundingClientRect();
        return {count: tiles.length, clipped, x: b.x + b.width / 2, y: b.y + b.height / 2};
      });
      assert.ok(!clipped, count + ' tiles must fit without automatic scrolling');
      max = Math.max(max, count);
      await page.touchscreen.tap(x, y);
      await page.locator('#color-next').tap();
    }
    assert.equal(max, 36);
    assert.match(await page.locator('#color-result').innerText(), /12\s*\/\s*12/);
  }
};
