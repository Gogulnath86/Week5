import {test} from '@playwright/test';
import credentials from "../../data/testdata.json";

test.describe.serial("Serial way of execution",async () => {

for(let i=0;i<credentials.length;i++)
{
test(`learn parameterisation ${credentials[i].TcaseId}`,async({page})=>{

await page.goto("https://orgfarm-46a0182118-dev-ed.develop.my.salesforce.com/")

await page.getByRole('textbox',{name:'Username'}).fill(credentials[i].Username);

await page.getByRole('button',{name:'Log In'}).click();

await page.getByRole('textbox',{name:'Password'}).fill(credentials[i].Password);

await page.getByRole('button',{name:'Log In'}).click();

})
}
})
