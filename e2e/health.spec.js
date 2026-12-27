import {test,expect} from '@playwright/test';
test('health workspace renders follow-up reminders without undefined labels',async({page})=>{
await page.goto('/');await page.locator('#vault-password').fill('Long-test-password-12345');await page.locator('#vault-confirm').fill('Long-test-password-12345');await page.locator('#vault-submit').click();await expect(page.locator('#app-shell')).toBeVisible();
await page.locator('#workspace-nav button[data-workspace="Calendar"]').click();
await page.locator('#nav button').filter({hasText:'FollowUp'}).click();
await page.locator('#entry [name="title"]').fill('Call clinic');await page.locator('#entry [name="notes"]').fill('Confirm appointment');await page.locator('#save').click();
await page.locator('#workspace-nav button[data-workspace="Health"]').click();
await expect(page.locator('#daily-reminders')).toContainText('Call clinic');await expect(page.locator('#daily-reminders')).not.toContainText('undefined');
});
test('vault creation never stores plaintext workout in localStorage',async({page})=>{
await page.goto('/');await page.locator('#vault-password').fill('Long-test-password-12345');await page.locator('#vault-confirm').fill('Long-test-password-12345');await page.locator('#vault-submit').click();
await page.locator('#quick-add').click();await page.locator('#entry [name="activity"]').fill('Confidential walking record');await page.locator('#entry [name="minutes"]').fill('35');await page.locator('#save').click();
const snapshot=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));expect(snapshot['healthflow.vault.v1']).toBeTruthy();expect(JSON.stringify(snapshot)).not.toContain('Confidential walking record');
});
