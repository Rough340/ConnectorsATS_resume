const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'src', 'features', 'templates', 'layouts');
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('Template.tsx'));

files.forEach(file => {
    const filePath = path.join(templatesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Pattern observed in Ethan via JSON.stringify:
    // Line 175: "              ))}"
    // Line 176: "            </div>"
    // Line 177: "          ))}"
    // Line 178: "            </div>"
    // Line 179: "          ))}\r"
    
    // Pattern is: ))}\s*</div>\s*))}\s*</div>\s*))}
    // We match the correct sequence and then the duplicated trailing parts.
    
    const corruptedRegex = /(\)\s*\)\s*\}\s*<\s*\/\s*div\s*>\s*\)\s*\)\s*\})\s*<\s*\/\s*div\s*>\s*\)\s*\)\s*\}/g;
    
    if (corruptedRegex.test(content)) {
        content = content.replace(corruptedRegex, '$1');
        modified = true;
    }

    if (modified) {
        fs.writeFileSync(filePath, content);
        console.log(`Fixed corruption in ${file}`);
    } else {
        console.log(`No known corruption patterns found in ${file}`);
    }
});
