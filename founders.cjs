const archive=[
 ['2024','After class, a game.','In Coimbatore, Indrajith K. U. spent the hours between assignments learning to code and making games on his laptop. Getting a character to move across a screen raised a bigger question. What else could he build himself?','A student building a game at night in Coimbatore'],
 ['2025','A name for the work.','Indrajith founded Skittex Studio in 2025 while still a student. College deadlines set the pace. With little money and no dedicated office, he took on design and software work between classes. When client work slowed down, he kept experimenting.','A dragon taking shape in a student sketchbook'],
 ['Client work','The brief got bigger.','A travel company needed a website that made an itinerary easy to follow. A manufacturer needed marketing materials in several languages. Schools needed websites of their own. Each brief gave us another reason to bring writing, design and code to the same desk.','A road winding from a laptop through tea estates, a factory and a campus',23],
 ['SnapBooth','Two million generations.','Friends could make a photo strip together from a browser. By the time SnapBooth reached two million generations, we had a reason to build version two. Alongside Takkunu PDF, it gave us a second job at the studio. We now look after products people use long after launch.','Photo strips spilling out of a laptop',27]
]
const crew=[
 ['i','Indrajith K. U.','CEO & Founder','Direction & production','Indrajith balanced his studies with building Skittex and became a student brand ambassador. His early interest in games took him into storytelling. For Home Alive, he wrote the screenplay, directed and produced the project.',8,'See Home Alive'],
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
<section id="archive">${label('Our illustrated story · Coimbatore, India')}<h2>It started <em>after class.</em></h2>
<div class="history" role="group" aria-label="Story chapters">${archive.map(([tag],i)=>`<button aria-pressed="${!i}" aria-controls="chapter-${i}">${tag}</button>`).join('')}</div>
<div aria-live="polite">${archive.map(([tag,title,copy,alt,page],i)=>`<div id="chapter-${i}" class="era" ${i?'hidden':''}><div class="origin-art"><img loading="lazy" src="/origin.png" alt="Illustration of ${alt}" style="--x:${i%2?-50:0}%;--y:${i>1?-50:0}%"></div><div><small>0${i+1} / 04　 ·　 ${tag}</small><h3>${title}</h3><p>${copy}</p>${page?link(page,'Read case study ↗','btn'):''}</div></div>`).join('')}</div>
<button class="next-era">Next chapter →</button></section>
<section id="team">${label('Kovaipudur · Coimbatore')}<h2>Meet the <em>founders.</em></h2>
<div class="portraits">${crew.map(([id,name,role,craft,body,page,cta])=>`<figure><button aria-expanded="false" aria-controls="bio-${id}" aria-label="About ${name}"><img src="/founder-${id}.jpg" loading="lazy" alt="${name}"><span aria-hidden="true">+</span></button><figcaption><h3>${name}</h3><p>${role}</p></figcaption></figure>`).join('')}</div>
${crew.map(([id,name,role,craft,body,page,cta])=>`<div hidden class="crew-note" id="bio-${id}"><small>${name} / ${craft}</small><p>${body}</p>${link(page,cta+' ↗')}</div>`).join('')}</section>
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
<section id="studio-files">${label('Behind the scenes · Git history')}<h2>Open the <em>studio files.</em></h2>
<div class="old-site"><figure><img loading="lazy" src="/archive-home.jpg" alt="Earlier Skittex homepage"><figcaption>Earlier homepage</figcaption></figure><figure><img loading="lazy" src="/archive-work.jpg" alt="Earlier Skittex work gallery"><figcaption>Earlier portfolio</figcaption></figure></div>
<details><summary>0a10801　 /　 Home Alive</summary><p>We replaced the temporary game artwork with Indrajith’s original Tamil horror poster. The forest, lettering and production credits belong to the game itself.</p>${link(8,'See the poster ↗')}</details>
<details><summary>e68a4a1　 /　 The sculpture</summary><p>We connected the sculpture’s movement to the scroll through the homepage. You can also turn it by hand, choose a finish and save your own poster.</p>${link(0,'Turn the sculpture ↗')}</details>
<details><summary>62df70e　 /　 A flight path</summary><p>The drawing above becomes a path. We sample 101 points along it and use them to guide the paper plane, so the route changes with every sketch.</p><a href="#drawing-story">Draw another route ↑</a></details></section>
<section id="principles">${label('Our creative philosophy')}<h2>What earns a <em>place?</em></h2>
${[['A photograph','should lead somewhere.','On D2R Holidays, a landscape leads to a day-by-day itinerary.'],['A blank page','should invite a mark.','Skidraw lets a guest draw before asking them to register.'],['A camera','can wait.','SnapBooth shows the strip first so friends can plan their poses.']].map(([a,b,c])=>`<div><h3>${a} <em>${b}</em></h3><p>${c}</p></div>`).join('')}
<button class="btn hot" data-reel>Watch studio showreel ▶</button></section>
<dialog id="cinema" aria-label="Skittex studio showreel"><div class="cuts">${cuts.map(([name,type,img],i)=>`<div hidden><img data-src="/${img}" alt=""><div><small>0${i+1} / ${type}</small><h3>${name}</h3></div></div>`).join('')}</div>
<button class="exit-cut" aria-label="Close showreel">Close ×</button><div class="transport"><button aria-label="Previous shot">←</button><button>Pause</button><output></output><button aria-label="Next shot">→</button></div></dialog>
${grid(works[6]+works[4])}`
