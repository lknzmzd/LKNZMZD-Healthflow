import {expect} from '@playwright/test';
export async function createVault(page,password='Long-test-password-12345'){
  await page.goto('/');
  await expect(page.locator('#vault-screen')).toBeVisible();
  await page.locator('#vault-password').fill(password);
  await page.locator('#vault-confirm').fill(password);
  await page.locator('#vault-submit').click();
  await expect(page.locator('#app-shell[data-ready="true"]')).toBeVisible();
  await expect(page.locator('#workspace-nav button')).toHaveCount(8);
}
export async function openWorkspace(page,name){
  await expect(page.locator('#app-shell[data-ready="true"]')).toBeVisible();
  const button=page.locator('#workspace-nav').locator('button').filter({hasText:new RegExp('\\b'+name+'\\b')});
  await expect(button).toBeVisible();
  await button.click();
  await expect(page.locator('#workspace-title')).toHaveText(name);
}
