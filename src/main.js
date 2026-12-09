import { chromium } from "playwright";
import Login from "./process/login.js";
import encoder from "./process/employeeEncode.js";
import readXlsxFile from 'read-excel-file/node';


async function readExcel() {
    try {
        const row = await readXlsxFile('src/public/8_PERCENT_LIST_OF_QC_PALERO.xlsx');
        return row[1]?.data.slice(1);

        // const row = [[123, 'david', null]]
        // return row;
    } catch (error) {
        console.error('Error reading Excel:', error);
    }
}

async function addParticipant(result, participantQueryResult) {
    if(participantQueryResult > 1) {
        return false
    }

    return await result.first().click();
}

async function checkSeachResult(page, participant, searchbox) {
    await searchbox.click();
    await searchbox.fill(participant[1]);
    await page.waitForTimeout(1500);


    const result = await page.locator('li.select2-results__option[role="option"]:visible');
    // await result.waitFor({ state: 'visible', timeout: 3000 });
 
    const searchResult = await result.allInnerTexts()// user for logs

    const queryLength = await result.count()

    if(queryLength > 1) {
        console.log(`Employee ${participant[1]} have multiple entity: ${queryLength}`);
    }
    
    addParticipant(result, queryLength)
    
}


(async () => {

    const participants = await readExcel()

    try {

        const browser = await chromium.launch({headless: false});
        const page = await browser.newPage();

        try {

            await Login(page);
            await encoder(page);

            const searchbox = page.getByRole('searchbox', { name: 'Search', exact: true });

            for (const participant of participants) {
                try {
                    await checkSeachResult(page, participant, searchbox)
                } catch (error) {
                    console.log(error)   
                }
            }


        } catch (error) {
            console.log(error);
        }
    } catch(error){
        console.log(error);
    }
})();