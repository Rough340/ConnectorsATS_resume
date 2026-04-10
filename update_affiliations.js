const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'src', 'features', 'templates', 'layouts');
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('Template.tsx'));

files.forEach(file => {
    const filePath = path.join(templatesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Updated regex to include various render functions for affiliations
    const affRegex = /\{(render(?:Section|MainSection|SidebarSection|RightSection|LeftSection|StandardSection))\(\s*['"]affiliations['"],\s*['"]([^'"]+)['"](?:,\s*([^,)]+))?,\s*\(\s*<ul[\s\S]*?<\/ul>\s*\)\s*\)\}/g;
    
    const newContent = content.replace(affRegex, (match, func, title, iconArg) => {
        const iconParam = iconArg ? `, ${iconArg}` : '';
        
        let orgStyle = "text-[11px] font-black text-slate-700 uppercase tracking-widest";
        let dateStyle = "text-[9px] font-bold text-slate-400 uppercase";
        let pointStyle = "text-[10px] leading-relaxed text-slate-500 font-medium whitespace-pre-wrap";

        if (file.includes('Lauren')) {
            orgStyle = "text-[10px] font-black text-slate-600 uppercase tracking-widest";
            dateStyle = "text-[9px] font-bold text-slate-400";
            pointStyle = "text-[9px] leading-tight text-slate-400 uppercase tracking-tighter";
        }

        return `{${func}('affiliations', '${title}'${iconParam}, (
                <div className="flex flex-col gap-4 mt-2">
                  {data.affiliations.map(aff => (
                    <div key={aff.id} className="flex flex-col gap-1">
                      <div className="flex justify-between items-baseline">
                        <h3 className="${orgStyle}">{aff.organization}</h3>
                        {(aff.startDate || aff.endDate) && (
                          <span className="${dateStyle}">{aff.startDate}{aff.startDate && aff.endDate && ' - '}{aff.endDate}</span>
                        )}
                      </div>
                      <div className="flex flex-col gap-1 ml-2">
                        {aff.description.map((point, i) => (
                          <p key={i} className="${pointStyle}">• {point}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}`;
    });

    if (newContent !== content) {
        fs.writeFileSync(filePath, newContent);
        console.log(`Updated affiliations structure in ${file}`);
    } else {
        console.log(`Could not find affiliations section in ${file} or it's already updated.`);
    }
});
