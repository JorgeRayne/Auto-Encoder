import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('https://playwright.dev/');
//await page.pdf({ path: 'page.pdf', format: 'A4' });
await page.screenshot({ path: `example.png` });
await browser.close();