import {test} from '@playwright/test';
import jsonparam from "../../../data/jsonparameterization.json"
import dotenv from 'dotenv'
import {parse}  from 'csv-parse/sync';
import {readFileSync} from 'fs';


dotenv.config({path:"data/envParameterization.env"});
let csvDataNew:string[] = parse(readFileSync("data/csvparameterization.csv"),{columns:true});

console.log(csvDataNew);


test(`data parameterization using json`,async({page})=>{

await page.goto(process.env.SBaseurl as string);
await page.locator("//input[@id='username']").fill(process.env.SUsername as string);
await page.locator("//input[@id='password']").fill(process.env.SPassword as string);
await page.locator("//input[@class='decorativeSubmit']").click();

await page.getByRole('link',{name:'CRM/SFA'}).click();
//click leads
await page.getByRole('link',{name:'Leads'}).click();
await page.getByRole('link',{name:'Create Lead'}).click();
await page.locator("//input[@id='createLeadForm_companyName']").fill(jsonparam.companyname);
await page.locator("//input[@id='createLeadForm_firstName']").fill(jsonparam.firstname);
await page.locator("//input[@id='createLeadForm_lastName']").fill(jsonparam.lastname);

await page.locator('#createLeadForm_dataSourceId').selectOption({value:jsonparam.leaddirect});
let market_campaign =  page.locator('#createLeadForm_marketingCampaignId');
await market_campaign.selectOption({value:jsonparam.marketcampaign});

let market_campaign_options =  market_campaign.locator('option');

console.log(await market_campaign_options.count())

let options = await market_campaign.allTextContents();

for(let opt of options)
{
    console.log("the options are ", opt.trim());
    
}

let industrydd = page.locator('#createLeadForm_industryEnumId');
await industrydd.selectOption({value:csvDataNew[0].industry});

await page.locator('#createLeadForm_currencyUomId').selectOption({value:csvDataNew[0].currency});
await page.locator('#createLeadForm_generalCountryGeoId').selectOption({value:csvDataNew[0].country})


let states = page.locator('#createLeadForm_generalStateProvinceGeoId');
await states.selectOption({value:csvDataNew[0].state});

let printstates = states.locator('option');
console.log(await printstates.count());
console.log(await printstates.allTextContents());

await page.locator('//input[@type="submit"]').click();


await page.waitForTimeout(5000);
})
