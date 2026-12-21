import {test} from '@playwright/test';
import dataparameter from "../../data/dataParameterization.json"

test(`data parameterization using json`,async({page})=>{

await page.goto("https://leaftaps.com/opentaps/control/main");
await page.locator("//input[@id='username']").fill(dataparameter.username);
await page.locator("//input[@id='password']").fill(dataparameter.password);
await page.locator("//input[@class='decorativeSubmit']").click();

await page.getByRole('link',{name:'CRM/SFA'}).click();
//click leads
await page.getByRole('link',{name:'Leads'}).click();
await page.getByRole('link',{name:'Create Lead'}).click();
await page.locator("//input[@id='createLeadForm_companyName']").fill(dataparameter.companyname);
await page.locator("//input[@id='createLeadForm_firstName']").fill(dataparameter.firstname);
await page.locator("//input[@id='createLeadForm_lastName']").fill(dataparameter.lastname);

await page.locator('#createLeadForm_dataSourceId').selectOption({value:dataparameter.leaddirect});
let market_campaign =  page.locator('#createLeadForm_marketingCampaignId');
await market_campaign.selectOption({value:dataparameter.marketcampaign});

let market_campaign_options =  market_campaign.locator('option');

console.log(await market_campaign_options.count())

let options = await market_campaign.allTextContents();

for(let opt of options)
{
    console.log("the options are ", opt.trim());
    
}

let industrydd = page.locator('#createLeadForm_industryEnumId');
await industrydd.selectOption({value:dataparameter.industry});

await page.locator('#createLeadForm_currencyUomId').selectOption({value:dataparameter.currency});
await page.locator('#createLeadForm_generalCountryGeoId').selectOption({value:dataparameter.Country})


let states = page.locator('#createLeadForm_generalStateProvinceGeoId');
await states.selectOption({value:dataparameter.State});

let printstates = states.locator('option');
console.log(await printstates.count());
console.log(await printstates.allTextContents());

await page.locator('//input[@type="submit"]').click();


await page.waitForTimeout(5000);
})
