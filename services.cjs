module.exports=({i,services,projects,route,heading,actions,link,crumb,content,d,row})=>{
 const names=['Web development','Brand identity','Video production','Graphic design','Product photography','Game development']
 const styles=['Sites & web apps','Naming & visual systems','Film & editing','Print & digital','Shoots & catalogues','Playable prototype']
 const bottle='<div class="shoot"><div class="bottle"><strong>IRIS</strong><small>EAU DE PARFUM</small></div><small>STUDIO LIGHTING STUDY</small></div>'
 const artwork=['<img src="/project0.jpg" alt="">','<span>A<em>a</em></span>','<img src="/4.png" alt=""><span>▶</span>','<img src="/1.png" alt="">',bottle,'<img loading="lazy" src="/home-alive-small.jpg" alt="Home Alive game poster">']
 if(i===2)return crumb+heading('What are you','making?')+actions(['Everything','A new brand','A website','A campaign'],'goal')+
 '<div class="directory">'+names.map((s,n)=>link(n+3,`<div class="tile-art" aria-hidden="true">${artwork[n]}</div><small>0${n+1}　/　${styles[n]}</small><h3>${s} ↗</h3>`,'tile t'+n)).join('')+'</div>'
 const n=i-3
 const h=(a,b)=>'<div class="service-title"><small>0'+(n+1)+'　 /　 '+styles[n]+'</small>'+heading(a,b)+'</div>'
 const brief=i===8?link(12,'Explore our work ↗','btn hot'):`<a class="btn hot" href="/contact?service=${encodeURIComponent(services[n])}">Discuss a project ↗</a>`
 const jump='<div class="jump">'+brief+'</div>'
 const ids=[0,6,4]
 let main=''
 if(i===3) main=`<div class="web-head">${h('Web','development.')}<div><p>Explore three builds from our Coimbatore studio. Switch screen sizes to see how the same interface adapts.</p>${jump}</div></div>
 <div class="web-console"><div class="web-controls">${actions(ids.map(k=>projects[k][0]),'monitor')}${actions(['Desktop','Phone'],'device')}</div>
 <div class="monitor">${ids.map((k,j)=>`<a href="https://${projects[k][2]}/" target="_blank" rel="noopener" ${j?'hidden':''}><img src="/project${k}.jpg" alt="${projects[k][0]} desktop"><img hidden loading="lazy" src="/phone-${k}.jpg" alt="${projects[k][0]} mobile"><span>Open ${projects[k][0]} ↗</span></a>`).join('')}</div></div>`
 if(i===4)main=`<div class="brand-sheet"><div>${h('Brand','identity.')}<p>A wordmark has to hold together on a label, a storefront and a phone. Try your initials in two typefaces, then switch palettes.</p>
 <label>Monogram<input maxlength="3" data-initials value="Aa" autocomplete="off"></label>
 ${actions(['Clay','Forest','Cobalt'],'palette')}${jump}</div>
 <div class="identity" data-colour="0"><small>SKITTEX　 /　 TYPE SPECIMEN</small><strong>Aa <em>Aa</em></strong><div class="chips"><b></b><b></b><b></b><b></b></div><output>Clay　 /　 #762114</output></div></div>`
 if(i===5)main=`<div class="cinema">${h('Video','production.')}
 <div class="movie"><canvas width="1440" height="600" aria-label="A motion study of a flowing ribbon of light"></canvas><small>01　 /　 MOTION STUDY</small><output>00:00</output></div>
 <div class="transport"><button data-play>Play</button><input aria-label="Timeline" type="range" min="0" max="8000" value="0" data-timeline><label>Colour grade<input type="range" min="0" max="100" value="30" data-grade></label></div>
 <div class="web-head"><p>From social edits to campaign films, we plan the shot, cut to the right pace and grade the final frames. Try the timeline above.</p>${jump}</div></div>`
 if(i===6)main=`<div class="print-head">${h('Graphic','design.')}<p>One idea, three compositions. Choose a poster to bring it into focus.</p></div>
 <div class="print-rack">${[1,4,2].map((k,j)=>`<button class="print" data-print="${j}" aria-pressed="${!j}"><small>SKITTEX　 /　 0${j+1}</small><img src="/${k}.png" alt=""><strong>${['Form','Flow','Prism'][j]}</strong></button>`).join('')}</div>
 <div class="proof-line"><div class="poster"><img src="/1.png" alt=""><strong>Form & colour</strong></div>${actions(['Form','Flow','Prism'],'poster')}${jump}</div>`
 if(i===7)main=`<div class="photo-grid"><div class="photo-set">${bottle}<label>Light position<input type="range" min="10" max="90" value="55" data-light></label></div>
 <div>${h('Product','photography.')}<p>Glass reflects every light in the room. Move the light across this digital bottle study to see how a shadow changes the shape you perceive.</p>
 ${actions(['Amber','Rose','Ice'],'gel')}${jump}</div></div>`
 if(i===8)main=`<div class="arcade"><div>${h('Game','development.')}<p>Financial constraints prevented the release of Home Alive, our Tamil horror game. The date on the original poster was a planned release date. Spark Chase is a separate playable prototype.</p>
 <div class="tool"><small>01　 /　 SPARK CHASE</small><h3>Catch the spark.</h3><p>Tap the star as many times as you can in ten seconds.</p><button class="btn" data-game>Start game ▶</button><output aria-live="polite">Ready</output></div></div>
 <div class="display"><div class="game"><img src="/home-alive.jpg" srcset="/home-alive-small.jpg 768w, /home-alive.jpg 1536w" sizes="(max-width:940px) 85vw, 38vw" width="1536" height="864" alt="Original poster for Home Alive, an unreleased Tamil horror game by IGD Studio. The title appears against a dark forest."><small>HOME ALIVE　 /　 UNRELEASED</small></div></div></div>`
 main+=require('./field.cjs')(i,services,route)
 if(i===8)return crumb+main
 const html=content(i,d),tail=html.slice(html.indexOf('</p>')+4)
 const next=i===7?3:i+1
 return crumb+main+'<div class="deliverables"><small>Studio services　/　Coimbatore</small><h2>What we <em>deliver.</em></h2>'+tail+'</div>'+row(next,'Next discipline',names[next-3])
}
