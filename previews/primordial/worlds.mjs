// Two river legends. Native 320x180 grid, no interpolated image layers.
export const W=320,H=180;
const {sin,cos,PI,round,sqrt,abs,min,max,floor}=Math, tau=PI*2;
const clamp=z=>min(1,max(0,z)), ease=z=>clamp(z)**2*(3-2*clamp(z));
const hash=n=>{let a=Math.imul(n+61,0x45d9f3b);a=Math.imul(a^(a>>>16),0x45d9f3b);return ((a^(a>>>16))>>>0)/4294967296};
const rgb=s=>parseInt(s,16);
function mix(a,b,f){
 f=clamp(f);let z=0;
 for(const d of [0,8,16])z|=round(((a>>d)&255)*(1-f)+((b>>d)&255)*f)<<d;
 return z;
}
const night=0x10142d,ink=0x0c1430,ochre=0xb36c3c,gold=0xf1b657,sun=0xffed9e,white=0xfffadb,ice=0xb9f6ff;
const jade=0x122433;
export function paint(out,andes,t,show=1){
 const phase=t*tau/8,breath=sin(phase*2),wave=sin(phase),rise=round((1-show)*112);
 let X=0,Y=0;
 function dot(x,y,c){
  x=round(x)+X;y=round(y)+Y;
  if(x<0||y<0||x>=W||y>=H)return;
  let i=(y*W+x)*4;out[i]=c>>16;out[i+1]=c>>8&255;out[i+2]=c&255;out[i+3]=255;
 }
 function box(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)dot(x+i,y+j,c)}
 function line(x,y,u,v,c){
  let n=max(1,round(max(abs(u-x),abs(v-y))));
  for(let i=0;i<=n;i++)dot(x+(u-x)*i/n,y+(v-y)*i/n,c);
 }
 function path(a,c){for(let i=2;i<a.length;i+=2)line(a[i-2],a[i-1],a[i],a[i+1],c)}
 function poly(a,c,edge){
  let y0=999,y1=-999;
  for(let i=1;i<a.length;i+=2){y0=min(y0,a[i]);y1=max(y1,a[i])}
  for(let y=Math.ceil(y0);y<=y1;y++){
   const xs=[];
   for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
    if((a[i+1]>y)!=(a[j+1]>y))xs.push(a[i]+(a[j]-a[i])*(y-a[i+1])/(a[j+1]-a[i+1]));
   }
   xs.sort((a,b)=>a-b);
   for(let i=1;i<xs.length;i+=2)for(let x=round(xs[i-1]);x<=round(xs[i]);x++)dot(x,y,c);
  }
  if(edge!=null)path([...a,...a.slice(0,2)],edge);
 }
 function oval(x,y,a,b,c){
  for(let j=-b;j<=b;j++){let l=round(a*sqrt(1-j*j/(b*b)));line(x-l,y+j,x+l,y+j,c)}
 }
 function star(x,y,r,c){line(x-r,y,x+r,y,c);line(x,y-r-1,x,y+r+1,c);dot(x,y,white)}
 function arc(x,y,r,from,to,c){for(let a=from;a<=to;a+=.65/r)dot(x+r*cos(a),y+r*sin(a),c)}
 function palm(x,y,h,n){
  const d=round(3*sin(phase+n)),u=x+d,v=y-h;
  line(x,y,u,v,jade);line(x+1,y,u+1,v,0x7d9662);
  for(let i=-3;i<=3;i++){
   let ex=u+i*2.2,ey=v+abs(i)*2-5+sin(i+n);
   path([u,v,(u+ex)/2,v-3,ex,ey],0x123c39);
   line(u,v,ex,v-2+abs(i),0x1c5646);
   line(u,v-1,ex-1,v-3+abs(i),0x93bb58);
  }
 }
 function pine(x,y,h,c,l){
  line(x,y,x,y-h,c);
  for(let j=1;j<h-1;j++){
   const r=floor(j*.36+hash(x+j)*1.8);
   line(x-r,y-h+j,x+r,y-h+j,c);
   if(j%3===0)line(x-r,y-h+j,x-1,y-h+j-1,l);
  }
 }
 function ridges(start,end,base,height,n,c,shade,light){
  for(let x=start;x<end;x++){
   let d=(x-start)/(end-start),z=sin(d*PI)*(.73+.16*cos(19*d+n)+.11*sin(41*d)+.05*sin(83*d));
   const y=base-round(z*height+hash(x*n)*2);
   line(x,y,x,base,c);
   let k=hash(floor(x/3)+n);
   line(x,y,x,y+round((base-y)*k*.67),sin(19*d+n)>0?shade:light);
   if(k>.45)dot(x,y,light);
  }
 }
 function pagoda(x,y,b,levels){
  box(x-b+2,y-2,2*b-3,3,ink);
  for(let i=0;i<levels;i++){
   const v=y-i*5,r=b-i;
   box(x-r+3,v-5,2*r-5,5,0x472b48);
   for(let j=-r+4;j<=r-4;j+=3)box(x+j,v-3,1,2,j%2?gold:sun);
   poly([x-r,v-5,x-r+3,v-5,x,v-8,x+r-3,v-5,x+r,v-5,x+r-2,v-4,x-r+2,v-4],0x243653,ink);
   path([x-r-1,v-6,x-r+1,v-5,x+r-1,v-5,x+r+1,v-6],0xe39e55);
  }
  line(x,y-levels*5-2,x,y-levels*5-9,ink);dot(x,y-levels*5-9,sun);
 }
 function fall(x,y,len,w,n){
  for(let u=0;u<w;u++){
   const z=round(len*(.55+hash(n+u)*.45));
   for(let j=0;j<z;j++){
    const k=(j+z*2-floor(t*24)+u*3+n)%12;
    if(j>z*.64&&hash(floor(t*10)+j+u)>(z-j)/(z*.42))continue;
    dot(x+u+round(j*j/z/z*3*sin(phase+n)),y+j,k<2?white:u===0||k<6?ice:andes?0x53cfc6:0x539ace);
   }
  }
  for(let i=0;i<8;i++)dot(x+w*.5+sin(i*6.8+phase)*4,y+len*.7+(i*7+t*8)%16,ice);
 }
 // Sky, distant mountain ranges and moving cloud banks
 const bx=andes?234:110,by=andes?57:49;
 const top=andes?0x26354d:0x0b1029,low=andes?0xffcb7e:0xb479a1;
 for(let y=0;y<H;y++){
  let c=mix(top,low,floor(24*min(1,y/129))/24);
  for(let x=0;x<W;x++){
   const r=(x-bx)**2+(y-by)**2;
   dot(x,y,r<8200?mix(c,andes?0xffb64f:0x73bef2,floor(12*(1-r/8200)**3)/22):c);
  }
 }
 for(let i=0;i<155;i++){
  const x=hash(2*i)*W,y=hash(2*i+1)*114;
  if(andes&&y>45)continue;
  if(i%21===0)star(x,y,1,sun);else dot(x,y,mix(top,white,.5+.43*sin(i+phase*3)));
 }
 for(const r of [36,39,52])arc(bx,by,r,0,tau,andes?0xe0ac6d:0x6485b3);
 oval(bx,by,31,31,andes?0xffda80:0xf3f6cd);
 oval(bx-2,by-2,28,28,andes?0xffefab:0xfff9e0);
 if(!andes)for(let j=0;j<20;j++)oval(bx+round(hash(j)*33-20),by+round(hash(j+60)*30-18),1+j%4,1+j%3,0xedeac8);
 for(let n=0;n<22;n++){
  const x=round(hash(n+90)*350-20+wave*5),y=round(hash(n+43)*70+15);
  const c=mix(top,low,y/130+.15);
  for(let j=0;j<6;j++)box(x+j*4-9,y-j%3,6+round(hash(j+n)*16),1,c);
 }
 for(let i=0;i<3;i++){
  const base=138+i*4,col=andes?[0x9f7a6a,0x495d61,0x263e49][i]:[0x70587e,0x384267,0x22294f][i];
  for(let j=-1;j<5;j++)ridges(j*92+28*i,j*92+28*i+109,base,(3-i)*17+16,i+j+7,col,col,mix(col,low,.15));
 }
 if(andes){for(let j=0;j<4;j++)palm(9+j*7,145,22+j*7,j)}else pagoda(295,142,8,4);
 const level=147;
 for(let y=level;y<H;y++)box(0,y,W,1,mix(andes?0x517476:0x53567e,night,(y-level)/32));
 for(let i=0;i<365;i++){
  let y=level+round(hash(i)*32),x=hash(i+700)*W+sin(phase+i)*6;
  box(x,y,1+round(hash(i*3)*10),1,abs(x-bx)<12+13*hash(i+80)?i%3?gold:sun:i%2?andes?0x8daa93:0x778bbb:0x222c4e);
 }
 // The two creatures share only the landscape primitives.
 Y=round(2*breath)+rise;
 if(!andes){
  const ocean=0x182452,deep=0x11183f,blue=0x24477b,pearl=0x73d8e5;
  const ty=round(8*wave);
  // Split flukes and trailing filaments
  function vane(a,b,c,d,e,f,g,h,w,col,shine){
   let last;
   for(let i=0;i<=100;i++){
    const t=i/100,u=1-t;
    const x=u**3*a+3*u*u*t*c+3*u*t*t*e+t**3*g;
    const y=u**3*b+3*u*u*t*d+3*u*t*t*f+t**3*h;
    const dx=u*u*(c-a)+2*u*t*(e-c)+t*t*(g-e),dy=u*u*(d-b)+2*u*t*(f-d)+t*t*(h-f);
    const k=w*(.28*u+sin(PI*t)**.75)/Math.hypot(dx,dy);
    const A=[x-dy*k,y+dx*k],B=[x+dy*k,y-dx*k];
    if(last){
     poly([...last.A,...A,...B,...last.B],col);
     path([...last.B,...B],shine);path([...last.A,...A],ink);
    }
    last={A,B};
   }
  }
  vane(208,88,265,85+ty,229,30+ty,286,17+ty,11,blue,pearl);
  vane(223,82,266,74+ty,252,33+ty,306,29+ty,6,ocean,ice);
  vane(236,65+ty,273,51+ty,282,93+ty,313,50+ty,9,blue,pearl);
  vane(230,70+ty,269,65+ty,282,102+ty,304,73+ty,4,deep,gold);
  vane(233,71+ty,255,62+ty,245,27+ty,304,10+ty,2,0x92bae8,sun);
  for(let j=0;j<3;j++)vane(232,66+ty,273,44+ty+j*4,282,94+ty,309,42+ty+j*5,1,pearl,j===0?gold:ice);
  path([235,72+ty,246,54+ty,260,38+ty,279,31+ty],gold);
  path([240,75+ty,256,67+ty,276,73+ty,292,68+ty],sun);
  // Distant wing
  for(let j=0;j<6;j++)vane(143,81,183,56,172+j*5,11+j*5+ty*.4,209+j*6,6+j*6+ty*.4,7,blue,j%2?0x70b8cf:gold);
  // River islands on the back
  ridges(83,196,81,48,6,0x25335c,0x162343,0x4a8196);
  ridges(64,165,78,32,4,0x1b4054,0x162341,0x296970);
  for(let j=0;j<40;j++)pine(68+j*3,79-round(8*sin(j*.08)),5+round(8*hash(j)),0x10263f,0x366369);
  pagoda(106,63,10,4);pagoda(163,68,8,3);
  for(let i=0;i<3;i++)fall(124+i*2,57+i,20,2,i);
  // Pectoral fin behind the jaw
  vane(104,110,102,137,69,139,49,150+breath*3,8,blue,0x6285b8);
  vane(103,110,96,144,73,147,69,157+breath*3,4,deep,gold);
  const back=[29,100,32,92,42,85,61,79,84,74,110,71,139,71,171,77,198,82,217,82,230,75+ty,245,56+ty];
  poly([...back,251,63+ty,243,81+ty,227,94,212,99,187,109,161,121,121,130,89,130,63,125,43,117,33,110],ocean,ink);
  poly([31,98,46,89,68,84,86,86,121,82,147,84,177,90,206,90,226,85+ty*.4,205,96,166,99,122,94,79,99,47,103],blue);
  poly([30,101,46,101,65,98,89,98,124,91,169,94,200,97,226,87,197,104,155,120,92,128,52,116],deep);
  path(back,pearl);
  path([35,94,44,88,62,82,86,78,107,77,139,78,169,82,190,88],0x4c78a2);
  poly([33,108,48,110,67,110,83,106,104,106,124,108,175,103,151,120,120,128,91,129,65,124,44,116],0x6088ac);
  poly([35,110,64,114,96,112,111,111,143,109,129,119,89,125,63,122],0xa3d2df);
  for(let j=0;j<6;j++)path([40+j*9,111,58+j*8,117,78+j*7,122,96+j*6,124],0x41648e);
  path([32,106,41,109,57,110,70,109,85,105,108,105],ink);
  path([34,107,46,110,63,111,84,107,101,106],sun);
  for(let i=0;i<86;i++){
   const x=47+hash(i)*163,y=87+hash(i+120)*12;
   dot(x,y,sin(phase*3+i)>.3?white:0x638cb6);
  }
  const map=[99,94,113,87,130,93,150,83,165,91,179,87,196,91,217,86];
  path(map,0x847561);
  for(let i=0;i<map.length;i+=2)star(map[i],map[i+1],sin(phase*3+i)>.15?1:0,sun);
  // Luminous eye and gilded brow
  poly([62,93,75,95,88,90,78,101,68,101],ink);
  path([58,91,68,93,75,93,90,87,95,87],gold);
  path([65,96,73,98,81,95],sun);
  if(cos(phase)<.996){oval(73,98,3,2,gold);box(73,96,1,4,ink);dot(72,97,white)}
  path([68,102,76,103,90,97],0x5ca7bf);
  for(let j=0;j<3;j++)path([40+j*4,93-j,42+j*4,92-j,45+j*4,92-j],pearl);
  // Cascades on the far side and the hanging lakes
  
  // Six overlapping flight feathers driven by a common shoulder
  const swing=round(10*sin(phase*2-.4));
  for(let j=6;j>=0;j--){
   const tipX=257-j*15,tipY=111+j*8+swing;
   vane(107,104,142,92+j*3,175,143+j*3+swing,tipX,tipY,5+j*.4,j%2?blue:ocean,j%3===1?gold:pearl);
   vane(112,104,140,103+j*3,182,142+j*3+swing,tipX,tipY-2,1,blue,0x649fc8);
  }
  vane(108,101,151,89,187,134+swing,263,92+ty,4,blue,gold);
  vane(115,104,171,108,211,145+swing,288,94+ty,1,ice,pearl);
  for(let j=0;j<3;j++)path([111+j*5,103+j*2,119+j*6,109+j*2,128+j*6,110+j*3],gold);
  for(let j=0;j<15;j++)dot(122+j*6,107+round(j*1.4+3*sin(j*.4)+swing*j/25),sun);
  // Rivulets run over the skin from two separate springs.
  path([124,63,123,76,117,78,119,80,110,81,107,84],ice);
  path([125,63,124,76,118,78,120,80,111,81,108,84],pearl);
  fall(105,83,61,4,1);fall(110,83,35,2,3);
  fall(183,83,29,2,4);
  for(let i=0;i<4;i++){
   const v=sin(phase+i*2)*4;
   vane(74,120,45,150+v,18,110+v,5+i*8,139+i*5,1,i===2?gold:blue,i===2?sun:pearl);
  }
 }else{
  const shadow=0x142932,rock=0x29464a,glint=0x78b595,moss=0x688843,leaf=0xa5bc57,teal=0x1d7568;
  const stroke=round(7*sin(phase*2));
  // Far legs, tail and the belly
  poly([67,94,42,110,13,115,29,120,64,116,90,102],rock,shadow);
  path([18,116,39,115,62,102],glint);
  poly([95,106,73,126,64,146+stroke,82,142+stroke,111,119],rock,shadow);
  poly([209,104,240,126,258,143-stroke,248,147-stroke,229,139,201,115],rock,shadow);
  poly([39,98,65,92,197,88,226,100,220,117,192,128,154,133,99,129,61,119],shadow,ink);
  poly([62,110,137,111,221,105,208,118,186,124,157,130,99,126],0x97714b);
  for(let j=0;j<8;j++){
   const x=74+j*16,y=118+round(7*sin(j*.45));
   poly([x-7,y-8,x+10,y-9,x+5,y-1,x-5,y],0xc5a060,rock);
   line(x-4,y-2,x+4,y-3,sun);
  }
  // Glacial peaks, facets of granite and forest
  poly([37,99,56,71,78,58,122,49,170,52,204,69,224,100],rock,shadow);
  ridges(48,213,80,69,5,0x547670,rock,0x869984);
  const peaks=[[67,53,22],[89,37,29],[114,49,19],[137,17,40],[163,43,27],[184,48,24]];
  for(const [x,y,r] of peaks){
   poly([x-r,77,x-r*.66,y+24,x-9,y+11,x-6,y+9,x,y,x+4,y+8,x+8,y+10,x+r*.62,y+27,x+r,78],0x496463,rock);
   poly([x-r,77,x-5,y+9,x,y,x-3,y+22,x-15,70],0x769080);
   poly([x-5,y+10,x-1,y+6,x-8,y+30,x-13,y+33],0xa7ab86);
   poly([x,y,x+3,y+9,x+6,y+13,x+17,y+40,x+4,y+28],0x233f49);
   if(y<40){
    poly([x-11,y+15,x-6,y+7,x,y,x+5,y+9,x+8,y+11,x+12,y+18,x+4,y+13,x+3,y+19,x-1,y+12,x-5,y+15,x-4,y+10],0xffedba);
    path([x,y,x+3,y+9,x+6,y+11,x+10,y+17],0xb2ced0);
   }
  }
  ridges(55,167,81,31,8,teal,0x1b4d46,0x4e8153);
  ridges(126,208,81,30,9,0x245147,0x143f3f,0x648c52);
  for(let i=0;i<106;i++){
   let x=54+round(hash(i*3)*148),y=70-round(sin((x-51)*.021)*10)+round(hash(i)*12);
   oval(x,y,3+i%3,3,0x1c423b);oval(x,y-2,3,2,i%2?0x457746:moss);
   line(x-1,y-4,x+1,y-4,i%2?leaf:0x82a758);
  }
  for(const [x,y,h] of [[76,68,19],[84,66,13],[166,65,22],[177,62,31],[186,68,19],[195,70,14]])palm(x,y,h,x);
  path([141,46,136,51,141,54,125,58,110,61,138,64,133,69,116,73,100,80],ice);
  path([142,46,137,51,142,54,126,58,113,61,141,64,134,70,120,73,105,80],0x53d4cd);
  for(let i=0;i<4;i++)line(124-i*4,67+i,143-i*4,67+i,0x8ae6da);
  // Deep scutes with an inset emerald in each plate
  const plate=(x,y,w,h,i)=>{
   const ring=(r,c)=>poly([x-w*r,y-h*.5*r,x-w*.3*r,y-h*r,x+w*.6*r,y-h*.9*r,x+w*r,y-h*.2*r,x+w*.7*r,y+h*.65*r,x-w*.16*r,y+h*r,x-w*.9*r,y+h*.4*r],c);
   ring(1.08,shadow);ring(.97,0x967045);ring(.89,0x215055);ring(.74,shadow);ring(.61,0x28645a);
   path([x-w*.94,y-h*.48,x-w*.3,y-h*.95,x+w*.58,y-h*.85],gold);
   path([x-w*.61,y-h*.24,x-w*.15,y-h*.62,x+w*.3,y-h*.57],glint);
   poly([x-4,y,x,y-6,x+4,y,x,y+6],0x119981,shadow);
   poly([x-3,y,x,y-5,x,y+2],0x75f5b2);
   if(sin(phase*2+i)>.5)star(x-1,y-2,1,sun);
  };
  for(const [i,a] of [[57,94,14,11],[80,88,13,15],[106,84,15,17],[136,82,17,20],[168,84,16,18],[194,89,13,15],[212,94,11,12]].entries())plate(...a,i);
  poly([36,99,64,101,92,103,129,104,172,103,204,100,224,96,223,104,196,110,156,114,108,114,65,110,41,105],0xb27d43,shadow);
  path([38,100,96,105,144,106,189,104,219,99],sun);
  for(let i=0;i<19;i++){
   const x=45+i*9,y=102+round(5*sin(i*.17));
   path([x,y,x+3,y+3,x+7,y],0x5f503a);dot(x+3,y+1,gold);
  }
  // Slow paddle strokes
  function paddle(x,y,dx,dy,w){
   const q=(u,v)=>[x+dx*u-dy*v*w/47,y+dy*u+dx*v*w/47];
   const shape=(points,c,e)=>poly(points.flatMap(([u,v])=>q(u,v)),c,e);
   shape([[0,-.7],[.32,-1],[.8,-.57],[1,-.05],[.96,.2],[.45,.88],[.1,.84]],rock,shadow);
   shape([[.16,.6],[.54,.46],[.96,.04],[.94,.24],[.41,.84]],0x83a779);
   for(let i=0;i<4;i++){
    const u=i*.17+.1;
    shape([[u,-.6],[u+.13,-.7+i*.09],[u+.22,-.2],[u+.14,.2],[u,-.06]],i%2?teal:0x476958,shadow);
    line(...q(u+.04,-.54),...q(u+.1,-.54),gold);
    dot(...q(u+.11,-.2),glint);
   }
   path([.14,.44,.73].flatMap((u,i)=>q(u,[.48,.16,.25][i])),gold);
  }
  paddle(76,107,-38,28+stroke,10);
  paddle(184,109,-32+stroke,52,17);
  // Golden scale rims and bronze tips
  for(let i=0;i<3;i++){
   let x=156+stroke+i*4,y=158-i*4;
   poly([x-4,y-3,x+1,y-4,x-5,y+3],gold,shadow);
  }
  // Neck, hooked beak, scale rows and a heavy amber eyelid
  const lift=round(2*sin(phase*2+.7));
  Y+=lift;
  poly([195,107,214,96,230,88,240,77,251,72,269,71,284,76,294,86,296,96,291,103,289,98,278,107,264,109,247,109,227,118,206,119],0x335b51,shadow);
  poly([210,116,232,105,254,101,264,95,290,93,289,98,279,105,266,108,245,108,225,117],0xc5ad6a);
  path([213,117,229,112,246,106,269,106,283,101],sun);
  for(let i=0;i<5;i++)path([217+i*6,105-i,223+i*6,109-i,227+i*6,108-i],0x725840);
  poly([234,89,244,78,252,75,267,73,282,78,293,88,294,95,289,92,275,89,254,94,237,94],0x679271);
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){
   let x=230+i*6-j*5,y=90+j*5-i;
   poly([x-4,y,x,y-3,x+3,y,x-1,y+2],j===0?0x749474:teal,0x214446);
   dot(x,y-2,glint);
  }
  poly([252,82,262,83,273,87,267,94,258,94,253,89],shadow);
  path([245,78,254,74,269,73,281,78],0x9eb36f);
  path([237,86,246,81,252,82,245,85,239,91],gold);
  poly([253,89,249,94,238,99,246,92],0x88ae63);
  path([249,80,259,80,274,86,281,85],gold);
  path([251,79,261,79,274,84],sun);
  if(cos(phase+.8)<.99){oval(264,89,4,3,gold);box(264,87,2,5,ink);dot(263,88,white)}
  path([259,94,266,95,275,89],0xebd07a);
  path([274,93,283,95,289,92,293,95,292,100],shadow);
  path([284,83,289,84,293,90],sun);
  line(285,87,288,87,shadow);
  path([239,109,240,114,234,121,235,116,233,115],0x82b16a);
  for(let i=0;i<4;i++){
   const x=243+3*i;
   path([x,109,x+1,113,x+round(3*wave),121-i*2],0x376c4a);
   dot(x,112,leaf);
  }
  for(let i=0;i<3;i++)path([255+i*5,106,254+i*5,110+i,258+i*5,108],0x5d8847);
  Y-=lift;
  // Moss fringe, wax palms, spilling source of the Magdalena
  for(let i=0;i<86;i++){
   const x=43+round(hash(i+23)*164),y=60+round(((x-133)/18)**2)+round(hash(i+140)*4);
   oval(x,y,4,2,0x20443d);oval(x-1,y-2,3,2,i%3?moss:leaf);
   if(i%3===1)line(x,y,x-1,y+hash(i)*9,0x427747);
   if(i%4===0)box(x,y-4,2,2,i%8?gold:0xff9160);
  }
  // A single continuous blue line from the summit to the river.
  for(let j=0;j<4;j++)path([140+j,49,135+j,52,141+j,54,125+j,58,109+j,61,137+j,64,131+j,67,105+j,68,92+j,73],j===0?ice:j===2?0x178ca3:0x51d4cd);
  fall(91,73,73,5,2);fall(97,72,42,2,3);fall(149,69,60,3,4);
  for(let i=0;i<3;i++){
   const x=52+83*i+round(10*sin(phase+i)),y=17+(i%2)*10+round(cos(phase+i)*4);
   const f=round(3*sin(phase*3+i));
   poly([x-9,y-2+f,x-5,y-2+f,x,y+1,x+5,y-2+f,x+10,y-3+f,x+4,y+1+f,x+1,y+2,x,y+4,x-2,y+1],shadow);
   dot(x,y,white);
  }
 }
 Y=0;
 for(let j=0;j<35;j++){
  const x=hash(j+365)*W+4*cos(phase+j),y=146+14*hash(j+964)+sin(phase+j)*4;
  if(j%7===0)star(x,y,1,sun);else dot(x,y,andes?sun:ice);
 }
 if(rise>0)for(let y=148;y<H;y++)box(0,y,W,1,mix(andes?0x517476:0x53567e,night,(y-level)/32));
}
