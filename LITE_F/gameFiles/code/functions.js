function getSeta(x1,y1,x2,y2){let r1=Math.sqrt(x1*x1+y1*y1);//angle between 2 victors
 let r2=Math.sqrt(x2*x2+y2*y2);let cos1=x1/r1;let cos2=x2/r2;let sin1=y1/r1;
 let sin2=y2/r2;let sita1=Math.acos(cos1);if(sin1<0){sita1=(2*Math.PI)-sita1}
 let sita2=Math.acos(cos2);if(sin2<0){sita2=(2*Math.PI)-sita2} if(r1==0||r2==0){return 0}else{
 if((sita2-sita1)<0){return((sita2-sita1)+(2*Math.PI))}else{ return (sita2-sita1)};}}
function sita_2_cor(r,sita){let x= r*Math.cos(sita);let y= r*Math.sin(sita);return[x,y];}
// 1 degree = 0.017453293 radians
function cor_2_sita(x,y){var r=Math.sqrt(Math.pow((x),2)+Math.pow((y),2));var cosinSita=x/r;var sinSita=y/r;var sita=Math.acos(cosinSita);if(sinSita<0){sita=(2*Math.PI)-sita;}if(r!=0){ return [r,sita]}else{return [0,0]}}
function calkdistans(x1,y1,x2,y2){return(Math.sqrt(Math.pow((x2-x1),2)+Math.pow((y2-y1),2)));}
let dst=(a,b)=>(calkdistans(a.x,a.y,b.x,b.y))
let unitV=(X=0,Y=0)=>{let D=dst({x:X,y:Y},{x:0,y:0});return[X/D,Y/D]}
/*
function _7ll(p1x,p1y,p2x,p2y,vx,vy){let _d=dst({x:0,y:0},{x:vx,y:vy})
let Paralel=unitV({x:p1x,y:p1y},{x:p2x,y:p2y});
let Orthognal=[Paralel[1],-Paralel[0]]
let sita=getSeta(vx,vy,p2x-p1x,p2y-p1y)
let m2=_d*Math.sin(sita);return [m2*Orthognal[0],m2*Orthognal[1]]}
*/

// getSeta , unitV , dst
let _7ll=(p1x,p1y,p2x,p2y,vx,vy,p=0)=>{
//let slope=((p2y-p1y)/(p2x-p1x));
let sita=getSeta(vx,vy,p2x-p1x,p2y-p1y);
let paralel=unitV(p2x-p1x,p2y-p1y)
let orthognal=[-paralel[0],paralel[1]]
let D=dst({x:0,y:0},{x:vx,y:vy})
if(!p){
return [Math.sin(sita)*orthognal[1]*D,
Math.sin(sita)*orthognal[0]*D]}
return [Math.cos(sita)*paralel[1]*D,
Math.cos(sita)*paralel[0]*D]}
let Q=(x,y)=>(x?x:y)
let quadSolv=(A=0,B=0,C=0)=>
([(-B+((B*B-4*A*C)**0.5))/(2*A),(-B-((B*B-4*A*C)**0.5))/(2*A)])

function pointLineDst
(zx,zy,p1x,p1y,p2x,p2y,param1=0)
{let slope=(p2y-p1y)/(p2x-p1x)
 let b=p1y-slope*p1x;let _= -slope/b
 let d=Math.abs((_)*zx+(1/b)*zy-1)/(_*_+1/b**2)**0.5
 if(param1==0){return d}
 else{let slop2=-1/slope;let b2=zy-slop2*zx;let X,Y/*
  X*slope+b = X*slop2+ b2
  X*slope+b-b2 = X* slop2
  X=(X*slope+b-b2)/ slop2
  1=((X*slope+b-b2)/ slop2)/X
  1=(X*slope+b-b2)/slop2*X
  0=((X*slope+b-b2)/slop2*X)-1
  0=X*slope-slop2*X+b-b2
  0=(slope-slop2)*X+b-b2
  b2-b=(slope-slop2)*X       
*/X=(b2-b)/(slope-slop2)
  Y=X*slope+b
return [d,X,Y]}}
 
let dotPr=(x1,y1,x2,y2)=>(x1*x2+y1*y2)
function rfa(array,indox){let b=[];for(i=0;i<array.length-1;i++){if(i>=indox){b[i]=array[i+1]}else{b[i]=array[i]}}return b}
function removFromArray(arr=[],indxs=[])
{
 let result=[];
 for(let i=0;i<arr.length;i++)
 {
  if(!indxs.includes(i))
  {
   result.push(arr[i]);
  }
 }
 return result;
}
function goTo(path="",data="")
{
document.querySelector("body").innerHTML+='<form action="'+path+'" method="post" style="display:hidden" id="formIJustCreated"></form>';
document.querySelector("#formIJustCreated").innerHTML+='<input type="hidden" name = "data"  value="'+data+'" readonly id ="data">'
document.querySelector("#formIJustCreated").submit();
};
function damage (target,dmg,effect=false){target.life-=dmg;let fl="#cc0f00",strk=fl
if(target.class=="player"||target.class=="m_building"){fl="#111111";strk="#ffffff"}
if(effect){let t=new Other();t.x=target.x;t.y=target.y;t.dx=2*Math.random()-1;t.dy=-6+Math.random()
t.spawn=function(){c2.font='30px sans-serif';c2.fillStyle=fl;c2.strokeStyle=strk;c2.fillText(`${dmg}`,this.x,this.y);c2.strokeText(`${dmg}`,this.x,this.y);
 this.x+=this.dx*(148/FPS);this.y+=this.dy*(148/FPS);this.dy+=0.1*(148/FPS);if(this.y>window.innerHeight){this.life=(-1)}
 };Other.b.push(t)
}}
function boom(X,Y)
{
 for(let v= 0;v<5;v++)
 {
  let t=new Other();
  t.x=X;t.y=Y;t.dx=(Math.random()-0.5)*3;
  t.dy=4+Math.random()*2;
  t.spawn=function()
  {
    this.x+=this.dx*(148/FPS);this.y-=this.dy*(148/FPS);this.dy-=0.07*(148/FPS);
    c2.fillStyle="#000000";
    c2.fillRect(this.x,this.y,10,10);
    if(this.y>Y&&this.dy<0){this.dy*=-0.5;this.life-=10}
  }
  Other.b.push(t)
 }
}
function emptyBullet(X,Y,DIR){
  let t=new Other();t.x=X;t.y=Y;t.dx=(DIR=="R"?1.1:-1.1)*((Math.random()/3)+0.4);t.dy=(0.4+Math.random())*2;
  t.spawn=function(){this.x+=this.dx*(148/FPS);this.y-=this.dy*(148/FPS);this.dy-=0.04*(148/FPS);c2.fillStyle="#ffff00";c2.fillRect(this.x,this.y,8,4);if(this.y>(Y+25)&&this.dy<0){this.dy*=-0.7;this.dx/=2;this.life-=5}}
  Other.b.push(t)
  }  
function smoke(X,Y,DX=0,DY=0){
  let t = new Other();t.x=X;t.y=Y;t.dx=DX;t.dy=DY;
  t.spawn=function(){let size=(101-this.life*4);this.x+=this.dx*(148/FPS);this.y-=this.dy*(148/FPS);c2.drawImage(smok,this.x-(size/2),this.y-(size/2),size,size);this.life-=0.1*(148/FPS);};Other.b.push(t)}

function weponSelected(){
  for(let i=0;i<Weapon.ownedWepons.length;i++){
    if(Weapon.ownedWepons[i]!="man"&&Weapon.ownedWepons[i]!='screwDriver'){
    document.getElementById(Weapon.ownedWepons[i]).innerHTML=Weapon.ownedWepons[i]}
  }
}

function getMoney(coins,x,y){
let uc=coins<7?coins:(Math.round(Math.sqrt(coins))+3);
let UC=uc;
for(;uc>0;uc--){
let t=new Other();

t.x=x;t.y=y;t.dx=(Math.random()-0.5);t.dy=4+(Math.sqrt(coins))*(Math.random())
t.life=coins/UC;
t.jumbsleft=3;
t.bonus=function()
{
  if(this.jumbsleft>0)
 {
  this.dy+=0.05*(148/FPS);
  if(this.y>y&&this.dy>0){this.dy*=-0.5;this.jumbsleft--;} }else{
   this.hfiw=calkdistans(this.x,this.y,-c.offsetLeft,-c.offsetTop);
   this.bonus=function()
   {
    this.dx=(-c.offsetLeft-this.x)*0.01;
    this.dy=(-c.offsetTop-this.y)*0.01;
    if(this.x<0||this.y<0){player.mony+=this.life;this.life=0;}
   }
  }
}
t.spawn=function(){
 this.x+=this.dx*(148/FPS);this.y+=this.dy*(148/FPS);
 c2.beginPath();
  c2.fillStyle="#aaaaaa";
  c2.arc(this.x,this.y,12,0,6);
  c2.closePath();
  c2.fill();
  c2.beginPath();
  c2.fillStyle="#cccc00";
  c2.arc(this.x,this.y,9,0,6);
  c2.closePath();
  c2.fill();
  t.bonus();}
Other.b.push(t);}
}
function wakeupZomby(ex,way,s=new Zomby().bounus)
 {
  stuff(ex,way);
  var t=new Zomby();
  t.x=ex;t.y=way;t.bodx=1;t.body=0.4;
  t._show=function(){c2.drawImage(eval(this.photo),0,0,30,this.bodx,this.x-35,this.y-(this.bodx*70)/32,70,(this.bodx*70)/32);}
  t.move=function(){
    if(this.bodx<32){this.bodx+=this.body*(148/FPS);this.body=0.02+(40-this.bodx)/100}
    else{this.y-=30;this.move=new Zomby().move;this._show=new Zomby()._show;this.bounus=s;}
  };Zomby.b.push(t);}

function stuff(ex,way,dirction="both",col="#4dd80c",amount=6)
{let var1 = 0; let var2 =30/amount;
 for(let i=0;i<amount;i++){
 let t=new Other();t.color=col;t.y=way;t.x=ex+(var1-15);t.life=5
 if(dirction!="left"&&dirction!="right"){t.dx=i>=(amount/2)?0.1:-0.1;}
 else{t.dx=dirction=="left"?-0.1:0.1};t.dy=-0.5-Math.random()/2
 t.bonus=function(){this.dy+=0.02*(148/FPS);if(this.y>way&&this.dy>0){this.dy/=-2;this.life-=3}}
 var1+=var2;Other.b.push(t);}}

 function orbit(thing,center="zox",radius=100,speed=1.5)
 {
  thing.orbiting=false;
  thing.orbitRadius=radius;
  thing.target=center;
  thing.move=function(){
  this.d=Math.sqrt(Math.pow(eval(this.target).x-this.x,2)+Math.pow(eval(this.target).y-this.y,2));
  if((this.d>this.orbitRadius+5)&&(!this.orbiting)){ 
  this.x+=this.dx*(148/FPS);this.y+=this.dy*(148/FPS);
  }
  else{
    this.move=function(){
    if(!this.orbiting){this.angle=cor_2_sita((this.x-eval(center).x),(this.y-eval(center).y))[1]}
    this.orbiting=true;
    this.angle+=(speed*(148/FPS)/this.orbitRadius);if(this.angle>2*Math.PI){this.angle=0}
    this.x=eval(center).x+sita_2_cor(this.orbitRadius,this.angle)[0];
    this.y=eval(center).y+sita_2_cor(this.orbitRadius,this.angle)[1];
    }
  }
  this._show()
 }
}
function lazerPulse(ex,way,r,sita,target=null,power=50,dmg=null,color="#ff0700")
{
 let t = new Other();t.life=power;t.color=color;
 t.spawn=function()
 {
  this.life-=0.6*(148/FPS);
  let targetX=sita_2_cor(r,sita)[0]+ex;
  let targetY=sita_2_cor(r,sita)[1]+way;
  c2.beginPath();
  c2.fillStyle=color;
  c2.strokeStyle=color;
  let change1=[sita_2_cor(this.life/2,sita+(90*(Math.PI/180)))[0],sita_2_cor(this.life/2,sita+(90*(Math.PI/180)))[1]];
  let change2=[-change1[0],-change1[1]];
  let p1=[ex+change1[0],way+change1[1]];let p2=[ex+change2[0],way+change2[1]];
  let p3=[targetX+change1[0],targetY+change1[1]];let p4=[targetX+change2[0],targetY+change2[1]];
  c2.lineTo(p1[0],p1[1]);
  c2.lineTo(p2[0],p2[1]);
  c2.lineTo(p4[0],p4[1]);// ^\o_o/^ 1 -> 2 -> 4 -> 3
  c2.lineTo(p3[0],p3[1]);
  c2.closePath();
  c2.stroke();
  c2.fill();
 }
 Other.b.push(t);
 if(target!=null)
 {
  let slope=Math.tan(sita);
  let b=slope*(-ex)+way;
  for(let n=0;n<target.b.length;n++)
  {
   let D= Math.abs(-slope*(target.b[n].x/b)+(target.b[n].y/b)-1)/Math.sqrt(Math.pow(1/b,2)*(1+slope*slope));
   if(D<(power/2)+target.b[n].hitbox)
   {
    let S1=getSeta(1,0,target.b[n].x-ex,target.b[n].y-way,);
    let s1MinusSita=Math.min(Math.abs(S1-sita),Math.abs((Math.min(S1,sita))-(Math.max(S1,sita)-2*Math.PI)));
    if(s1MinusSita<0.7)
    {
     if(target.b[n].life<=dmg){vapor(target.b[n].x,target.b[n].y,sita_2_cor(1,sita)[0]*4,120);}
     damage(target.b[n],dmg,true);
    }
   }
  }
 }
}
function lose(msg="DEAD"){LOSE=1;
alert(`\n        ` +msg+` \n\nmoney collected : `
+player.mony+"\nzombies killed     : "+zombykilled);
}
function victory(LVL="",S=1/*stars*/,WAIT=2023)
{
 storeClearedLevel(LVL,S);
 setTimeout(()=>{
 if(confirm("VICTORY  \n\n Open the map ?"))
 {goTo("theMap.html");};player.dx=0;player.dy=0;
 let c=["a","s","d","w"]
 for (let i=0;i<4;i++){btns[c[i]]=false;}
 },WAIT);}
function vapor(ex,way,dir=0,tim=90,size=16,dy=-0.5,amount=6,color="#cccccc")
{
 for(let j=0;j<amount;j++)
 {
  let t=new Other();t.x=ex;t.y=way;t.color=color;t.life=size;t.dy=dy-(Math.random());
  t.dx=(dir*(Math.random()))+(4*Math.random()-2);
  t.ddx=-(dir/2)+(Math.random()-(0.5));
  t.lifeTime=tim+((tim/3)*(Math.random()-0.5))
  t.bonus=function()
  {
   this.dx-=(this.dx*0.03)*(148/FPS);
   if(this.lifeTime<0) this.life=0; else this.lifeTime-=(148/FPS);
  }
  Other.b.push(t);
 }
}
function arrayToString(aa=[]){let st="";for(let i of aa){st+=i[0]+","+i[1]+"~"};return(st);}
function stItm(str,value=["levelName",3])//
{
 let found=false;let realArray=[];
 let _1=str.split("~");_1.pop();for(let i of _1){realArray.push(i.split(","))}
 for(let I of realArray){if(I[0]==value[0]){I[1]=value[1];found=true;}}
 if(!found){let result=str;result+=value[0]+","+value[1]+"~";return result}
 else{return arrayToString(realArray)}
}
function stringToArray(aa=""){let _1=aa.split("~");let _2=[];for(let i of _1){_2.push(i.split(","))};if(aa.endsWith("~")){_2.pop()};return _2}
function stringToObject(aa=""){let _=stringToArray(aa);let result={};for(let i of _){result[i[0]]=i[1]};return result;}
function parsItm(str,key){let _1=str.split("~");for(let i of _1){if(i.split(",")[0]==key){return i.split(",")[1]}};return null;}
function storeClearedLevel(name="",stars=1,arrayName="clearedLevels1")
{
 let arr=localStorage.getItem(arrayName);//console.log(`cleared levels was = ${arr}`)
 if(!arr)
 {
  arr=name+","+stars+"~";
 }else
 {
  let found=false;
  if((+parsItm(arr,name))<stars){arr=stItm(arr,[name,stars]);found=true;}
 }
  localStorage.setItem(arrayName,arr);}

 function insert(ar=[],e,m=(x)=>(x)){let l=ar.length;let d=m(e);
  for(let i=0;i<l;i++){if(d<=m(ar[i])){ar.splice(i,0,e);break}}
  if(!l || d>m(ar[l-1])){ar.push(e)}}

 function closest(obj,a=[],n=1){let l=a.length//return the 'n'th closest point to obj 
  if(n-l>=1){return undefined;}
  let list=[];for(let j=0;j<l;j++){insert(list,a[j],(x)=>(dst(x,obj)));
  if(list.length>n){list.pop()}}
  return list[n-1]}