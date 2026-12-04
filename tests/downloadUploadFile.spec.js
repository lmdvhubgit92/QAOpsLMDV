const ExcelJs = require('exceljs');
const {test, expect} = require("@playwright/test");

async function updateExcel(searchText, replaceText, change, filePath) 
{
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath)
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet, searchText, change);
    const cell = worksheet.getCell(output.row, output.column+change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
    return output;
}

async function readExcel(worksheet, searchText)
{
    let output = {row:-1, column:-1};
    worksheet.eachRow( (row, rowNumber)=>
        {
                row.eachCell((cell,colNumber)  =>
            {
                if(cell.value === searchText)
                    {
                        output.row = rowNumber;
                        output.column = colNumber;
                    }

            })
        })
    return output;
}

//
test("E2E File download and upload using ExcelJS", async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", {name: "Download"}).click();
    const download = await downloadPromise;
    const filePath = "/Users/Luis Manuel/Downloads/download.xlsx";
    await download.saveAs(filePath);

    await updateExcel( "Papaya", "2000", { rowChange:0, colChange:2 }, filePath );
    await page.locator("#fileinput").setInputFiles(filePath);

    const desiredLocator =  await page.getByText("Papaya");
    const desiredRow = await page.getByRole("row").filter({ has : desiredLocator });
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText("2000");

})
