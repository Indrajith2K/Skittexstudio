import {injectSpeedInsights} from '@vercel/speed-insights'
// Production only. Never include enquiry parameters or fragment text.
if (['skittex.in','www.skittex.in'].includes(location.hostname)) {
  injectSpeedInsights({route:location.pathname,beforeSend(event){
    return {...event,url:location.origin+location.pathname}
  }})
}
