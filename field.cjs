const studies=[
 ['Interaction design','One screen, one','decision.',[
  ['D2R Holidays','A traveller may know the dates before the destination. Put duration and price alongside the photograph, then link directly to the itinerary.'],
  ['Skidraw','A diagram starts with a line. Let a guest open the canvas and draw before asking them to create an account.'],
  ['SnapBooth','The frame changes how friends pose. Let the group choose a strip layout before the first photograph.']
 ],'<rect x="38" y="34" width="276" height="164" rx="12"/><path d="M38 62H314M57 46h8m8 0h8m8 0h8M62 86h118M62 102h88M62 158h69"/><rect x="214" y="78" width="108" height="165" rx="16" fill="var(--paper-tone)"/><path d="M236 108h65m-65 18h41m-41 80h64M112 124l50 22-21 5-8 20Z"/>'],
 ['Type specimen','A mark at','three scales.',[
  ['Clay','A warm field puts the weight on the letterforms. Look at the space between your initials when the mark shrinks to the size of a label.'],
  ['Forest','The dark green gives the pale strokes room to stand out. Compare the fine serif against the heavier sans on a storefront sign.'],
  ['Cobalt','At app-icon size, a thin stroke can disappear. Check the smallest version first and keep the more delicate lettering for large applications.']
 ],'<g text-anchor="middle" fill="currentColor" stroke="none"><text x="180" y="147" font-size="94" font-family="Fraunces" font-style="italic">Aa</text><text x="90" y="221" font-size="31">Aa</text><text x="270" y="220" font-size="19">Aa</text></g><path d="M20 52h320M20 148h320M20 180h320M180 180v66"/>'],
 ['Edit notes','One shot,','three beats.',[
  ['Opening frame','Give the eye a single point of light to follow. The first beat establishes where the movement begins.'],
  ['The turn','Watch the ribbons cross. Cutting on the movement can carry the eye into a second shot without breaking the rhythm.'],
  ['Closing frame','Hold the final shape long enough for a viewer to read a title. Compare the last frame with the first to judge the loop.']
 ],Array.from({length:42},(_,j)=>{const h=6+Math.sin(j*.24)**2*64+Math.cos(j*.92)**2*17;return '<path d="M'+(16+j*8)+' '+(130-h)+'v'+(2*h)+'"/>'}).join('')+'<path d="M16 24h328M16 236h328"/><path stroke="white" d="M180 16v228"/>'],
 ['Poster series','Where the','eye lands.',[
  ['Form','A single silhouette gives a poster its centre of gravity. Keep the title clear of its outline so the image reads from across a room.'],
  ['Flow','A diagonal draws the eye between image and type. Follow the curve to see where the next line of copy belongs.'],
  ['Prism','A sharp highlight can compete with a headline. Move the text into a quieter area and test the composition at thumbnail size.']
 ],'<g transform="rotate(-12 170 130)"><rect x="77" y="26" width="148" height="207"/></g><g transform="rotate(9 196 130)"><rect x="131" y="22" width="148" height="207" fill="var(--paper-tone)"/><circle cx="205" cy="105" r="51"/><path d="M150 182h108m-108 14h62M151 157l108-103"/></g>'],
 ['Lighting diagram','Glass takes its','shape from light.',[
  ['Amber','The brightest edge shows the curve of the bottle. Move the light until that reflection clears the lettering.'],
  ['Rose','A coloured edge can separate clear glass from a warm background. Keep a neutral reference shot for the product listing.'],
  ['Ice','Side light brings out the thickness of the base. Check that the far edge still reads against the background.']
 ],'<path d="M165 64h30v29l26 17v99h-82v-99l26-17ZM165 78h30M38 98l99 22-1 79-98 26Z"/><path stroke-dasharray="5 5" d="M180 26v218M240 75l76-37v179l-76-34"/><path d="M149 122v74M26 98v127M34 98v127"/>'],
 ['Prototype notes','Ten seconds of','feedback.',[
  ['Before play','Give the player a single rule and a visible target. In Spark Chase, one tap is enough to learn the game.'],
  ['After a hit','The counter changes and the spark moves. Those two signals tell the player the tap worked and where to look next.'],
  ['Time up','The last hit count stays visible. A replay button gives the player a clear way to try for a higher score.']
 ],'<path stroke-dasharray="5 7" d="M48 203Q54 12 181 120T315 45"/><circle cx="48" cy="203" r="18"/><circle cx="315" cy="45" r="18"/><path fill="currentColor" d="M181 56Q184 116 244 120Q184 124 181 184Q177 124 118 120Q177 116 181 56"/>']
]
module.exports=(i,services,route)=>{
 const [label,title,accent,parts,art]=studies[i-3]
 return `<section class="field" aria-label="${label}"><div class="plate" aria-hidden="true"><svg viewBox="0 0 360 260" fill="none" stroke="currentColor" stroke-width="2">${art}</svg></div>
 <div><small>0${i-2}　 /　 ${label}</small><h2>${title} <em>${accent}</em></h2>
 <div class="takes">${parts.map(([name],j)=>`<button type="button" data-take="${j}" aria-pressed="${!j}">${name}</button>`).join('')}</div>
 <div aria-live="polite">${parts.map(([,copy],j)=>`<p ${j?'hidden':''}>${copy}</p>`).join('')}</div>
 ${i===8?`<a href="${route(12)}">Explore studio projects ↗</a>`:`<a href="${route(19)}?service=${encodeURIComponent(services[i-3])}&amp;study=0">Use this example in my brief ↗</a>`}</div></section>`
}
module.exports.references=Object.fromEntries(studies.slice(0,5).map((s,i)=>[i,s[3].map(p=>p[0])]))
