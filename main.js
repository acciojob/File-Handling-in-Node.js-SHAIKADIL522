const fs = require('fs');
const csv = require('csv-parser');

const csvFilePath = process.argv[2];
const columnName = process.argv[3];

if (!csvFilePath || !columnName) {
  console.error('Usage: node main.js <csvFilePath> <columnName>');
  process.exit(1);
}

let sum = 0;
let columnExists = false;

fs.createReadStream(csvFilePath)
  .on('error', (err) => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  })
  .pipe(csv())
  .on('headers', (headers) => {
    columnExists = headers.includes(columnName);
  })
  .on('data', (data) => {
    if (!columnExists) return;
    const value = parseFloat(data[columnName]);
    if (!isNaN(value)) {
      sum += value;
    }
  })
  .on('end', () => {
    if (!columnExists) {
      console.log(`Column "${columnName}" not found. The sum of ${columnName} is: 0`);
      return;
    }
    console.log(`The sum of ${columnName} is: ${sum}`);
  });