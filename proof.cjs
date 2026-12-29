module.exports=link=>`<aside class="client-proof" aria-label="Client websites">
${[
 [23,'dare','D2R Holidays','d2rholidays','Travellers can compare 22 itineraries before asking for a quote.'],
 [24,'bulletin-small','Bulletinn Groups','bulletinngroups','Students can reach an adviser by phone, WhatsApp or Instagram from the homepage.']
].map(([id,img,name,host,result])=>`<div><img loading="lazy" decoding="async" src="/${img}.png" alt=""><div><strong>${name}</strong><p>${result}</p><div class="proof-links">${link(id,'Case study →')}<a href="https://www.${host}.com/" aria-label="Live site ↗ for ${name}">Live site ↗</a></div></div></div>`).join('')}
</aside>`
