import {test,expect} from '@playwright/test';
test('mobile boot and vault unlock expose actionable navigation',async({page})=>{
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('/');await expect(page.locator('#vault-screen')).toBeVisible();
await expect(page.locator('#workspace-nav button')).toHaveCount(8);
await page.locator('#vault-password').fill('Long-test-password-12345');
await page.locator('#vault-confirm').fill('Long-test-password-12345');
await page.locator('#vault-submit').click();
await expect(page.locator('#app-shell[data-ready="true"]')).toBeVisible();
await expect(page.locator('#workspace-nav button[data-workspace="Settings"]')).toBeVisible();
await expect(page.locator('#quick-add')).toBeVisible();
expect(errors,'Uncaught initialization errors').toEqual([]);
});

test('mobile workspace controls are actionable',async({page})=>{
await page.goto('/');await page.locator('#vault-password').fill('Long-test-password-12345');await page.locator('#vault-confirm').fill('Long-test-password-12345');await page.locator('#vault-submit').click();
await expect(page.locator('#app-shell[data-ready="true"]')).toBeVisible();
for(const name of ['Calendar','Settings','Journal']){const nav=page.locator('#workspace-nav button[data-workspace="'+name+'"]');await expect(nav).toBeVisible();await nav.click();await expect(page.locator('#workspace-title')).toHaveText(name)}
await page.locator('#quick-add').click();await expect(page.locator('#workspace-title')).toHaveText('Journal');
});
