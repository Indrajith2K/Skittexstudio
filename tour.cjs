exports.steps=[
 ['Branding','Draw a','dragon.','Start with our mark. A curve becomes a tail, a spine and a silhouette you can pick out against the sun.'],
 ['Development','Give it a','switch.','A mark becomes a control. Change the light in our virtual set and watch the sky behind the dragon respond.'],
 ['Photography','Choose the','frame.','Frame the ridge through the viewfinder. Switch lenses to bring the dragon closer or leave room for the hills.'],
 ['Cinematography','Move through','the hills.','Roll the camera. The nearest trees pass first, then the ridge. The distant peaks barely move.'],
 ['Gaming','Catch the','dragon.','Take over the scene. Tap the dragon five times to bring it home. Use Tab and Enter to play by keyboard.']
]
const ridge=(y,c,k)=>'<path fill="'+c+'" d="M-200 550 '+Array.from({length:121},(_,i)=>'L'+(i*9-200)+' '+Math.round(y+35*Math.sin(i*.17+k)+13*Math.cos(i*.43)+7*Math.sin(i*7))).join(' ')+' V550Z"/>'
exports.room=`<div class="demo"><article class="set" aria-label="Interactive Skittex studio">
<svg viewBox="0 0 640 480" aria-hidden="true">
<defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#801c29"/><stop offset=".46" stop-color="#ff7846"/><stop offset=".8" stop-color="#ffdf94"/></linearGradient>
<pattern id="draft" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="#fff4" fill="none"/></pattern></defs>
<rect width="640" height="480" fill="url(#dusk)"/>
<circle cx="320" cy="215" r="119" fill="#ffe7a3"/>
<g class="hills">${ridge(250,'#bd4431',1)+ridge(305,'#7d2930',3)}
<g class="pan">${ridge(360,'#421a29',4)}</g>
<g class="pan near">${ridge(428,'#190f1c',1)}
${Array.from({length:90},(_,i)=>`<path fill="#190f1c" transform="translate(${i*11-165} 490) scale(${.25+Math.abs(i-44)*.035+Math.sin(i*11)*.2})" d="M0-150L-13-98H-7L-21-62H-12L-29 0H29L12-62H21L7-98H13Z"/>`).join('')}</g></g>
<g class="guides" fill="none" stroke="#fff9"><rect width="640" height="480" fill="url(#draft)"/><circle cx="320" cy="240" r="160"/><circle cx="320" cy="240" r="119"/><path d="M120 440L520 40M120 40L520 440M320 0V480"/></g>
<g class="rig">
<defs><linearGradient id="beam" x2="0" y2="1"><stop stop-color="#fff0ba" stop-opacity=".45"/><stop offset="1" stop-color="#ffdaaa" stop-opacity="0"/></linearGradient>
<g id="softbox">
<path d="M65 133V386M23 426L65 355L102 426M65 385V437" stroke="#181419" stroke-width="7" fill="none"/>
<g transform="translate(65 130) rotate(24)">
<path d="M35 -39L380 -92V180L35 39Z" fill="url(#beam)"/>
<path d="M-37-24H-9L35-47V47L-9 24H-37Z" fill="#211b1c" stroke="#d59261" stroke-width="2"/>
<ellipse cx="35" rx="12" ry="46" fill="#fff3cd"/>
</g></g></defs>
<use href="#softbox"/><use href="#softbox" transform="translate(640 0) scale(-1 1)"/>
</g>
<path class="finder" stroke="white" stroke-width="3" fill="none" d="M40 110V40H110M530 40H600V110M40 370V440H110M530 440H600V370M310 240H330M320 230V250"/>
</svg>
<button class="wyrm" aria-label="Catch the dragon" disabled><img src="/mark.png" alt=""></button>
<button class="cue">Trace the mark ↻</button></article></div>`
exports.play=link=>`<section id="playground"><small>Open experiments</small><h2>Skittex <em>Playground.</em></h2><div class="toys">
${[['Home Alive','/home-alive-small.jpg','View poster & play Spark Chase',null],['SnapBooth','/card4.jpg','Make a photo strip','snapbooth'],['Skidraw','/card6.jpg','Sketch together','skidraw'],['Poster lab','/form.webp','Print the sculpture','']].map(([name,img,action,url],i)=>`<a href="${i===0?'/services/game-development':url?'https://'+url+'.skittex.in/':'#object'}" ${i===3?'id="printLab"':''}><img src="${img}" alt="" loading="lazy"><strong>${name} ↗</strong>${action}</a>`).join('')}</div></section>`
