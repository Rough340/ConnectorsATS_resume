const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'src', 'features', 'templates', 'layouts');
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('Template.tsx'));

files.forEach(file => {
    const filePath = path.join(templatesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (content.includes('break-inside-avoid')) {
        // Remove the class. Also handle potential extra spaces left behind.
        content = content.replace(/ break-inside-avoid/g, '');
        content = content.replace(/break-inside-avoid /g, '');
        content = content.replace(/break-inside-avoid/g, '');
        
        fs.writeFileSync(filePath, content);
        console.log(`Removed break-inside-avoid from ${file}`);
    }
});
