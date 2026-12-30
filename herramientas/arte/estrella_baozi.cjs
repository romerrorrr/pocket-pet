// New Year star pin, 96px layer at the base of Baozi's right ear.
// Same four inks as Mantou's New Year bow. Run with Node from the project root.
const sharp = require("sharp");
const colors = {x:"18161e",s:"cc961e",y:"f6c834",h:"fff0a0"};
const pin = [
 "......xx.......",
 ".....xyyx......",
 ".....xhyx......",
 "....xyhyyx.....",
 "....xyyyyxxxx..",
 ".xxxhyyyyyyysx.",
 "xhhyyyyyyyysx..",
 ".xsyyyyyyysx...",
 "..xsyyyyyyx....",
 "...xyyyyyysx...",
 "...xyysxsyyx...",
 "..xysxx.xxssx..",
 "..xxx.....xxx..",
];
const data = Buffer.alloc(96*96*4);
pin.forEach((row,y)=>[...row].forEach((ink,x)=>{
    if(ink!==".")data.writeUInt32BE(parseInt(colors[ink]+"ff",16),4*((10+y)*96+52+x));
}));
sharp(data,{raw:{width:96,height:96,channels:4}}).png().toFile("assets/tienda/acc_amarillo_baozi.png");
