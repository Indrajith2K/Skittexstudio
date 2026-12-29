const cuts=[['D2R Holidays','Travel · Web','project0.jpg'],['Bulletinn Groups','Education · Web','project1.jpg'],['Skidraw','Digital whiteboard','project6.jpg'],['SnapBooth','Browser photography','project4.jpg'],['Home Alive','Unreleased game · Original poster','home-alive.jpg'],['Skittex','Interactive sculpture','form.webp']]

function art(frame,alt){
 const x=frame%2?-50:0,y=frame%4>1?-50:0
 return `<div class="scene-print"><img src="/${frame<4?'origin':'campus'}.png" ${frame?'loading="lazy"':'fetchpriority="high"'} alt="Illustration of ${alt}" style="--x:${x}%;--y:${y}%"></div>`
}
module.exports=({link,label,emblem})=>`
<div id="archive" class="memoir">
<div class="opening">
${art(0,'a student working on a game after dark')}
<div>${label('Skittex Studio　 /　 Coimbatore, 2024')}
<h1>After class,<br><em>one more level.</em></h1>
<p>Indrajith K. U. had a laptop for college. In the hours between assignments, he used it to build a world he could play in.</p>
<a href="#morning">Read our story ↓</a> <button data-reel>Watch the reel ▶</button></div></div>
<div class="passage" id="morning">
${art(4,'a student carrying his laptop to college')}
<div>${label('The next morning')}<h2>Back in the <em>bag.</em></h2>
<p>The game could wait. Classes couldn’t. The same laptop went back to college, and for a few hours, making games gave way to coursework.</p>
<p>That was the rhythm of the early days. Learn enough code to make something move. Go to class. Come home with another idea.</p></div></div>
<div class="interlude">${label('2025　 /　 Coimbatore')}<h2>The year the laptop became <em>a studio.</em></h2>
<p>Indrajith founded Skittex while he was still a student. He had no office and little money to spare. What changed was who was waiting for the work. Alongside his college assignments, he now had promises to keep to clients.</p></div>
<div class="diptych">${art(1,'a dragon taking shape in a notebook')}${art(5,'a Google brand ambassador speaking on campus')}</div>
<p class="aside-copy">While still a student, Indrajith became a brand ambassador for Google. On campus, he represented a name everyone knew. After class, he was building one of his own.</p>
<div class="silence">
${art(6,'a student by a rain-streaked window')}
<div>${label('Home Alive　 /　 An unreleased Tamil horror game')}
<h2>We had a date<br> on the poster.</h2><p>Indrajith wrote the screenplay, directed and produced <i>Home Alive</i>. Look closely at the original artwork and you’ll see the word “release.”</p>
<p>We couldn’t afford to release the game.</p></div>
<figure><img loading="lazy" src="/home-alive.jpg" alt="Original Home Alive poster announcing a planned release"><figcaption>Original poster　 /　 ${link(8,'View the game archive ↗')}</figcaption></figure>
<div><h2>What do you do with a game nobody gets to play?</h2><p>We kept the poster. It’s a record of what we tried to make, and of the distance between finishing a piece of work and getting it into someone’s hands.</p></div></div>
<div class="interlude">${label('A question we still ask')}<h2>What happens <em>after</em> the first impression?</h2>
<p>For a traveller looking at the hills, it might be a very practical question. Can we fit this trip into three days?</p></div>
<div class="road">${art(2,'a road winding through the hills of Tamil Nadu')}<img loading="lazy" src="/project0.jpg" alt="The D2R Holidays website"></div>
<div class="passage words"><h2>Give the itinerary as much care as <em>the photograph.</em></h2><div><p>That was the challenge with D2R Holidays. A photograph could make someone want to go. The day-by-day plan helped them decide whether they could.</p>
<p>For manufacturers, we worked across languages. For schools, we built websites. Each time, we had to learn what the person on the other side of the screen needed to do next.</p>${link(23,'Explore D2R Holidays ↗')}</div></div>
<div class="passage booth">${art(3,'friends posing in photo strips')}<div>${label('SnapBooth　 /　 Version one')}<h2>Everyone <em>squeeze in.</em></h2>
<p>Pick a strip. Work out who stands where. Try to keep a straight face for the last shot.</p>
<p>We built SnapBooth so friends could have that moment wherever they could open a browser. The number of generations reached</p>
<strong>2,000,000.</strong><p>That milestone took us into version two.</p>${link(27,'Inside the project ↗')}</div></div>
<div class="passage" id="team"><div>${label('Kovaipudur　 /　 Today')}<h2>Two people behind <em>the work.</em></h2><p>Today, Indrajith and Dwarkesh lead Skittex together in Coimbatore. We still build tools for the situations we run into ourselves. A PDF is too big for a form. A teammate needs a whiteboard halfway through a call.</p></div>
<div class="byline">${[['i','Indrajith K. U.','Founder & CEO'],['d','Dwarkesh','Co-Founder & CTO']].map(([id,name,role])=>`<figure><img loading="lazy" src="/founder-${id}.jpg" alt="${name}"><figcaption><b>${name}</b>${role}</figcaption></figure>`).join('')}</div></div>
<div id="drawing-story" class="passage"><div class="paper"><canvas width="810" height="540" aria-label="Draw a path for the paper plane"></canvas><button>Clear</button></div><div>${label('A moment from Skidraw')}<h2>Try drawing <em>a line.</em></h2><p>When you’re explaining an idea, even a sign-up form can interrupt the thought. That’s why Skidraw lets you draw as a guest. Sketch here and lift your finger to send a paper plane along your line.</p>${link(29,'Read the Skidraw story ↗')}</div></div>
${art(7,'two developers watching a paper plane fly over Coimbatore')}
<div class="feature"><div>${label('Skittex Studio　 /　 Your project')}<h2>What would you like to put in <em>someone’s hands?</em></h2><p>Tell us who it’s for and the first thing you want them to do. That’s where we’ll start.</p><div class="jump">${link(19,'Tell us your idea ↗','btn hot')}<button data-reel>Watch the reel ▶</button></div></div>${emblem}</div>
<details><summary>From the archive　 /　 Earlier Skittex designs</summary><div class="diptych"><img src="/archive-home.jpg" loading="lazy" alt="Former Skittex homepage"><img loading="lazy" src="/archive-work.jpg" alt="Previous studio portfolio"></div><p>Illustrated scenes on this page are AI-generated interpretations of the studio’s story. The portraits, poster and website captures are original material.</p></details>
</div>
<dialog id="cinema" aria-label="Skittex studio showreel"><div class="cuts">${cuts.map(([name,type,img],i)=>`<div hidden><img data-src="/${img}" alt=""><div><small>0${i+1} / ${type}</small><h3>${name}</h3></div></div>`).join('')}</div>
<button class="exit-cut" aria-label="Close showreel">Close ×</button><div class="transport"><button aria-label="Previous shot">←</button><button>Pause</button><output></output><button aria-label="Next shot">→</button></div></dialog>`