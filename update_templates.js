const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'src', 'features', 'templates', 'layouts');
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('Template.tsx'));

files.forEach(file => {
    const filePath = path.join(templatesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Handle Projects
    if (!content.includes('Array.isArray(proj.description)')) {
        const regexProj = /<p className="([^"]*)">\{proj\.description\}<\/p>/g;
        content = content.replace(regexProj, (match, className) => {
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
    }

    // Handle Internships (with and without quotes)
    if (!content.includes('Array.isArray(intern.description)')) {
        const regexInternPlain = /<p className="([^"]*)">\{intern\.description\}<\/p>/g;
        content = content.replace(regexInternPlain, (match, className) => {
            modified = true;
            return `{Array.isArray(intern.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {intern.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 ${className}">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="${className}">{intern.description}</p>
                      )}`;
        });

        const regexInternQuoted = /<p className="([^"]*)">"\{intern\.description\}"<\/p>/g;
        content = content.replace(regexInternQuoted, (match, className) => {
            modified = true;
            return `{Array.isArray(intern.description) ? (
                        <ul className="flex flex-col gap-1 mt-1">
                          {intern.description.map((desc, i) => (
                            <li key={i} className="flex items-start gap-1.5 ${className}">
                              <span className="opacity-60 text-[8px] mt-1.5">•</span>
                              <span>"{desc}"</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="${className}">"{intern.description}"</p>
                      )}`;
        });
    }
    
    if (modified) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated ${file}`);
    } else {
        console.log(`No changes for ${file}`);
    }
});
