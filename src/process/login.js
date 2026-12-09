async function Login(page) {
    await page.goto('https://main-v2.iswimsinc.com/login');
    await page.locator('input[name="username"]').fill('VL5TOF');
    await page.locator('input[name="password"]').fill('qwerqwer');
    await page.locator('button[type="submit"]').click();
}

export default Login;