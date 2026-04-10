const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'src', 'features', 'templates', 'layouts');
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('Template.tsx'));

files.forEach(file => {
    const filePath = path.join(templatesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Fix Headers with /
    // Pattern: {intern.role} / {intern.company}
    const headerRegex = /(<h3[^>]*>)\{intern\.role\} \/ \{intern\.company\}(<\/h3>)/g;
    if (headerRegex.test(content)) {
        content = content.replace(headerRegex, (match, openTag, closeTag) => {
            modified = true;
            return `{(intern.role || intern.company) && (
                     ${openTag}{intern.role}{intern.role && intern.company && ' / '}{intern.company}${closeTag}
                   )}`;
        });
    }

    // Fix Dates with -
    // Pattern: {intern.startDate} - {intern.endDate}
    const dateRegex = /(<p[^>]*>)\{intern\.startDate\} - \{intern\.endDate\}(<\/p>)/g;
    if (dateRegex.test(content)) {
        content = content.replace(dateRegex, (match, openTag, closeTag) => {
            modified = true;
            return `{(intern.startDate || intern.endDate) && (
                     ${openTag}{intern.startDate}{intern.startDate && intern.endDate && ' - '}{intern.endDate}${closeTag}
                   )}`;
        });
    }

    if (modified) {
        fs.writeFileSync(filePath, content);
        console.log(`Fixed separators in ${file}`);
    }
});
