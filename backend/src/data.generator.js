const fs = require('fs');

const rows = 50000;
const file = fs.createWriteStream('uploads/data.csv');
file.write('RemittanceNo;ClientID;FranchiseInfo;Remitter;BirthCountry\n');

for (let i = 1; i <= rows; i++) {
  file.write(`REM${i};CID${i};Franchise${i%10};Remitter${i};Country${i%5}\n`);
}
file.end();