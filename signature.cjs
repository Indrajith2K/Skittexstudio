const curve='M 312 103 C 242 15 72 40 72 135 C 72 238 302 176 302 290 C 302 384 136 413 60 324'
const lines=Array.from({length:54},(_,i)=>{
 const t=i/53-.5
 return '<path d="'+curve+'" transform="translate('+t*42+' '+t*28+') rotate('+t*25+' 190 215)"/>'
}).join('')
module.exports='<svg class="signature" viewBox="0 0 380 430" aria-hidden="true"><defs><linearGradient id="copper" x2=".8" y2="1"><stop stop-color="#58120d"/><stop offset=".33" stop-color="#ef602a"/><stop offset=".55" stop-color="#8f180f"/><stop offset=".82" stop-color="#ee7938"/><stop offset="1" stop-color="#5e110c"/></linearGradient></defs><g fill="none" stroke="url(#copper)" stroke-width="1.45">'+lines+'</g></svg>'
