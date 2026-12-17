const fs = require('fs');
const csv = require('csv-parser');

const csvFilePath = process.argv[2];
const columnName = process.argv[3];

if (!csvFilePath || !columnName) {
  console.error('Usage: node main.js <csvFilePath> <columnName>');
  process.exit(1);
}

let sum = 0;

fs.createReadStream(csvFilePath)
  .on('error', (err) => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  })
  .pipe(csv())
  .on('data', (data) => {
    const value = parseFloat(data[columnName]);
    if (!isNaN(value)) {
      sum += value;
    }
  })
  .on('end', () => {
    console.log(`The sum of ${columnName} is: ${sum}`);
  });