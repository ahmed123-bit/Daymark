import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
const paths=readdirSync('dist',{recursive:true,withFileTypes:true}).filter(x=>x.isFile()&&x.name!=='sw.js').map(x=>('/'+x.parentPath.slice(4)+'/'+x.name).replaceAll('\\','/').replace('//','/'))
writeFileSync('dist/sw.js',readFileSync('public/sw.js','utf8').replace('/*FILES*/',JSON.stringify(['/',...paths])).replace('BUILD_ID',Date.now()))
