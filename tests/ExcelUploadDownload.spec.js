const { test, expect } = require('@playwright/test');
const ExcelJs = require('exceljs');

async function writeExcelTest(searchText,replaceText,change,filePath) {
    
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet,searchText);
    const cell = worksheet.getCell(output.row, output.column+change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet,searchText){
    let output = {row:-1,column:-1};
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            console.log(cell.value);
            if (cell.value == searchText) {
                output.row = rowNumber;
                output.column = colNumber;
            }
        })
    })
    return output; 
}


test('Upload and Download excel validation', async({page})=>
{
    const textSearch = "Mango";
    const updateValue = "777";
    const filePath = "C:/Users/banum/Downloads/download.xlsx";
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button',{name:'Download'}).click();
    const download = await downloadPromise;   
    await download.saveAs(filePath); 
    writeExcelTest(textSearch,updateValue,{rowChange:0,colChange:2},filePath);
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles(filePath);
    const desiredrow = await page.getByRole('row').filter({has:page.getByText(textSearch)});
    await expect(desiredrow.locator("#cell-4-undefined")).toHaveText(updateValue);
    
})