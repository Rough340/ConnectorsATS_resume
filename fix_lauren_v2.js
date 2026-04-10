const fs = require('fs');
const filePath = 'src/features/templates/layouts/LaurenTemplate.tsx';
let content = fs.readFileSync(filePath, 'utf8');

const startTag = "renderRightSection('volunteering'";
const startIndex = content.indexOf(startTag);

if (startIndex !== -1) {
    // Find the end of the block (closing )) )
    let openBrackets = 0;
    let endIndex = -1;
    for (let i = startIndex; i < content.length; i++) {
        if (content[i] === '(') openBrackets++;
        if (content[i] === ')') {
            openBrackets--;
            if (openBrackets === 0) {
                // Check if the next char is )
                if (content[i+1] === ')') {
                    endIndex = i + 2;
                    break;
                }
            }
        }
    }

    if (endIndex !== -1) {
        const newBlock = `renderRightSection('volunteering', 'Volunteering', (
                <div className="flex flex-col gap-6 font-sans">
                  {data.volunteering.map(vol => (
                    <div key={vol.id} className="flex flex-col gap-1">
                      {(vol.role || vol.organization) && (
                        <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-tight">
                          {vol.role}{vol.role && vol.organization && ' | '}{vol.organization}
                        </h4>
                      )}
                      {(vol.startDate || vol.endDate) && (
                        <p className="text-[9px] text-slate-400 italic mb-1">
                          {vol.startDate}{vol.startDate && vol.endDate && ' - '}{vol.endDate}
                        </p>
                      )}
                      <div className="flex flex-col gap-1 ml-3">
                        {vol.description.map((point, i) => (
                          <p key={i} className="text-[10px] leading-[1.5] text-slate-500 font-medium">• {point}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
            ))`;
        
        const updatedContent = content.substring(0, startIndex) + newBlock + content.substring(endIndex);
        fs.writeFileSync(filePath, updatedContent);
        console.log("Successfully updated LaurenTemplate");
    } else {
        console.log("Could not find the end of the volunteering block");
    }
} else {
    console.log("Could not find volunteering section start");
}
