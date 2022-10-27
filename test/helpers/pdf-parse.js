const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse');

module.exports = {

    async convertPDFtoText(jobID = 0) {
        try {
            jobID = await browser.sharedStore.get('quoteID')
            console.log(qoteid);

            const pdfFolder = path.join(__dirname, '../../projectDownloads/floorQuote')   //Quote_601268 C:\ILG\qa\hds-wdio-tests\projectDownloads\floorQuote
            await fs.readdirSync(pdfFolder).forEach(file => {
                if (file.indexOf(jobID) > 0) {
                    //return parsePDF(path.join(pdfFolder, file))
                    let dataBuffer = fs.readFileSync(path.join(pdfFolder, file));
                    return pdf(dataBuffer)
                        .then(data => {
                            const pdfText = (data.text);
                            console.log(pdfText.indexOf("Byr"))
                        });
                }
                else
                    console.error("-JobID_Not_Matched-")
            });
            //let dataBuffer = readFileSync('C:/ILG/qa/hds-wdio-tests/projectDownloads/floorQuote/QuoteDesignSummaryBuyerByCategoryRollup(Quote_601268).pdf');
            //console.log("file------------------- " + file)

            async function parsePDF(file) {
                let dataBuffer = fs.readFileSync(file);
                return pdf(dataBuffer)
                // .then(data => {
                //     const pdfText = (data.text);
                //     //expectToContainText(pdfText, )
                //     console.log(pdfText.indexOf("Byr"))
                // });
            }
        } catch (error) {
            console.error(error)
        }
    },
}