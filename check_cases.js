const fs = require('fs');
const content = fs.readFileSync('src/features/builder/SectionWizard.tsx', 'utf8');

function count(str, pattern) {
    const regex = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    return (str.match(regex) || []).length;
}

const cases = content.match(/case '[^']+':/g);
for (let i = 0; i < cases.length; i++) {
    const start = content.indexOf(cases[i]);
    const end = (i < cases.length - 1) ? content.indexOf(cases[i+1]) : content.indexOf('default:');
    const block = content.substring(start, end);
    
    const opens = count(block, '<div');
    const closes = count(block, '</div>');
    
    if (opens !== closes) {
        console.log(`Unbalanced case: ${cases[i]} - Open=${opens}, Close=${closes}`);
    }
}

// Also check the default case
const defaultStart = content.indexOf('default:');
const defaultBlock = content.substring(defaultStart);
const dOpens = count(defaultBlock, '<div');
const dCloses = count(defaultBlock, '</div>');
if (dOpens !== dCloses) {
    console.log(`Unbalanced case: default - Open=${dOpens}, Close=${dCloses}`);
}
