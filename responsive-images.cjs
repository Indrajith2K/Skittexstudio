const sharp = require('sharp')
const fs = require('node:fs')
async function optimize() {
  // Keep the story atlases at native resolution. The film samples pixel coordinates.
  for (const name of ['origin','campus','home-alive-story','dragon-small','skittex']) {
    const path = 'dist/'+name+'.webp'
    await sharp(name+'.png').webp({quality:92,smartSubsample:true}).toFile(path)
    console.log(name,fs.statSync(path).size)
  }
  for(let i=0;i<7;i++){
    await sharp('project'+i+'.jpg').resize({width:720,withoutEnlargement:true})
      .avif({quality:72,effort:4,chromaSubsampling:'4:4:4'}).toFile('dist/project'+i+'.avif')
  }
}
optimize().catch(err=>{console.error(err);process.exitCode=1})
