const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'src', 'features', 'templates', 'layouts');
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('Template.tsx'));

files.forEach(file => {
    const filePath = path.join(templatesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Updated regex to include various render functions
    const techRegex = /\{(render(?:Section|MainSection|SidebarSection|RightSection|LeftSection|StandardSection))\(\s*['"]tech_proficiency['"],\s*['"]([^'"]+)['"](?:,\s*([^,)]+))?,\s*\(\s*<div[\s\S]*?<\/div>\s*\)\s*\)\}/g;
    
    const newContent = content.replace(techRegex, (match, func, title, iconArg) => {
        const iconParam = iconArg ? `, ${iconArg}` : '';
        
        let containerStyle = "flex flex-wrap gap-2 mt-2";
        let itemStyle = "px-2 py-1 bg-white border border-slate-300 rounded text-[9px] font-black text-slate-500 uppercase flex flex-col gap-1";
        let barColor = "bg-blue-600";

        if (file.includes('Olivia') || file.includes('Daniel')) {
            barColor = "bg-slate-900";
        }
        if (file.includes('Mariana')) {
            barColor = "bg-emerald-600";
        }
        if (file.includes('Ethan')) {
            barColor = "bg-blue-600";
        }

        return `{${func}('tech_proficiency', '${title}'${iconParam}, (
                <div className="${containerStyle}">
                  {data.techProficiency.map((tech, i) => (
                    <div key={i} className="${itemStyle} min-w-[80px]">
                      <span>{tech.name}</span>
                      <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full ${barColor} rounded-full" 
                          style={{ width: \`\${(tech.level / 10) * 100}%\` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}`;
    });

    if (newContent !== content) {
        fs.writeFileSync(filePath, newContent);
        console.log(`Updated tech proficiency structure in ${file}`);
    } else {
        console.log(`Could not find tech proficiency section in ${file} or it's already updated.`);
    }
});
