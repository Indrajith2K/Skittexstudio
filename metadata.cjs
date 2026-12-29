const copy=[
 ['Creative Studio in Coimbatore','Explore Skittex Studio’s websites, identities, films and browser tools. Turn our live 3D sculpture into a personal poster or plan a project with the studio.'],
 ['About the Studio','Meet Indrajith and Dwarkesh, the founders of Skittex in Coimbatore. See how client work and products like Skidraw shape the way the studio designs.'],
 ['Creative Services in Coimbatore','Explore web development, branding, film, graphic design and product photography through interactive examples from Skittex Studio.'],
 ['Web Design and Development in Coimbatore','Switch between phone and desktop views of Skittex websites and apps. Explore the path from a visitor’s first question to a booking or enquiry.'],
 ['Brand Identity Design in Coimbatore','Test a monogram in three colour palettes and explore how Skittex builds wordmarks, type systems and brand guidelines for print and screens.'],
 ['Video Production and Editing in Coimbatore','Play a motion study, scrub the timeline and explore Skittex’s approach to planning, shooting and editing campaign films and social videos.'],
 ['Graphic Design in Coimbatore','Compare poster compositions and see how the same idea changes across formats. Explore print, campaign and digital design by Skittex.'],
 ['Product Photography in Coimbatore','Move a virtual light across a glass bottle, compare colour treatments and plan catalogue, e-commerce or campaign photography with Skittex.'],
 ['Game Development Lab','See the poster for Home Alive, an unreleased Tamil horror game, and play Spark Chase, a ten-second browser prototype. Game development services are coming soon.'],
 ...['Coimbatore','Chennai','Erode'].map((city,n)=>['Web Design for '+city,'Explore website design for '+city+' businesses. '+['Compare travel booking and education enquiry journeys.','Explore mobile enquiry flows and browser tools.','Plan a product catalogue that leads buyers to a specific quote.'][n]]),
 ['Selected Work and Case Studies','Browse seven Skittex case studies covering travel, education, document tools, a photo booth and a shared drawing canvas. Inspect the interfaces at full size.'],
 ['Project Packages','Compare Starter, Creator and Business packages, review deliverables and send your project requirements to Skittex Studio for a tailored quote.'],
 ['Frequently Asked Questions','Search answers about selecting a design studio, website development and project planning. Contact Skittex in Coimbatore for a specific brief.'],
 ['Studio Journal','Read practical notes on website budgets, choosing a design studio, e-commerce photography and the launch of FileBoop PDF.'],
 ['Choosing a Web Design Company in Coimbatore','Use live work, mobile usability and maintenance questions to compare web design companies in Coimbatore before signing a brief.'],
 ['Website Development Costs in Coimbatore (2026)','Understand the scope and content choices behind a website quote in Coimbatore and prepare a consistent brief for comparing estimates.'],
 ['Product Photography for E-commerce','Explore how lighting, close-ups and in-use photography help online shoppers judge colour, scale and texture before they order.'],
 ['Contact Skittex in Coimbatore','Share your creative brief, call the studio or start a WhatsApp conversation about a website, brand identity, film or product shoot.'],
 ['FileBoop PDF Tools','Explore FileBoop PDF by Skittex Studio for browser-based PDF conversion, compression, merging, splitting and image processing.'],
 ['Introducing FileBoop PDF','Discover why Skittex built FileBoop PDF and how to test document compression against a target upload size.'],
 ['Python Code Library','Browse seven Python learning examples.']
]
module.exports=(i,pages,services,esc)=>{
 const root=pages[0].url, url=pages[i].url
 const [label,description]=copy[i]||[pages[i].heads[0]+' Case Study',pages[i].description]
 const title=label+' | Skittex Studio',blog=[16,17,18,21].includes(i)
 const photo=i>=23?'project'+(i-23)+'.jpg':({1:'founder-i.jpg',3:'project0.jpg',5:'4.png',6:'1.png',8:'home-alive.jpg',12:'project0.jpg',20:'project5.jpg',21:'project5.jpg'})[i]||'form.webp'
 const image=root+photo
 const org={'@type':'Organization','@id':root+'#studio',name:'Skittex Studio',url:root,logo:root+'mark.png',address:{'@type':'PostalAddress',addressLocality:'Coimbatore',addressRegion:'Tamil Nadu',addressCountry:'IN'},telephone:'+919384084213'}
 const site={'@type':'WebSite','@id':root+'#website',url:root,name:org.name,publisher:{'@id':org['@id']}}
 const page={'@type':blog?'BlogPosting':i===19?'ContactPage':i===1?'AboutPage':[2,12,15].includes(i)?'CollectionPage':'WebPage','@id':url+'#page',url,name:label,description,image,inLanguage:'en-IN',isPartOf:{'@id':site['@id']}}
 const graph=[org,site,page]
 if(blog)Object.assign(page,{headline:label,author:{'@id':org['@id']},publisher:{'@id':org['@id']}})
 if(i>=3&&i<=7||i>=9&&i<=11)page.mainEntity={'@type':'Service',name:label,serviceType:services[i>=9?0:i-3],provider:{'@id':org['@id']}}
 if(i===12)page.mainEntity={'@type':'ItemList',itemListElement:pages.slice(23).map((p,k)=>({'@type':'ListItem',position:k+1,name:p.heads[0],url:p.url}))}
 if(i){
 const parent=blog?15:i>=23?12:i>=3&&i<=8?2:0
 const chain=parent?[0,parent,i]:[0,i]
 const crumb={'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:chain.map((j,k)=>({'@type':'ListItem',position:k+1,name:j===0?'Home':j===i?label:copy[j][0],item:pages[j].url}))}
 graph.push(crumb)
 if(!blog)page.breadcrumb={'@id':crumb['@id']}
 }
 const tags={'og:title':title,'og:type':blog?'article':'website','og:description':description,'og:url':url,'og:image':image,'og:site_name':org.name,'twitter:card':'summary_large_image','theme-color':'#601e19'}
 return '<title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'">'+Object.entries(tags).map(([name,v])=>'<meta '+(name.startsWith('og:')?'property':'name')+'="'+name+'" content="'+esc(v)+'">').join('')+'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')+'</script>'
}
