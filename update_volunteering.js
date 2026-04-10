const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'src', 'features', 'templates', 'layouts');
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('Template.tsx'));

files.forEach(file => {
    const filePath = path.join(templatesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // List of section render functions to match
    const renderFuncs = ['renderMainSection', 'renderSection', 'renderLeftSection', 'renderRightSection', 'renderSidebarSection'];
    
    renderFuncs.forEach(func => {
        const regex = new RegExp(func + "\\(\\s*\\'volunteering\\',\\s*\\'([^\\']*)\\'(?:,\\s*\\'([^\\']*)\\')?,\\s*\\([\\s\\S]*?\\{data\\.volunteering\\.map[\\s\\S]*?\\}\\s*\\)\\s*\\)", "g");
        
        if (regex.test(content)) {
            content = content.replace(regex, (match, title, icon) => {
                modified = true;
                const iconArg = icon ? `, '${icon}'` : '';
                const hTag = func.includes('Main') ? 'h3' : 'h4';
                const hClass = func.includes('Main') 
                    ? 'text-[12px] font-black text-slate-800 uppercase tracking-wide'
                    : 'text-[11px] font-black text-slate-800 uppercase tracking-tight';
                const pClass = func.includes('Main')
                    ? 'text-[10px] text-slate-400 italic mb-1'
                    : 'text-[9px] text-slate-400 italic mb-1';
                const descClass = func.includes('Main')
                    ? 'text-[11px] leading-[1.6] text-slate-600 font-medium'
                    : 'text-[10px] leading-[1.5] text-slate-500 font-medium';
                const mlClass = func.includes('Main') ? 'ml-4' : 'ml-3';

                return `${func}('volunteering', '${title}'${iconArg}, (
            <div className="flex flex-col gap-6 font-sans">
              {data.volunteering.map(vol => (
                <div key={vol.id} className="flex flex-col gap-1">
                  {(vol.role || vol.organization) && (
                    <${hTag} className="${hClass}">
                      {vol.role}{vol.role && vol.organization && ' | '}{vol.organization}
                    </${hTag}>
                  )}
                  {(vol.startDate || vol.endDate) && (
                    <p className="${pClass}">
                      {vol.startDate}{vol.startDate && vol.endDate && ' - '}{vol.endDate}
                    </p>
                  )}
                  <div className="flex flex-col gap-1 ${mlClass}">
                    {vol.description.map((point, i) => (
                      <p key={i} className="${descClass}">• {point}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))`;
            });
        }
    });

    if (modified) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated volunteering in ${file}`);
    } else {
        console.log(`No volunteering pattern found in ${file}`);
    }
});
