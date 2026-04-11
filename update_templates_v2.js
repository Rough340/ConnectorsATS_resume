const fs = require('fs');
const path = require('path');

const layoutsDir = 'c:/Users/ASUS/Desktop/Resume_builder/src/features/templates/layouts';

const templates = [
  { name: 'JohnTemplate.tsx', type: 'standard_main' },
  { name: 'RobertTemplate.tsx', type: 'standard' },
  { name: 'LaurenTemplate.tsx', type: 'standard' },
  { name: 'MelissaTemplate.tsx', type: 'standard' },
  { name: 'MarianaTemplate.tsx', type: 'standard' },
  { name: 'OliviaTemplate.tsx', type: 'char' },
  { name: 'SophieTemplate.tsx', type: 'icon' },
  { name: 'KaidaTemplate.tsx', type: 'twocol' },
  { name: 'EthanTemplate.tsx', type: 'twocol' }
];

templates.forEach(t => {
  const filePath = path.join(layoutsDir, t.name);
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, 'utf8');
  
  // Skip if already called
  if (content.includes('<CustomSectionsRenderer')) return;

  // Find position after Education
  let searchPattern = "";
  if (t.name === 'RobertTemplate.tsx') searchPattern = "{renderSection('education', 'Academic Path', (";
  else if (t.name === 'EthanTemplate.tsx') searchPattern = "{renderSection('education', 'Academic Foundation', (";
  else if (t.name === 'KaidaTemplate.tsx') searchPattern = "{renderSection('education', 'Foundation', (";
  else searchPattern = "{renderSection('education', 'Education', (";
  
  // Fallback for some that might use renderMainSection
  let startIdx = content.indexOf(searchPattern);
  if (startIdx === -1) {
     searchPattern = "{renderMainSection('education', 'Education', (";
     startIdx = content.indexOf(searchPattern);
  }

  if (startIdx !== -1) {
    // Find closure of this block
    let braceCount = 0;
    let foundStart = false;
    let endIdx = -1;
    for (let i = startIdx; i < content.length; i++) {
        if (content[i] === '{') braceCount++;
        if (content[i] === '}') {
            braceCount--;
            if (foundStart && braceCount === 0) {
                endIdx = i;
                break;
            }
        }
        if (braceCount > 0) foundStart = true;
    }

    if (endIdx !== -1) {
        let injection = "";
        if (t.type === 'standard' || t.type === 'standard_main') {
           const func = t.type === 'standard_main' ? 'renderMainSection' : 'renderSection';
           injection = `\n\n              <CustomSectionsRenderer data={data} renderSection={${func}} />`;
        } else if (t.type === 'char') {
           injection = `\n\n              <CustomSectionsRenderer data={data} renderSection={(id, title, content) => renderMainSection(id, title, '✨', content)} />`;
        } else if (t.type === 'icon') {
           injection = `\n\n              <CustomSectionsRenderer data={data} renderSection={(id, title, content) => renderMainSection(id, title, <LayoutGrid size={11} className="text-white" />, content)} />`;
        } else if (t.type === 'twocol') {
           injection = `\n\n              <CustomSectionsRenderer data={data} renderSection={(id, title, content) => renderSection(id, title, content, false)} />`;
        }

        content = content.slice(0, endIdx + 1) + injection + content.slice(endIdx + 1);
        fs.writeFileSync(filePath, content);
        console.log(`Successfully updated ${t.name}`);
    } else {
        console.log(`Could not find end of education block in ${t.name}`);
    }
  } else {
    console.log(`Could not find education section in ${t.name}`);
  }
});
