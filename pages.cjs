module.exports=({i,d,link,cta,grid,card,route,works,projects,pages,services,esc,body,after,headline,title,content,extra,row,list})=>{
 const article=[16,17,18,21].includes(i)
 const back=article?15:i>=3&&i<=8?2:0
 const crumb=link(back,'← '+(back===2?'Services':back===15?'Journal':'Home'),'back')
 const label=s=>'<small class="kicker">'+s+'</small>'
 const heading=(a,b)=>'<h1>'+a+' <em>'+b+'</em></h1>'
 const actions=(names,key)=>'<div class="switch">'+names.map((s,n)=>`<button type="button" data-${key}="${n}" aria-pressed="${!n}">${s}</button>`).join('')+'</div>'
 const hero=(copy,visual)=>`<div class="feature"><div>${copy}</div>${visual}</div>`
 const img=(n)=>`<img src="/project${n}.jpg" alt="${projects[n][0]} website">`
 const search=placeholder=>`<div class="find"><input type="search" aria-label="${placeholder}" placeholder="${placeholder}"><output aria-live="polite"></output></div>`
 const tags=[21,16,17,18],topics=['Studio news','Web design','Budgeting','Photography']
 if(i===1){
  const emblem=`<div class="emblem" data-view="0"><div class="toolbar"><small>01 / Studio mark</small><button data-pause>Pause</button></div>
  <div class="model"><img src="/dragon-small.png" alt=""><canvas tabindex="0" aria-label="Skittex dragon. Drag or use arrow keys to rotate."></canvas></div>
  <small>↔ Drag to rotate</small>
  <div class="switch">${['Dragon','Design','Code','Film'].map((s,j)=>`<button data-shape="${['The Skittex dragon','A folded design surface','The building blocks of our websites','A strip of motion picture film'][j]}" aria-pressed="${!j}">${s}</button>`).join('')}</div><output aria-live="polite">The Skittex dragon</output></div>`
  return crumb+hero(label('Kovaipudur, Coimbatore')+heading('Inside','Skittex.')+'<p>We design brands, make films and build software from our studio in Coimbatore. The same team behind Skidraw and SnapBooth works on client launches.</p><div class="jump">'+link(12,'Explore our work ↗','btn hot')+'<button class="btn" data-reel>Watch showreel ▶</button><a href="#team">Meet the founders ↓</a></div>',emblem)+
  require('./founders.cjs')({link,label,works,grid})
 }
 if(i>=2&&i<=8)return require('./services.cjs')({i,services,projects,route,heading,actions,link,crumb,content,d,row})
 if(i>=9&&i<=11||i===20){
  const html=content(i,d),end=html.indexOf('</p>')+4
  const local=[
 'A family planning a holiday and a student choosing a university both need a way to compare options. See how we approached those two briefs for Coimbatore businesses.',
 'A student comparing courses on a phone may have one question before applying. A visitor with a PDF may just need a smaller file. Try both routes in our work below.',
 'What does a buyer need before asking for a quote? For a textile catalogue that might be fabric, finish and minimum order. We design the route from browsing a range to asking about a specific item.'
 ]
 const intro=i===20?html.slice(0,end):'<p>'+local[i-9]+'</p>',tail=html.slice(end)
  const city=i>=9&&i<=11
  const titleLine=city?heading('Web design for',['Coimbatore.','Chennai.','Erode.'][i-9]):i===20?heading('FileBoop','PDF.'):heading(services[i-3].split(' ')[0],services[i-3].split(' ').slice(1).join(' ')+'.')
  let demo
  {
   const ids=i===20?[5]:city?[[0,1],[1,5],[0,6]][i-9]:[0,6,4]
   demo=`<div class="display"><div class="monitor">${ids.map((k,j)=>`<a href="https://${projects[k][2]}/" target="_blank" rel="noopener" ${j?'hidden':''}>${img(k)}<span>Open ${projects[k][0]} ↗</span></a>`).join('')}</div>${ids.length>1?actions(ids.map(n=>projects[n][0]),'monitor'):''}</div>`
  }
  const brief=i===20?'<a class="btn hot" href="https://fileboop.skittex.in/">Open FileBoop PDF ↗</a>':i===8?link(12,'See our live projects ↗','btn hot'):`<a class="btn hot" href="/contact?service=${encodeURIComponent(services[city?0:i-3])}">Discuss a project ↗</a>`
  return crumb+hero(label(city?'Regional studio services':i===20?'Made by Skittex':'Discipline 0'+(i-2)+' / 06')+titleLine+intro+'<div class="jump">'+brief+'</div>',demo)+(i===8?'':tail.replace(/<a class="btn hot"[^>]*>[^<]*<\/a>/,''))+(city?row(3,'Our web development services'):i===3?row(12,'See the portfolio'):extra(i))
 }
 if(i===12)return crumb+heading('Selected','work.')+'<p>Two client websites and five tools we built in the studio. Follow a project from its first design question to the working interface.</p>'+actions(['All projects','Client sites','Studio tools'],'filter')+'<output class="work-count" aria-live="polite">7 projects</output>'+grid(works.join(''))+require('./proof.cjs')(link)
 if(i===13){
 const html=content(i,d)
 return crumb+heading('Choose your','scope.')+html.replace('<div class="grid">',actions(['Compare all','Essentials','Content launch','Full brand'],'plan')+'<div class="grid">')
 }
 if(i===14)return crumb+heading('Common','questions.')+search('Search questions and answers')+content(i,d)+row(19,'Ask the studio')
 if(i===15)return crumb+heading('Studio','journal.')+search('Find an article')+'<div class="journal">'+tags.map((k,j)=>link(k,`<div class="cover cover${j}">${j===3?'<img src="/1.png" alt="">':j===2?'<strong>₹</strong>':img(j===0?5:0)}</div><div>${label(topics[j])}<h3>${pages[k].heads[0]} ↗</h3></div>`,'post')).join('')+'</div>'
 if(article){
  const ix=tags.indexOf(i),next=tags[(ix+1)%4]
  const tip=[
 'Choose a file with a known size. Set a smaller target, then check that fine text still reads clearly before uploading the result.',
 'Ask to see a live site on your phone. Try to find a price, open a project and send an enquiry. Then ask who will maintain those steps after launch.',
 'List the pages you need, who will write each one and what a customer can do there. Send the same list to each studio so you can compare estimates.',
 'Photograph one product against a neutral background, in use and close up. Check whether the three images answer questions about colour, scale and texture.'
 ][ix]
 const paragraphs=after(i).split('Try FileBoop PDF Free')[0].trim().split('\n\n')
  return crumb+'<div class="reading"></div>'+headline(i,title)+label(topics[ix]+'　 /　 Skittex Studio')+
  `<div class="reader"><div class="story">${paragraphs.map(t=>'<p>'+esc(t)+'</p>').join('')}</div><aside>${label('Try this')}<p class="journal-tip">${tip}</p>${link([20,12,13,7][ix],['Open FileBoop PDF','Explore our projects','Compare packages','Plan a shoot'][ix]+' ↗')}<button data-copy>Copy article link</button></aside></div>`+row(next,'Next read',pages[next].heads[0])
 }
 if(i===19)return crumb+heading('Tell us about','your idea.')+content(i,d)
 if(i===22)return crumb+heading('Code','library.')+label('Python / Seven learning examples')+search('Search examples')+require('./library.json').map(({name,code},j)=>`<details><summary>0${j+1}　${esc(name)}</summary><button class="btn" data-code>Copy Python</button><pre>${esc(code)}</pre></details>`).join('')
}
