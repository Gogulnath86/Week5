import {test,expect} from '@playwright/test'

test.describe.serial("Leaftaps workflow @regression ",async () => {
    
test('Login functionality of leaf taps1 @smoke', async ({page}) => { //tagging 


await page.goto('https://leaftaps.com/opentaps/control/main')
await page.locator('//input[@name="USERNAME"]').fill('democsr2')
await page.locator('(//input[@class="inputLogin"])[2]').fill('crmsfa')
await page.locator('//input[contains(@class,"decor")]').click()
await page.locator('//a[contains(text(),"CRM")]').click()
})

test.skip('Test annotation using test.skip since environment not working',{tag:"@regression"}, async ({page}) => {
await page.goto('https://leaftaps.com/opentaps/control/main')
await page.locator('//input[@name="USERNAME"]').fill('democsr2')
await page.locator('(//input[@class="inputLogin"])[2]').fill('crmsfa')
await page.locator('//input[contains(@class,"decor")]').click()
await page.locator('//a[contains(text(),"CRM")]').click()
})

test.fixme('Test annotation using test.fixme since the automation code is flaky/ not working @smoke', async ({page}) => {
await page.goto('https://leaftaps.com/opentaps/control/main')
await page.locator('//input[@name="USERNAME"]').fill('democsr2')
await page.locator('(//input[@class="inputLogin"])[2]').fill('crmsfa')
await page.locator('//input[contains(@class,"decor")]').click()
await page.locator('//a[contains(text(),"CRM")]').click()
})


test.fail('Test annotation using test.fail failing the test case intentionally since there is a known bug @smoke', async ({page}) => {
    
await page.goto('https://leaftaps.com/opentaps/control/main')
await page.locator('//input[@name="USERNAME"]').fill('democsr2')
await page.locator('(//input[@class="inputLogin"])[2]').fill('crmsfa')
await expect(page.locator('//input[contains(@class,"decor")]')).toBeDisabled() // negative testing
await page.locator('//input[contains(@class,"decor")]').click() // actual status enabled
await page.locator('//a[contains(text(),"CRM")]').click()
})
})


/* grep command : to run a specific test case


npx playwright test -g "@regression"


npx playwright test --grep "@regression"
 */
