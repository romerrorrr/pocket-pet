export function costa(m,x,y,w,h,momentoV,ahora,gris=false,alfa=1){
 const width=Math.round(w*61/h),sunX=Math.floor(width*.71);
 m.save();m.globalAlpha*=alfa;m.beginPath();m.rect(x,y,w,h);m.clip();m.translate(x,y);m.scale(w/width,h/61);
 const night=momentoV==='noche',sun=momentoV==='atardecer';
 const C=(night?'182146 24315c 3b3f6f 574877 8e79a3 423e65 322e55 1c294c 11213b 24345d 33436c 757ea4 fff2bd 273650 172438 101f31 f9bc69 804b58':momentoV==='amanecer'?'878eb5 c6acc2 fac7b2 ffdeac f8e5c8 b69db3 997e99 726780 505471 7588a0 8da7b8 f7ceb2 fff6db 4b5368 38475c 293847 ffea96 a75751':sun?'947e9e c88b93 eaa08b f7bb8a ffd598 b87e84 986c7b 715971 514960 967287 c48b8b ffc491 fff2be 494358 39394c 23303d ffce70 aa5450':'619bc0 84bccc a8d4d9 c4e0d9 f8e7bf 91b1bb 7898a7 57778c 365e6d 46869b 60a4b3 a3d5cc fff2d4 365862 284955 193242 f4cd8a ac5545').split(' ').map(v=>'#'+v);
 const f=(x,y,w,h,k)=>{m.fillStyle=C[k];m.fillRect(x,y,w,h)},dot=(x,y,k)=>f(x,y,1,1,k);
 for(let i=0;i<5;i++)f(0,[0,8,14,19,24][i],width,32,i);
 for(let j=-5;j<=5;j++){let a=Math.floor(Math.sqrt(27-j*j));f(sunX-a,16+j,a*2+1,1,12)}
 if(night)for(let i=0;i<width*.33;i++)dot((i*29)%width,(i*i*3)%19,12);
 const repeat=(span,speed,draw)=>{let dx=Math.floor((ahora-9200)*speed/1000+span*3)%span;for(let x=-dx-span;x<width+1;x+=span)draw(x)};
 repeat(96,1,x=>{for(let [u,v,w] of [[3,9,18],[8,7,8],[13,8,5],[18,11,12],[41,19,19],[59,18,14],[77,12,14],[80,11,5]])f(x+u,v,w,1,night?2:4)});
 function ridge(x,pts,k,base){for(let i=1;i<pts.length;i++){let [a,b]=pts[i-1],[c,d]=pts[i];for(let u=a;u<c;u++){let y=Math.floor(b+(d-b)*(u-a)/(c-a));f(x+u,y,1,base-y,k)}}}
 repeat(144,2,x=>{ridge(x,[[0,24],[12,15],[17,17],[21,14],[31,21],[36,20],[54,29],[75,21],[84,24],[99,12],[108,19],[114,17],[126,24],[137,21],[144,24]],5,35);ridge(x,[[0,27],[8,24],[12,25],[25,19],[39,29],[53,32],[68,27],[91,29],[112,23],[125,30],[144,27]],6,35);for(let [u,v,w] of [[96,15,7],[94,16,4],[99,16,3],[19,16,5],[20,15,3]])f(x+u,v,w,1,night?3:sun?3:4)});
 f(0,34,width,27,9);f(0,34,width,2,10);
 for(let j=0;j<width*.64;j++){let y=36+j*7%23,x=(j*37+(width>120?j*j*13:0)+Math.floor(ahora/570))%(width+6)-5;f(x,y,j%5+1,1,j%3?10:11)}
 for(let j=0;j<16;j++)f(sunX-2+Math.round(2*Math.sin(ahora/950+j*12))-j%4,35+j,2+j%7,1,j%4===0?12:11);
 repeat(width>120?272:192,5,x=>{
 ridge(x,[[0,32],[8,28],[16,30],[29,37],[39,38],[41,40]],7,41);ridge(x,[[88,40],[96,35],[111,29],[122,31],[136,25],[150,33],[166,30],[192,32]],7,41);
 for(let u of [1,4,7,9,12,15,18,104,110,118,127,137,145,173,181,189]){let y=31+u%3;f(x+u,y,1,6,8);f(x+u-1,y+2,3,3,8)}
 for(let [a,y,w] of [[0,35,8],[9,34,6],[16,36,7],[23,37,5],[96,37,6],[105,34,8],[116,36,5],[133,32,9],[144,36,7],[162,34,8],[173,35,7],[183,34,8]]){let u=x+a;f(u,y,w,41-y,night?13:4);f(u+w-2,y,2,41-y,5);f(u-1,y-1,w+2,1,14);f(u+1,y-2,w-2,1,17);for(let q=1;q<w-1;q+=3)f(u+q,y+1,1,2,night||sun?16:8)}
 f(x,40,38,2,8);f(x+93,40,99,2,8);
 let u=x+31;f(u-3,28,7,12,13);f(u-2,27,5,12,12);f(u+1,28,2,11,4);f(u-2,32,5,3,17);f(u-3,26,7,2,14);f(u-2,22,5,4,14);f(u-1,23,3,2,16);f(u-3,22,7,1,17);f(u-1,21,3,1,17);dot(u,20,14);if(Math.floor(ahora/1500)%2===0)f(u-1,23,3,2,12);
 for(let v of [5,16,29,100,110,136,171,182]){f(x+v,43,2,1,11);dot(x+v+1,45,10)}
 });
 repeat(152,9,x=>{let u=x+144;f(u,47,10,1,14);f(u+2,48,6,1,13);f(u+4,38,1,9,14);for(let j=0;j<6;j++)f(u+5,40+j,1+(j>>1),1,12);f(u+2,50,7,1,10)});
 repeat(120,24,x=>{for(let u=0;u<120;u++){let y=56+((u*73+Math.floor(u/9))%4);f(x+u,y,1,6,14);if(u%7===0)dot(x+u,y,16)}for(let u of [9,14,17,57,59,94]){for(let j=0;j<7;j++)f(x+u-(j>>2),51+u%4+j,1+2*(j>>2),1,13)}});
 if(night||sun)for(let i=0;i<width/11;i++){let x=3+(17*i+Math.floor(3*Math.sin(ahora/850+i)))%(width-6),y=49+i%5+Math.round(Math.sin(ahora/660+i));if(Math.sin(ahora/510+i*2)>.1)dot(x,y,16)}
 if(gris){m.fillStyle="rgba(68,83,109,.36)";m.fillRect(0,0,width,61)}
 m.restore();
}