const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'src', 'features', 'templates', 'layouts');
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('Template.tsx'));

files.forEach(file => {
    const filePath = path.join(templatesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (content.includes('Array.isArray(proj.description)')) {
        console.log(`Skipping ${file} - already patched.`);
        return;
    }

    const regex = /<p className="([^"]*)">\{proj\.description\}<\/p>/g;
    
    let modified = false;
    content = content.replace(regex, (match, className) => {
        modified = true;
        return `{Array.isArray(proj.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {proj.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 ${className}">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="${className}">{proj.description}</p>
                      )}`;
    });
    
    if (modified) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated ${file}`);
    }
});
