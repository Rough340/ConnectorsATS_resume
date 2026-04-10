const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'features', 'templates', 'layouts', 'OliviaTemplate.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// Fix Header
content = content.replace(/<h3 className="text-\[12px\] font-black text-slate-800 uppercase tracking-wide">\{intern\.role\} \/ \{intern\.company\}<\/h3>/g, 
`{(intern.role || intern.company) && (
                     <h3 className="text-[12px] font-black text-slate-800 uppercase tracking-wide">
                       {intern.role}{intern.role && intern.company && ' / '}{intern.company}
                     </h3>
                   )}`);

// Fix Dates
content = content.replace(/<p className="text-\[10px\] text-slate-400 italic mb-2">\{intern\.startDate\} - \{intern\.endDate\}<\/p>/g,
`{(intern.startDate || intern.endDate) && (
                     <p className="text-[10px] text-slate-400 italic mb-2">
                       {intern.startDate}{intern.startDate && intern.endDate && ' - '}{intern.endDate}
                     </p>
                   )}`);

fs.writeFileSync(filePath, content);
console.log('Fixed OliviaTemplate');
