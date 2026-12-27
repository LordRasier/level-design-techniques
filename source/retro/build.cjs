const fs=require('node:fs'),path=require('node:path');
const esbuild=require('esbuild');
process.chdir(__dirname);
const compiled=esbuild.buildSync({entryPoints:['app.js'],bundle:true,platform:'browser',format:'iife',minify:true,write:false,charset:'utf8',legalComments:'inline'});
const license=fs.readFileSync('public/LICENSE','utf8');
const bundle=('/* Upstream game code\n'+license+'\n*/\n'+compiled.outputFiles[0].text).replace(/<\/script/gi,'<\\/script');
const html=fs.readFileSync('template.html','utf8').replace('__SCRIPT__',()=>bundle);
fs.writeFileSync('Pixel-Hop-ABC.html',html);
console.log('Built playable offline comparison',Buffer.byteLength(html),'bytes');
