import { chromium } from "playwright";
import Login from "./process/login.js";
import encoder from "./process/employeeEncode.js";
import readXlsxFile from 'read-excel-file/node';
import fs from 'node:fs/promises';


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

async function writeLog(participant) {
    try {
        await fs.mkdir('logs', { recursive: true });

        const filePath = 'logs/log.txt';

        try {
            await fs.access(filePath);
        } catch (error) {
            await fs.writeFile(filePath, participant, 'utf-8');
        }

        await fs.appendFile(
            filePath,
            `\n${participant}`,
            'utf-8'
        );

        console.log('Log successfully written.');

    } catch (error) {
        console.error('Failed to write log:', error);
    }
}


async function listSubmit(page) {
    await page.getByRole('link', { name: ' Add' }).click();
    await page.getByRole('button', { name: 'Yes' }).click();

    return true;
}

async function listChuncher(attendees, size) {
    const chunks = [];
    for (let i = 0; i < attendees.length; i += size) {
        chunks.push(attendees.slice(i, i + size));
    }
    return chunks
}

async function addParticipant(result, participantQueryResult) {
    if(participantQueryResult !== 1) {
        return false
    }
    
    await result.first().click();
    
    return true; 
}

async function checkSeachResult(page, participant, searchbox) {
    try {
        await searchbox.click();
        await searchbox.fill(participant[1]);
        await page.waitForTimeout(1500);


        const result = await page.locator('li.select2-results__option[role="option"]:visible:not(.loading-results):not(.select2-results__option--disabled)');
        await result.waitFor({ state: 'visible', timeout: 5000 });
    
        const searchResult = await result.allInnerTexts()// user for logs
        const queryLength = await result.count()

        if(queryLength > 1) {
            console.log(`Employee ${participant[1]} have multiple entity: ${queryLength}`);
        }
        
        if (queryLength === 0) {
            console.log(`No results found: ${participant[1]}`);
            return false;
        }
        return await addParticipant(result, queryLength)
    } catch (error) {
        console.log(`Search failed for ${participant[1]}:`, error.message);

        return false;
    }
    
}


(async () => {

    const participants = await readExcel();
    const chunkParticipants = await listChuncher(participants, 100);

    try {

        const browser = await chromium.launch({headless: false});
        const page = await browser.newPage();

        try {

            await Login(page);
            await encoder(page);

            const searchbox = page.getByRole('searchbox', { name: 'Search', exact: true });

            for (const participantChunk of chunkParticipants) {

                for (const participant of participantChunk) {
                    const success = await checkSeachResult(page, participant, searchbox);
                            
                    if(!success) {
                        console.log(`Skipping ${participant}`);
                        const message = `Employee ${participant} unable to select.`
                        writeLog(message);
                    }
                }
                await listSubmit(page);

                // participantChunk.forEach( async (participant) => {
                //     const success = await checkSeachResult(page, participant, searchbox);
                            
                //     if(!success) {
                //         console.log(`Skipping ${participant}`);
                //     }
                //   }
                // )
                

                // const success = await checkSeachResult(page, participantChunk, searchbox);
                            
                // if(!success) {
                //     console.log(`Skipping ${participantChunk}`);
                // }
            }
            await page.waitForTimeout(3000);

        } catch (error) {
            console.log(error);
        } finally {
            await browser.close();
        }
    } catch(error){
        console.log(error);
    }
})();

// async function test() {
//     const attendees = await readExcel();

//     // console.log('Attendees:', attendees);
//     // console.log('Is array:', Array.isArray(attendees));

//     // const chunks = await listChuncher(attendees, 100);

//     // // chunks.forEach(element => {
//     // //     console.log(element)
//     // // });

//     // for (const participants of chunks) {
//     //     for (const participant of participants) {
//     //         console.log(participant)
//     //     }
//     // }

//     // // console.log('Chunks:', chunks);
//     // console.log('Is chunks array:', Array.isArray(chunks));
//     // console.log('Total chunks:', chunks.length);


//     await writeLog();
//  }
