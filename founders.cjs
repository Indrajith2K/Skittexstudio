const archive=[
 ['Roots','Kovaipudur, Coimbatore','Indrajith and Dwarkesh lead Skittex from Kovaipudur. Our earlier homepage put the location first, introducing the studio through the city where we work.','archive-home.jpg','Earlier Skittex homepage'],
 ['Client work','An itinerary you can read','Our earlier portfolio brought branding, web and video together. On D2R Holidays, the same question shaped the photography and the interface. Once a place catches your eye, how do you find out what a day there looks like?','archive-work.jpg','Previous Skittex portfolio',23],
 ['Studio tools','A board before a login','Building our own tools gave us a way to test decisions ourselves. Open Skidraw as a guest and your first draft lives in the browser. You can start a diagram while everyone is still on the call.','project6.jpg','Skidraw website',29],
 ['Today','The studio becomes a playground','The homepage now doubles as a small print studio. Turn the sculpture, choose a finish and put your name on a poster you can keep.','form.webp','Interactive Skittex sculpture',0]
]
const crew=[
 ['i','Indrajith','CEO & Founder','Direction & production','The Home Alive poster credits Indrajith with screenplay, direction and production. Those three jobs meet in a single frame. What does the audience need to see, and what should stay in the dark?',8,'See Home Alive'],
 ['d','Dwarkesh','Co-Founder & CTO','Technology & product','Dwarkesh leads the technical side of Skittex. One engineering decision you can try in our own work is how Skidraw handles a first visit. A guest draft opens without an account and stays in the browser.',29,'Explore Skidraw']
]
const chapters=[
 ['Sketch','Start with one line.','A reconstructed sketch asks how little a person needs to draw a connection between two ideas.'],
 ['Identity','Keep the gesture.','A violet stroke, a paper plane and a handwritten underline carry the feel of a whiteboard into the brand.'],
 ['Website','Show the board first.','The homepage puts a working example beside the invitation to open a board.'],
 ['Application','Get out of the way.','Try this simplified canvas. Draw a line with your mouse or finger, then scroll to see it fly.'],
 ['Motion study','Send the idea on.','For this short motion study, the line from the first sketch becomes a flight path.']
]
const cuts=[['D2R Holidays','Travel · Web','project0.jpg'],['Bulletinn Groups','Education · Web','project1.jpg'],['Skidraw','Digital whiteboard','project6.jpg'],['SnapBooth','Browser photography','project4.jpg'],['Home Alive','Tamil horror · Poster','home-alive.jpg'],['Skittex','Interactive sculpture','form.webp']]
module.exports=({link,label,works,grid})=>`
<section id="team">${label('Kovaipudur · Coimbatore')}<h2>Meet the <em>founders.</em></h2>
<div class="portraits">${crew.map(([id,name,role,craft,body,page,cta])=>`<figure><button aria-expanded="false" aria-controls="bio-${id}" aria-label="About ${name}"><img src="/founder-${id}.jpg" loading="lazy" alt="${name}"><span aria-hidden="true">+</span></button><figcaption><h3>${name}</h3><p>${role}</p></figcaption></figure>`).join('')}</div>
${crew.map(([id,name,role,craft,body,page,cta])=>`<div hidden class="crew-note" id="bio-${id}"><small>${name} / ${craft}</small><p>${body}</p>${link(page,cta+' ↗')}</div>`).join('')}</section>
<section id="archive">${label('Our story · Studio archive')}<h2>How Skittex <em>evolved.</em></h2>
<div class="history">${archive.map(([tag,title,copy,img,alt,page],i)=>`<button aria-pressed="${!i}">0${i+1}　${tag}</button>`).join('')}</div>
${archive.map(([tag,title,copy,img,alt,page],i)=>`<div class="era" ${i?'hidden':''}><img loading="lazy" src="/${img}" alt="${alt}"><div><small>${alt}</small><h3>${title}</h3><p>${copy}</p>${page==null?'':link(page,page?'Read case study ↗':'Visit the playground ↗','btn')}</div></div>`).join('')}</section>
<section id="drawing-story">${label('From idea to reality / Skidraw')}<h2>Follow the <em>line.</em></h2>
<div class="drawing-grid">
<div class="drawing-screen" data-shot="0">
<svg viewBox="0 0 540 360" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
<path class="rough" d="M49 113L180 100 191 192 55 199Z M73 131L151 125M79 150L130 146M352 182L480 174 488 267 359 276Z M383 209L456 203M386 227L430 224"/>
<path class="flight" pathLength="1" d="M114 181C220 345 343 180 264 160S259 313 429 119"/>
<path class="plane" d="M384 104L472 73 447 155 431 125 398 138 414 117Z M414 117L472 73 431 125"/></g></svg>
<strong>Skidraw</strong>
<img src="/project6.jpg" loading="lazy" alt="Skidraw homepage">
<div class="pad"><canvas width="810" height="540" aria-label="Drawing demo. Drag here to sketch."></canvas><button>Clear</button></div>
</div>
<div class="drawing-copy">${chapters.map(([tag,title,copy],i)=>`<div><small>0${i+1} / ${tag}</small><h3>${title}</h3><p>${copy}</p>${i===4?link(29,'Read the Skidraw case study ↗','btn'):''}</div>`).join('')}</div></div></section>
<section id="principles">${label('Our creative philosophy')}<h2>What earns a <em>place?</em></h2>
${[['A photograph','should lead somewhere.','On D2R Holidays, a landscape leads to a day-by-day itinerary.'],['A blank page','should invite a mark.','Skidraw lets a guest draw before asking them to register.'],['A camera','can wait.','SnapBooth shows the strip first so friends can plan their poses.']].map(([a,b,c])=>`<div><h3>${a} <em>${b}</em></h3><p>${c}</p></div>`).join('')}
<button class="btn hot" data-reel>Watch studio showreel ▶</button></section>
<dialog id="cinema" aria-label="Skittex studio showreel"><div class="cuts">${cuts.map(([name,type,img],i)=>`<div hidden><img data-src="/${img}" alt=""><div><small>0${i+1} / ${type}</small><h3>${name}</h3></div></div>`).join('')}</div>
<button class="exit-cut" aria-label="Close showreel">Close ×</button><div class="transport"><button aria-label="Previous shot">←</button><button>Pause</button><output></output><button aria-label="Next shot">→</button></div></dialog>
${grid(works[6]+works[4])}`
