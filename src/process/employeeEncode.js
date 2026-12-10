async function encoder( page, empoyees ) {
    // await page.getByRole('link', { name: '  Attendance' }).click();
    // await page.getByRole('link', { name: 'Event Attendance' }).click();
    // await page.getByRole('button', { name: ' Options ' }).click();
    // await page.getByRole('link', { name: ' Participants' }).click();
    // await page.getByRole('link', { name: ' Add Participants' }).click();
    // await page.getByRole('searchbox', { name: 'Search', exact: true }).click(); 
    
    await page.getByRole('link', { name: '  Attendance' }).click();
    await page.getByRole('link', { name: 'Event Attendance' }).click();
    await page.getByRole('row', { name: '+  Options  EVT-000001 QC 8' }).getByRole('button').click();
    await page.getByRole('link', { name: ' Participants' }).click();
    await page.getByRole('link', { name: ' Add Participants' }).click();
    await page.getByRole('searchbox', { name: 'Search', exact: true }).click();
};

export default encoder;