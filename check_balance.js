const fs = require('fs');
const content = fs.readFileSync('src/features/builder/SectionWizard.tsx', 'utf8');

function count(str, pattern) {
    const regex = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    return (str.match(regex) || []).length;
}

console.log('--- Braces ---');
console.log('{ count:', count(content, '{'));
console.log('} count:', count(content, '}'));

console.log('--- Brackets ---');
console.log('( count:', count(content, '('));
console.log(') count:', count(content, ')'));

console.log('--- Tags ---');
console.log('<div count:', count(content, '<div'));
console.log('</div> count:', count(content, '</div>'));
console.log('<Reorder.Group count:', count(content, '<Reorder.Group'));
console.log('</Reorder.Group> count:', count(content, '</Reorder.Group>'));
console.log('<Reorder.Item count:', count(content, '<Reorder.Item'));
console.log('</Reorder.Item> count:', count(content, '</Reorder.Item>'));

// Check specific section balance (Volunteering)
const volStart = content.indexOf("case 'volunteering':");
const volEnd = content.indexOf("case 'publications':");
const volunteeringBlock = content.substring(volStart, volEnd);

console.log('--- Volunteering Section ---');
console.log('<div count:', count(volunteeringBlock, '<div'));
console.log('</div> count:', count(volunteeringBlock, '</div>'));
console.log('{ count:', count(volunteeringBlock, '{'));
console.log('} count:', count(volunteeringBlock, '}'));
console.log('( count:', count(volunteeringBlock, '('));
console.log(') count:', count(volunteeringBlock, ')'));
