import {openWorkspace} from './helpers.js';
import {test,expect} from '@playwright/test';
test('sharing requires explicit preview and consent, then invalidates after health record changes',async({page})=>{
await page.goto('/');await page.locator('#vault-password').fill('Long-test-password-12345');await page.locator('#vault-confirm').fill('Long-test-password-12345');await page.locator('#vault-submit').click();await expect(page.locator('#app-shell')).toBeVisible();
await openWorkspace(page,'Settings');await page.locator('[data-integration-scope="wellness_summary"]').check();await page.locator('#integration-download').click();await expect(page.locator('#integration-status')).toContainText('Preview');
await page.locator('#integration-preview-button').click();await expect(page.locator('#integration-preview')).toContainText('wellness_summary');await page.locator('#integration-consent').check();
await openWorkspace(page,'Journal');await page.locator('#nav button').filter({hasText:'Workout'}).click();await page.locator('#entry [name="activity"]').fill('Walking');await page.locator('#entry [name="minutes"]').fill('25');await page.locator('#save').click();
await openWorkspace(page,'Settings');await expect(page.locator('#integration-consent')).not.toBeChecked();await expect(page.locator('#integration-preview')).toBeEmpty();
});
test('vault stays locked after wrong password',async({page})=>{await page.goto('/');await page.locator('#vault-password').fill('Long-test-password-12345');await page.locator('#vault-confirm').fill('Long-test-password-12345');await page.locator('#vault-submit').click();await expect(page.locator('#app-shell')).toBeVisible();await page.locator('#lock-now').click();await page.locator('#vault-password').fill('incorrect-password');await page.locator('#vault-submit').click();await expect(page.locator('#vault-screen')).toBeVisible();await expect(page.locator('#app-shell')).toBeHidden()});
