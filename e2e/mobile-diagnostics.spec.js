import {test,expect} from '@playwright/test';
test('mobile boot exposes workspace navigation and quick-add controls',async({page})=>{
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('/');
await expect(page.locator('#vault-screen')).toBeVisible();
await expect(page.locator('#workspace-nav button')).toHaveCount(8);
await expect(page.locator('#quick-add')).toHaveCount(1);
expect(errors,'Uncaught mobile initialization errors').toEqual([]);
await page.locator('#vault-password').fill('Long-test-password-12345');
await page.locator('#vault-confirm').fill('Long-test-password-12345');
await page.locator('#vault-submit').click();
await expect(page.locator('#app-shell')).toBeVisible();
await expect(page.locator('#workspace-nav button[data-workspace="Settings"]')).toBeVisible();
await expect(page.locator('#quick-add')).toBeVisible();
});
