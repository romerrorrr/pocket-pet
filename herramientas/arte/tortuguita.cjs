// Node + sharp, run at the root. Solid pixels on a transparent 30 × 26 grid.
// x outline, d/m/l shell plates, r rim, s/g/h skin, b cheek, f petals, y flower centre.
const sharp=require("sharp");
const skins={
 jade:"273b37 275746 438459 87b956 f2ce70 659e6c acd97a e5ef9e f59470 f68686 ffea94",
 mandarina:"4b3030 964531 e67932 ffbb47 ffe398 9a8e53 d5d77a fff1a9 ed8a61 fff6db ffd548",
 laguna:"253651 28518b 248da0 5bd5bb f5daa0 598e99 98dccc d3f5db f49389 f7f4d9 ffb544",
 sakura:"52354b 9c526c dc8291 ffbdb4 ffd390 c98b74 ffd9ad fff0cb ee8771 fff3ea ffbc47",
 tinta:"302939 473b59 64577b 958aa4 e89052 726578 aca2af e5d7c0 f59685 ff9a44 fff192",
 luna:"212440 28396a 434f93 788ae1 f3b951 527399 82caca c3f8df d4959d a7f1fc ffe486"
};
const shell=[
 "......xxxxxxxx......",
 "....xxlllmmlmlxx....",
 "...xlldllllllmdmx...",
 "..xllldlmmmmmmdmmx..",
 ".xlmmdmdmmmmmddmmmx.",
 ".xmmdmmdddddddmmmmdx",
 "xlmmdmmmdmmmdmmmmmdx",
 "xmmmdmmmdmmmdmmmdddx",
 "xmmddmmmdddddmmddddx",
 "xdddmddddddddddddddx",
 "xrrrrrrrrrrrrrrrrrrx",
 ".xrrrrrrrrrrrrrrrrx.",
 "..xxxxxxxxxxxxxxxx.."
];
const head=[
 "...xxxxxx...",
 ".xxhhhhggxx.",
 "xhggggggggx.",
 "xggggggggggx",
 "xgggggggxggx",
 "xgggggggxggx",
 "xggggbbggggx",
 ".xggggghhhx.",
 "..xsshhhhx..",
 "...xxxxxx..."
];
function sprite(p,frame,gesture=false){
 const w=gesture?48:30,H=gesture?44:26,bytes=Buffer.alloc(w*H*4);
 function draw(x,y,rows){
  for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){
   const ink=rows[j][i];if(ink===".")continue;
   const X=x+i+(gesture?9:0),Y=y+j+H-26;
   if(X<0||X>=w||Y<0||Y>=H)throw Error([p,frame,X,Y]);
   bytes.writeUInt32BE(p[ink],(Y*w+X)*4);
  }
 }
 const hidden=gesture&&frame===1,peek=gesture&&(frame===0||frame===2);
 const sleep=!gesture&&(frame===4||frame===5), walk=!gesture&&frame>=6;
 const stride=walk?frame-6:0;
 const low=hidden?3:peek||sleep?2:0;
 const sx=hidden?5:peek?4:sleep?3:1,sy=9+low+(walk&&stride%2?1:0);
 const happy=gesture?frame>=4:frame===3;
 if(!hidden){
  const foot=[".xxx.","xggsx","xggsx","xhgsx",".xxx."];
  draw(sx+4,20,[".xxxxxxxxxxxx.","xrrrrrrrrrrrrx","xsssssssssssx.",".xxxxxxxxxxx.."]);
  draw(sx+5,21,["xxx","xsx","xsx","xxx"]);
  draw(sx+11,21,["xxx","xsx","xsx","xxx"]);
  draw(sx+1+[0,1,1,0][stride],21-(stride===1?1:0),foot);
  draw(sx+14+[0,-1,0,1][stride],21-(stride===3?1:0),foot);
  if(!peek&&!sleep)draw(0,18,["xx","xgx",".xx"]);
 }
 draw(sx,sy,shell);
 const cx=sx+10;
 if(p.m===0x434f93ff){
  draw(sx+6,sy+1,["..rr...y.",".rr......",".rr....l.","..rrrr...","........y"]);
  draw(sx+2,sy+5,[".y.","yyy",".y."]);
 }else draw(sx+8,sy+2,[".lll.","l...l",".lll."]);
 // The little plant folds, then opens into a flower.
 const growth=gesture?[0,0,1,2,3,4][frame]:0;
 draw(cx-4,sy-4,["......xxx","xxx..xhlx","xhgxxlgx.",".xxgxgx..","...xxx..."]);
 if(growth){
  const y=sy-3-growth;
  for(let i=y;i<sy-1;i++)draw(cx,i,["xg"]);
  if(growth===1)draw(cx-1,y-2,[".xx.","xffx",".xx."]);
  else if(growth===2)draw(cx-2,y-3,["..xx..",".xffx.","xfyffx",".xxxx."]);
  else draw(cx-4,y-6,["...xxx...","..xfffx..","xxxfhfxxx","xffyyyffx","xhfyyyfhx",".xxfyfxx.",".xfhxffx.","..xx.xx.."]);
 }
 if(!hidden){
  let x=peek?14:sleep?16:18,y=peek?16:sleep?16:walk?[12,14,13,12][stride]:frame===1?12:11;
  if(gesture&&frame>=3)y=frame===3?12:10;
  if(gesture&&frame===0)y=16;
  let face=[...head];
  if(sleep||(!gesture&&frame===2)||happy||gesture&&frame===0){
   face[4]=happy?"xgggggggxggx":"xggggggggggx";
   face[5]=happy?"xggggggxgxgx":"xggggggxxxgx";
  }
  if(!walk&&!sleep&&!peek){
   face[4]=happy?"xggxggggxggx":frame===2?"xggggggggggx":"xggxggggxggx";
   face[5]=happy?"xgxgxggxgxgx":frame===2?"xgxxxggxxxgx":"xggxggggxggx";
   face[6]="xgbbggggbbgx";
   face[7]=happy?".xghhxxhhgx.":".xghhhhhhgx.";
  }
  if(!peek&&!sleep)draw(19,18,["xggggx","xggghx","xsshhx",".xxxx."]);
  draw(x,y,face);
  if(sleep&&frame===5)draw(26,15,[".xx","xhx",".x."]);
 }
 return sharp(bytes,{raw:{width:w,height:H,channels:4}}).png().toBuffer();
}
(async()=>{
 for(const [id,colors] of Object.entries(skins)){
  const p=Object.fromEntries(colors.split(" ").map((v,i)=>["xdmlrsghbfy"[i],parseInt(v+"ff",16)]));
  for(const gesture of [false,true]){
   const width=gesture?48:30,height=gesture?44:26,count=gesture?6:10;
   const frames=await Promise.all(Array.from({length:count},(_,i)=>sprite(p,i,gesture)));
   const dir="assets/mascotas/";
   if(id==="jade"&&!gesture)require("fs").writeFileSync(dir+"tortuguita_sentado.png",frames[0]);
   await sharp({create:{width:width*count,height,channels:4,background:"#00000000"}})
   .composite(frames.map((input,i)=>({input,left:i*width,top:0}))).png().toFile(dir+(gesture?"t":"p")+"_tortuguita_"+id+".png");
  }
 }
})();
