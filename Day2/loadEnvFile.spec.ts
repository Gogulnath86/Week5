import dotenv from 'dotenv';
import {test} from '@playwright/test';

let filename = process.env.environFileName||"qa"
dotenv.config({path:`data/${filename}.env`})

console.log(process.env.S_Baseurl);
console.log(process.env.S_Username);
console.log(process.env.S_Password);
test('learn parameterisation env file',async({page})=>{
await page.goto(process.env.S_Baseurl as string)
await page.getByRole('textbox',{name:'Username'}).fill(process.env.S_Username as string);
await page.getByRole('button',{name:'Log In'}).click();
await page.getByRole('textbox',{name:'Password'}).fill(process.env.S_Password as string);
await page.getByRole('button',{name:'Log In'}).click();
})
