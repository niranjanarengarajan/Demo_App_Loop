const fs = require('fs');
const path = require('path');

function getTestData() {
  const filePath = path.join(__dirname, '../testData/data.json');
  const rawData = fs.readFileSync(filePath);
  const dataArray = JSON.parse(rawData);

  return dataArray;  // return the array
}

module.exports = { getTestData };