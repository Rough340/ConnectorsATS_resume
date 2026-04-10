const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'features', 'templates', 'layouts', 'OliviaTemplate.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const targetStr = `{data.certifications.map((cert, i) => <li key={i}>{cert}</li>)}`;
const replaceStr = `{data.certifications.map((cert, i) => <li key={i} className="text-[11px] leading-[1.7] text-slate-600">{cert}</li>)}`;

if (content.includes(targetStr)) {
    content = content.replace(targetStr, replaceStr);
    fs.writeFileSync(filePath, content);
    console.log('Successfully patched OliviaTemplate.tsx');
} else {
    console.log('Target string not found in OliviaTemplate.tsx');
}
