const stories=[
 {
 slug:'d2r-holidays',tone:'#123b48',highlight:'#ffd782',
 lead:'From a mountain view to a trip enquiry.',
 brief:'A traveller might know how many days they have before they know where to go. D2R needed a way to explore destinations and compare practical details in the same place.',
 decision:'Put the destination first, then give each trip a duration and a starting price. The detail page carries those choices forward into an itinerary, with a quote request in reach.',
 number:'22',unit:'distinct package pages',result:'We followed the homepage’s “View Details” links, removed repeats and opened all 22 package pages. Travellers can share a specific itinerary without sending someone back to the catalogue.',
 views:['A landscape sets the scene before the visitor starts comparing packages.','On a phone, the contact buttons sit beside the trip highlights.','The destination gallery gives visitors a visual way into the catalogue.']
 },
 {
 slug:'bulletinn-groups',tone:'#242933',highlight:'#ffdf54',
 lead:'One front door for students and employers.',
 brief:'A student looking for advice on studying abroad and a manager organising staff training arrive with different questions. Both need a clear route to a person.',
 decision:'Give the consultation action its own place beside the service directory. Keep direct contact controls visible alongside the content so visitors can decide how to start a conversation.',
 number:'3',unit:'direct contact options',result:'The homepage offers phone, WhatsApp and Instagram links. Each appears on the mobile landing screen, so a visitor can choose a channel without first completing a form.',
 views:['The opening panel separates consultation from service exploration.','Three stacked actions and a compact contact rail share the phone screen.','A study-abroad announcement has its own space below the opening message.']
 },
 {
 slug:'takkunu-pdf',tone:'#271b35',highlight:'#f7cb9e',
 lead:'Give each PDF task its own workspace.',
 brief:'Combining a set of documents and pulling one page from a file are very different jobs. An upload box alone gives little indication of which job it will do.',
 decision:'Lead with a single action, then group related operations below. Choosing Split PDF replaces the catalogue with an upload panel that names the selected task.',
 number:'4',unit:'page management tasks',result:'Merge, split, extract and remove each have a named entry. In our walkthrough, choosing Split PDF opened its dedicated upload view in one click.',
 views:['The dark landing screen leads with document management.','The heading and introduction reflow into a single column.','The split workspace explains which file to select before the upload.']
 },
 {
 slug:'qr-studio',tone:'#16355f',highlight:'#9ad8ff',
 lead:'Take a link from the browser to a printed sign.',
 brief:'A café menu and a conference badge need different content and different output sizes. The generator needs to keep both decisions easy to find.',
 decision:'Separate the content fields from the preview. Visitors can enter a URL or choose another format, set the colours and select a download size before exporting.',
 number:'3,840',unit:'pixels per side in a test export',result:'We entered the Skittex homepage URL, selected the largest download setting and inspected the saved PNG. The file measured 3,840 × 3,840 pixels. The generator offers nine content types and four size settings.',
 views:['The opening screen leads straight to the generator.','On mobile, the input type comes before the preview controls.','The export panel keeps colour settings and output dimensions together.']
 },
 {
 slug:'snapbooth',tone:'#431b32',highlight:'#ff94c7',
 lead:'Choose the photo strip before taking the first shot.',
 brief:'At a photo booth, the layout changes how people pose. Someone taking four portraits needs to see the sequence before stepping in front of the camera.',
 decision:'Show finished strips as previews. Each card pairs the visual treatment with its dimensions and photo count, giving people a way to compare layouts before opening the camera.',
 number:'29',unit:'styles in the layout picker',result:'The live picker listed 29 styles when reviewed. A visitor can compare four-photo strips and grids in the gallery before choosing a template.',
 views:['A finished strip shows what visitors can make.','Bright controls and portrait previews lead the phone experience.','The live layout picker shows strips, grids and the photo count for each.']
 },
 {
 slug:'fileboop-pdf',tone:'#322567',highlight:'#e2d3ff',
 lead:'Start with the file problem, then choose the tool.',
 brief:'Someone trying to meet an upload limit usually knows the target size. They may have no idea which PDF settings to change.',
 decision:'Use plain task names and one-line descriptions. Group conversion, compression, organisation and editing in the same directory, with a direct link to each tool.',
 number:'16',unit:'individually linked tools',result:'We opened all 16 tool links from the directory. Each loaded its own page, so a support team can send someone straight to the compressor or image resizer they need.',
 views:['The home screen presents file tasks in a searchable grid.','Two columns keep the most common actions close together on a phone.','The directory includes page numbering, watermarking and image cropping.']
 },
 {
 slug:'skidraw',tone:'#30225b',highlight:'#fadc8d',
 lead:'Let people draw before asking them to sign up.',
 brief:'A quick sketch can lose its value while a team waits for everyone to create an account. The first useful moment is putting a mark on the canvas.',
 decision:'Place an editable sample beside the invitation to open a board. The full canvas starts as a guest draft and explains where the drawing lives.',
 number:'1',unit:'click to a guest canvas',result:'In a fresh browser session, we selected Open Skidraw once. The drawing workspace opened without a login. A notice explained that the guest draft was stored in that browser.',
 views:['A sample launch plan demonstrates notes, connectors and drawing tools.','Visitors can see the sample board and its controls on a narrow screen.','The guest workspace opens with drawing tools and a local storage notice.']
 }
]
function render(k,projects,link,esc){
 const item=stories[k],next=(k+1)%stories.length
 const [name,category,host]=projects[k]
 const files=['desktop','mobile','detail'].map(view=>'/'+view+k+'.jpg')
 const labels=['Desktop','Mobile','In detail']
 const external=`<a class="btn hot" href="https://${host}/" target="_blank" rel="noopener">Visit live site ↗</a>`
 return `<div class="study" style="--case:${item.tone};--accent:${item.highlight}">
 <div class="study-top">${link(12,'← All projects','back')}<small>Case study　0${k+1} / 07</small></div>
 <div class="study-lead"><div>
 <small>${k<2?'Client website':'Studio product'}　 /　 ${category}</small>
 <h1>${name}</h1>
 <p>${item.lead}</p><div class="jump">${external}<a href="#result">See the result ↓</a></div></div>
 <div class="showcase" style="view-transition-name:skittex${k}">${require("./studio.cjs").art(k)}<div class="wide"><span>●　●　●　　 ${host}</span><img src="/project${k}.jpg" alt="${name} desktop homepage"></div>
 <img class="narrow" src="/phone-${k}.jpg" alt="${name} mobile homepage"></div></div>
 <div class="narrative"><div><small>01 / The challenge</small><p>${item.brief}</p></div><div><small>02 / Design decision</small><p>${item.decision}</p></div></div>
 <div id="result" class="result"><div><strong>${item.number}</strong><h2>${item.unit}</h2></div>
 <div><small>03 / Product outcome</small><p>${item.result}</p></div></div>
 <div class="walkthrough"><h2>Explore the <em>interface.</em></h2>
 <div class="switch">${labels.map((s,j)=>`<button data-screen="${j}" aria-pressed="${j===2}">${s}</button>`).join('')}</div>
 ${files.map((src,j)=>`<figure ${j!==2?'hidden':''}><button class="zoom" aria-label="Enlarge ${labels[j]} screenshot"><img loading="lazy" src="${src}" alt="${esc(item.views[j])}"><span>⤢</span></button><figcaption>${item.views[j]}</figcaption></figure>`).join('')}
 <dialog aria-label="Project screenshot"><div class="viewer-tools"><button aria-label="Close enlarged view">Close ×</button><button data-scale="fit">Fit</button><button data-scale="2">2×</button><button data-scale="full">Full size</button></div><div class="viewport"><img alt=""></div></dialog></div>
 <div class="study-next"><small>Next project</small>${link(23+next,projects[next][0]+' ↗')}</div></div>`
}
module.exports={stories,render}

