const fs = require('fs');
const content = fs.readFileSync('src/features/builder/SectionWizard.tsx', 'utf8');

function count(str, pattern) {
    const regex = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    return (str.match(regex) || []).length;
}

const cases = content.match(/case '[^']+':/g) || [];
for (let i = 0; i < cases.length; i++) {
    const start = content.indexOf(cases[i]);
    const end = (i < cases.length - 1) ? content.indexOf(cases[i+1]) : content.indexOf('default:');
    const block = content.substring(start, end);
    
    const divOpen = count(block, '<div');
    const divClose = count(block, '</div>');
    const selfCloseDiv = count(block, '<div') - count(block, '<div') + (block.match(/<div[^>]*\/>/g) || []).length;

    const braceOpen = count(block, '{');
    const braceClose = count(block, '}');
    
    const bracketOpen = count(block, '(');
    const bracketClose = count(block, ')');

    if (divOpen !== (divClose + (block.match(/<div[^>]*\/>/g) || []).length)) {
        console.log(`Unbalanced Divs: ${cases[i]} - Open=${divOpen}, Close=${divClose}, Self=${(block.match(/<div[^>]*\/>/g) || []).length}`);
    }
    if (braceOpen !== braceClose) {
        console.log(`Unbalanced Braces: ${cases[i]} - Open=${braceOpen}, Close=${braceClose}`);
    }
    if (bracketOpen !== bracketClose) {
        console.log(`Unbalanced Brackets: ${cases[i]} - Open=${bracketOpen}, Close=${bracketClose}`);
    }
}
