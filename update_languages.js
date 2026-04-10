const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'src', 'features', 'templates', 'layouts');
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('Template.tsx'));

files.forEach(file => {
    const filePath = path.join(templatesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Pattern 1: <p key={i}( className="...")?>{lang}</p>
    const pRegex = /\{data\.languages\.map\(\(lang, i\) => <p key=\{i\}( className="([^"]*)")?\>\{lang\}<\/p>\)\}/g;
    if (pRegex.test(content)) {
        content = content.replace(pRegex, (match, fullClass, className) => {
            modified = true;
            const classAttr = fullClass || '';
            return `{data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <p${classAttr}>{lang.name}</p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</p>
                </div>
              ))}`;
        });
    }

    // Pattern 2: <li key={i}( className="...")?>{lang}</li>
    const liRegex = /\{data\.languages\.map\(\(lang, i\) => <li key=\{i\}( className="([^"]*)")?\>\{lang\}<\/li>\)\}/g;
    if (liRegex.test(content)) {
        content = content.replace(liRegex, (match, fullClass, className) => {
            modified = true;
            const classAttr = fullClass || '';
            return `{data.languages.map((lang, i) => (
                <li key={i} className="flex flex-col gap-0.5">
                  <span${classAttr}>{lang.name}</span>
                  <span className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</span>
                </li>
              ))}`;
        });
    }

    // Pattern 3: <span key={i}( className="...")?>{lang}</span>
    const spanRegex = /\{data\.languages\.map\(\(lang, i\) => <span key=\{i\}( className="([^"]*)")?\>\{lang\}<\/span>\)\}/g;
    if (spanRegex.test(content)) {
        content = content.replace(spanRegex, (match, fullClass, className) => {
            modified = true;
            const classAttr = fullClass || '';
            return `{data.languages.map((lang, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <span${classAttr}>{lang.name}</span>
                  <span className="text-[9px] uppercase tracking-tighter opacity-70 font-black">{lang.level}</span>
                </div>
              ))}`;
        });
    }

    if (modified) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated languages in ${file}`);
    } else {
        console.log(`No language pattern found in ${file}`);
    }
});
