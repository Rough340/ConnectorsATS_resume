const fs = require('fs');
const content = fs.readFileSync('src/features/builder/SectionWizard.tsx', 'utf8');

const start = content.indexOf("case 'leadership':");
const end = content.indexOf("case 'tech_proficiency':"); // Next case
const block = content.substring(start, end).split('\n');

let balance = 0;
for (let i = 0; i < block.length; i++) {
    const line = block[i];
    const opens = (line.match(/<div/g) || []).length;
    const selfCloses = (line.match(/\/>/g) || []).length; // Rough check for self-closing divs
    const closes = (line.match(/<\/div>/g) || []).length;
    
    balance += opens;
    balance -= selfCloses;
    balance -= closes;
    
    console.log(`${i + 1}: [Balance=${balance}] ${line.trim().substring(0, 50)}`);
}
