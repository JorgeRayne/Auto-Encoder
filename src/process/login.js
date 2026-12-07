async function Login(page) {
    await page.goto('https://main-v2.iswimsinc.com/login');
    await page.getByRole('textbox', { name: 'Username' }).fill('VL5TOF');
    await page.getByRole('textbox', { name: 'Username' }).press('Tab');
    await page.getByRole('textbox', { name: 'Password' }).fill('qwerqwer');
    await page.getByRole('button', { name: '  Sign me in' }).click();
    await page.waitForTimeout(3000);
    await page.screenshot({path: 'Iswims.jpg'});
}

export default Login;