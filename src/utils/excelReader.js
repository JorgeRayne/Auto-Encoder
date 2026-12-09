1

async function readExcel() {
    try {
        const row = await readXlsxFile('public/8_PERCENT_LIST_OF_QC_PALERO.xlsx');
        return row[1]?.data.slice(1);
    } catch (error) {
        console.error('Error reading Excel:', error);
    }
}

readExcel()

export default readExcel;