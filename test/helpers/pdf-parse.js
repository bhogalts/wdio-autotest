import { readdirSync, readFileSync } from 'fs';
import pdf from 'pdf-parse';
//



pdfFolder = path.join(__dirname, './projectDownloads/floorQuote/')
readdirSync(pdfFolder).forEach(file => {
    if ((path.basename).indexOf(JobID) > 0)
        return path.basename()
        else{
            "-file name not found"
        }

});



//path.join(__dirname, './projectDownloads/floorQuote/' + pdfName)
//let dataBuffer = readFileSync('C:/ILG/qa/hds-wdio-tests/projectDownloads/floorQuote/QuoteDesignSummaryBuyerByCategoryRollup(Quote_601268).pdf');

pdf(dataBuffer).then(function (data) {
    // number of pages
    console.log(data.numpages);
    // number of rendered pages
    console.log(data.numrender);
    // PDF info
    console.log(data.info);
    // PDF metadata
    console.log(data.metadata);
    // PDF.js version
    // check https://mozilla.github.io/pdf.js/getting_started/
    console.log(data.version);
    // PDF text
    console.log(data.text);

});