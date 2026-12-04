import fs from 'fs';

const paths = process.argv;
const filePath = paths[2];

fs.readFile(filePath, 'utf-8', (err, data) => {
    if(err) throw err;
    try {
        const dataArray = data.toLowerCase().split(/\r?\n/);
        let dataObject = {};

        dataArray.forEach(data => {
            dataObject[data] = (dataObject[data] || 0) + 1;
        })
        writeFiles([dataObject]);
    } catch (error) {
        throw error;
    }
})

const formatFinalText = (contents) => {
    return contents
        .map(content =>
            Object.keys(content)
                .filter(key => key !== '')
                .map(key => `${key}: ${content[key]}`)
                .join(', ')
        )
        .join(', ');
}

const writeFiles = async (content) => {
    try {
        const filteredContent = formatFinalText(content);
        const writeFilePath = "./files/output/updated-grocery-list.txt";
        return await fs.promises.writeFile(writeFilePath, filteredContent);
    } catch (error) {
        throw error;
    }

}