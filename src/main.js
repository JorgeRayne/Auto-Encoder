import { chromium } from "playwright";
import Login from "./process/login.js";

const browser = await chromium.launch();
const page = await browser.newPage();
await Login(page);
await browser.close();