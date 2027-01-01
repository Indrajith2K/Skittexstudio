const cuts=[['D2R Holidays','Travel · Web','project0.jpg'],['Bulletinn Groups','Education · Web','project1.jpg'],['Skidraw','Digital whiteboard','project6.jpg'],['SnapBooth','Browser photography','project4.jpg'],['Home Alive','Unreleased game · Original poster','home-alive.jpg'],['Skittex','Interactive sculpture','form.webp']]

function art(frame,alt){
 const x=frame%2?-50:0,y=frame%4>1?-50:0
 return `<div class="scene-print" data-art="${frame}"><img src="/${frame<4?'origin':'campus'}.png" ${frame?'loading="lazy"':'fetchpriority="high"'} alt="Illustration of ${alt}" style="--x:${x}%;--y:${y}%"></div>`
}
module.exports=({link,label,emblem})=>`
<div id="archive" class="memoir">
<div class="opening">
${art(0,'a student working on a game after dark')}
<div>${label('Skittex Studio　 /　 Coimbatore, 2024')}
<h1>After class,<br><em>one more level.</em></h1>
<p>In 2024, Indrajith K. U. was a college student in Coimbatore. After class, he taught himself to make games on his laptop. That’s where Skittex began.</p>
<button id="play-story">▶　Watch our story</button> <a href="#morning">Read along ↓</a></div></div>
<div class="passage" id="morning">
${art(4,'a student carrying his laptop to college')}
<div>${label('College life')}<h2>One laptop. <em>Two lives.</em></h2>
<p>In the morning, the laptop went into his bag for class. At night, he opened it again to write code.</p>
<p>Making a character move was exciting. Then he wondered what he could build for someone else.</p></div></div>
<div class="interlude" id="founding">${label('2025　 /　 Coimbatore')}<h2>Still in college, he started <em>Skittex Studio.</em></h2>
<p>There was no office and little money. Now Indrajith had two sets of deadlines. His teachers expected assignments. His clients expected websites and designs.</p></div>
<div class="diptych">${art(1,'a dragon taking shape in a notebook')}${art(5,'a Google Student Ambassador speaking on campus')}</div>
<p class="aside-copy">Indrajith became a Google Student Ambassador. On campus, he represented a name everyone knew. After class, he was building one of his own.</p>
<div class="silence" id="home-alive">
${art(6,'a student by a rain-streaked window')}
<div>${label('Home Alive　 /　 An unreleased Tamil horror game')}
<h2>The game we <em>couldn’t release.</em></h2><p>Indrajith wrote the screenplay, directed and produced <i>Home Alive</i>. We even printed a release date on the poster.</p>
<p>But we didn’t have enough money to release it.</p></div>
<figure><img loading="lazy" src="/home-alive-story.png" width="1536" height="1024" alt="Home Alive illustrated poster with a lone figure approaching a house under a red moon"><figcaption>Reimagined artwork　 /　 ${link(8,'View original poster ↗')}</figcaption></figure>
<div><h2>Why keep the poster?</h2><p>It reminds us how much work can go into something people never get to see. When we plan a project today, we ask early what it will take to finish it and get it into people’s hands.</p></div></div>
<div class="interlude" id="clients">${label('Working with clients')}<h2>Can we fit this trip into <em>three days?</em></h2>
<p>Imagine you’re planning a weekend away. The photos look beautiful. Now you need to know how much time you’ll spend on the road.</p></div>
<div class="passage travel-story">${art(2,'a road winding through the hills of Tamil Nadu')}<div><small>D2R Holidays</small><h2>From looking to <em>planning.</em></h2><p>For D2R Holidays, we put the daily plan alongside the photos. Travellers could see what they’d do each day before asking about a trip.</p>
<p>We also built school websites and made marketing materials in several languages for manufacturers.</p>${link(23,'Explore D2R Holidays ↗')}</div></div>
<div class="passage booth" id="snapbooth">${art(3,'friends posing in photo strips')}<div>${label('SnapBooth　 /　 Version one')}<h2>Everyone <em>squeeze in.</em></h2>
<p>Pick a strip. Work out who stands where. Try to keep a straight face for the last shot.</p>
<p>We built SnapBooth so friends could make photo strips in a browser. Together, they generated</p>
<strong aria-hidden="true">2,000,000</strong><span class="spoken">two million</span><p>photo strips. That’s why we built SnapBooth 2.</p>${link(27,'Inside the project ↗')}</div></div>
<div class="passage" id="team"><div>${label('Kovaipudur　 /　 Today')}<h2>Meet <em>Indrajith and Dwarkesh.</em></h2><p>Today, we lead Skittex together from Coimbatore. We design brands, build websites and make films for clients. We also build tools for problems we run into ourselves.</p></div>
<div class="byline">${[['i','Indrajith K. U.','Founder & CEO'],['d','Dwarkesh','Co-Founder & CTO']].map(([id,name,role])=>`<figure><img loading="lazy" src="/founder-${id}.jpg" alt="${name}"><figcaption><b>${name}</b>${role}</figcaption></figure>`).join('')}</div></div>
<div id="drawing-story" class="passage"><div class="paper"><canvas width="810" height="540" tabindex="0" aria-label="Draw a path, or press Enter to fly a sample route"></canvas><button>Clear</button></div><div>${label('A moment from Skidraw')}<h2>Try drawing <em>a line.</em></h2><p>When you’re explaining an idea, even a sign-up form can interrupt the thought. That’s why Skidraw lets you draw as a guest. Sketch here and lift your finger to send a paper plane along your line.</p>${link(29,'Read the Skidraw story ↗')}</div></div>
${art(7,'two developers watching a paper plane fly over Coimbatore')}
<div class="feature" id="your-idea"><div>${label('Skittex Studio　 /　 Your project')}<h2>What do you want to <em>build?</em></h2><p>Tell us who it’s for and the first thing you want them to do. That’s where we’ll start.</p><div class="jump">${link(19,'Tell us your idea ↗','btn hot')}<button data-reel>Watch the reel ▶</button></div></div>${emblem}</div>
<details><summary>From the archive　 /　 Earlier Skittex designs</summary><div class="diptych"><img src="/archive-home.jpg" loading="lazy" alt="Former Skittex homepage"><img loading="lazy" src="/archive-work.jpg" alt="Previous studio portfolio"></div><p>Illustrated scenes on this page are AI-generated interpretations of the studio’s story. The portraits, original archival poster and website captures are original material.</p></details>
</div>
<dialog id="short-film" aria-label="The story of Skittex"><div class="film-body">
<div class="film-head"><span>SKITTEX</span><audio src="/story-en.mp3?v=2" preload="none"></audio><button class="film-mute" aria-label="Mute narration">Mute</button><button aria-label="Close story" class="film-close">Close ×</button></div>
<div class="film-frame"></div>
<div class="film-sub" aria-live="polite"></div>
<div class="film-controls"><button class="film-toggle">Pause</button><input aria-label="Story position in seconds" type="range" min="0" max="48" step=".1" value="0"><output>0:00 / 0:48</output></div>
</div></dialog>
<dialog id="cinema" aria-label="Skittex studio showreel"><div class="cuts">${cuts.map(([name,type,img],i)=>`<div hidden><img data-src="/${img}" alt=""><div><small>0${i+1} / ${type}</small><h3>${name}</h3></div></div>`).join('')}</div>
<button class="exit-cut" aria-label="Close showreel">Close ×</button><div class="transport"><button aria-label="Previous shot">←</button><button>Pause</button><output></output><button aria-label="Next shot">→</button></div></dialog>`