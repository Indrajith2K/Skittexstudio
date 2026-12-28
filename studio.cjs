const briefs=[
 ['Website','What should visitors do first?','Book an appointment','Request a quote','Buy a product','Use a browser tool'],
 ['Identity','Where will people see your brand first?','On packaging','Online','At a storefront','At an event'],
 ['Film','Where will the film play?','Social feeds','A launch event','Our homepage','A cinema'],
 ['Graphics','What are you putting together?','A campaign','A pitch deck','A catalogue','An event poster'],
 ['Photography','What will the photos be used for?','An online shop','A print catalogue','A campaign','Packaging'],
 ['Game concept','Who would play it?','Event guests','Online customers','Students','A playtest group']
]
exports.panel=(i,services,route)=>{
 const start=({4:1,5:2,6:3,7:4,8:5,18:4,1:1,15:2,26:3,27:4,29:5})[i]||0
 return `<section class="launchpad"><div><small>Start a project　 /　 Skittex Studio</small>
 <h2>What are you<br><em>planning?</em></h2>
 <div class="disciplines">${briefs.map(([name],n)=>`<button type="button" aria-pressed="${n===start}" data-kind="${n}">${name}</button>`).join('')}</div></div>
 <div class="brief-card"><div class="engraving" aria-hidden="true"><svg viewBox="0 0 400 400">${Array.from({length:38},(_,n)=>`<rect x="${38+n*2}" y="${66+n}" width="${324-n*4}" height="${268-n*2}" rx="${24+n}" transform="rotate(${n*3.6} 200 200)"/>`).join('')}</svg></div>
 ${briefs.map(([,q,...options],n)=>`<div class="brief-step" ${n===start?'':'hidden'}><small>0${n+1}　 /　 ${services[n]}${n===5?' · Coming soon':''}</small><h3>${q}</h3>
 ${options.map((answer,j)=>`<a href="${route(19)}?service=${encodeURIComponent(services[n])}&amp;intent=${j}">${answer}<span>↗</span></a>`).join('')}</div>`).join('')}
 <a class="skip" href="${route(19)}">Write my own brief →</a></div></section>`
}
exports.intents=services=>JSON.stringify(Object.fromEntries(briefs.map(([,q,...options],i)=>[services[i],options.map(a=>q+' '+a+'. ')])))
exports.art=k=>{
 const shapes=[
 '<path d="M-40 360 Q230 -190 685 226 T1060 -120" stroke-dasharray="18 12"/><circle cx="163" cy="99" r="12" fill="currentColor"/>',
 '<path d="M80 650V300A420 420 0 0 1 920 300V650"/>',
 '<path d="M100 60H750L900 210V580H100Z M750 60V210H900"/>',
 '<rect x="50" y="50" width="900" height="530" rx="90" stroke-dasharray="34 16 8 16"/>',
 '<path d="M-50 74H1050M-50 555H1050" stroke-width="45" stroke-dasharray="35 28"/>',
 '<ellipse cx="500" cy="310" rx="522" ry="216" transform="rotate(-24 500 310)"/>',
 '<path d="M-30 180 Q210 -36 158 216T272 230T508 400T820 316T1040 350" stroke-linecap="round"/>'
 ]
 return `<svg class="printmark" viewBox="0 0 1000 625" fill="none" stroke="currentColor" stroke-width="${[5,4,5,8,6,5,19][k]}" aria-hidden="true">${shapes[k]}</svg>`
}
