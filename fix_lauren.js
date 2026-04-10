const fs = require('fs');
const filePath = 'src/features/templates/layouts/LaurenTemplate.tsx';
const content = fs.readFileSync(filePath, 'utf8');
const updated = content.replace(/renderRightSection\(\s*\'volunteering\',\s*\'Volunteering\',\s*\([\s\S]*?\{data\.volunteering\.map[\s\S]*?\}\s*\)\s*\)/, `renderRightSection('volunteering', 'Volunteering', (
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
            ))`);
fs.writeFileSync(filePath, updated);
