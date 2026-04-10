const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'src', 'features', 'templates', 'layouts');
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('Template.tsx'));

files.forEach(file => {
    const filePath = path.join(templatesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Pattern observed in Mariana, Olivia, Sophia, Ethan:
    // }))
    //   </div>
    // ))}
    //   </div>
    // ))}
    
    // The first three are the map end, div end, and function call end.
    // The last two are the duplicates.
    
    const corruptedBlock = /(\}\s*\)\s*\)\s*<\/div>\s*\}\s*\)\s*\))\s*<\/div>\s*\}\s*\)\s*\)/g;
    
    if (corruptedBlock.test(content)) {
        content = content.replace(corruptedBlock, '$1');
        modified = true;
    }

    if (modified) {
        fs.writeFileSync(filePath, content);
        console.log(`Fixed corruption in ${file}`);
    } else {
        console.log(`No corruption found in ${file}`);
    }
});
