const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'src', 'features', 'templates', 'layouts');
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('Template.tsx'));

files.forEach(file => {
    const filePath = path.join(templatesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Updated regex to include renderRightSection and renderLeftSection
    const leadershipRegex = /\{(render(?:Section|MainSection|SidebarSection|RightSection|LeftSection|StandardSection))\(\s*['"]leadership['"],\s*['"]([^'"]+)['"](?:,\s*([^,)]+))?,\s*\(\s*<ul[\s\S]*?<\/ul>\s*\)\s*\)\}/g;
    
    const newContent = content.replace(leadershipRegex, (match, func, title, iconArg) => {
        const iconParam = iconArg ? `, ${iconArg}` : '';
        
        let textStyle = "text-[11px] text-slate-500 font-medium";
        let titleStyle = "text-[12px] font-black text-slate-800 uppercase tracking-wide";
        
        if (file.includes('Mariana') || file.includes('Olivia')) {
            textStyle = "text-[11px] text-slate-600 font-medium";
        }
        if (file.includes('Ethan')) {
            textStyle = "text-[10px] text-slate-500 font-medium";
            titleStyle = "text-[11px] font-black text-slate-800 uppercase tracking-tight";
        }
        if (file.includes('Lauren')) {
            textStyle = "text-[12px] leading-relaxed text-slate-500 font-medium";
            titleStyle = "text-sm font-black text-slate-800 uppercase tracking-wide leading-none";
        }

        return `{${func}('leadership', '${title}'${iconParam}, (
            <div className="flex flex-col gap-6 font-sans">
              {data.leadership.map(lead => (
                <div key={lead.id} className="flex flex-col gap-1">
                  {(lead.role || lead.organization) && (
                    <h3 className="${titleStyle}">
                      {lead.role}{lead.role && lead.organization && ' | '}{lead.organization}
                    </h3>
                  )}
                  <div className="flex flex-col gap-1.5 ml-4">
                    {lead.description.map((point, i) => (
                      <p key={i} className="${textStyle}">• {point}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}`;
    });

    if (newContent !== content) {
        fs.writeFileSync(filePath, newContent);
        console.log(`Updated leadership structure in ${file}`);
    } else {
        console.log(`Could not find leadership section in ${file} or it's already updated.`);
    }
});
