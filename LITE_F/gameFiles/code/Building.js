class Building
{
 static pickedBuildings=["tower"];
 static build(typ="tower",ex,way)
 {
   let t =new (eval("Building."+typ))();
   t.x=ex;t.y=way
   Building.b.push(t);
   if(globalThis[t.name]){t.photo=eval(t.name);}
   t.start();
   return t;
 }
 static b = [];
 static sspawn=function()
 {let deadPeople=[];
  for(let i=0;i<Building.b.length;i++)
  {
   Building.b[i].spawn();
   if(Building.b[i].life<=0)
  {
   Building.b[i].distractor();
   deadPeople.push(i);
  }
  };Building.b=removFromArray(Building.b,deadPeople);
 Building.wall.sspawn();/* :( */}
 static base=class
 {class="m_building";
  name="tower"
  photo;
  levl=1;
  direction=0;
  coolup=0;cooldown=100;
  cost=25;
  timeToBuild=400;
  done=0;
  Blt=0;//vertical offset
  target=null;
  targets=[Zomby];
  life=100;
  range=400;
  damage=20;
  hasTargetsAround=false;
  width=79;height=128;
  start(){}/*do something on start*/distractor(){}//do something on distroy
  static sspawn(){};static b=[]
  _show()
  {
   c2.drawImage(this.photo,
   this.Blt?(Math.round(8*this.direction/Math.PI)%16)*this.width:Math.round(15*this.done/this.timeToBuild)*this.width,
   (this.Blt)*this.height,
   this.width,
   this.height,
   this.x-(this.width/2),
   this.y-(this.height/2),
   this.width,
   this.height);
  }
  spawn()
  {
   if(this.targets[0].b[0]){this.target=[this.targets[0].b[0].x,this.targets[0].b[0].y];}
   if(this.Blt)
   {
    this.hasTargetsAround=false;
    for(let n=0;n<this.targets.length;n++)
    {
     for(let nn=0;nn<this.targets[n].b.length;nn++)
     {
       this.hasTargetsAround=true;
      let t=[this.targets[n].b[nn].x,this.targets[n].b[nn].y];
      let dist=calkdistans(t[0],t[1],this.x,this.y);
      if(calkdistans(this.target[0],this.target[1],this.x,this.y)>dist)
      {
       this.target=t;
      }
     }
    }//after this loop 'this.target' should be the closest target
   }else{this.done+=(148/FPS);if(this.done>this.timeToBuild){this.Blt=1;}}
   
   if(this.target)
   {
    if(calkdistans(this.target[0],this.target[1],this.x,this.y)>this.range){this.target=null;}
    else
    {
     this.direction=cor_2_sita(this.target[0]-this.x,this.target[1]-this.y)[1]; 
    }
   }
   if(this.coolup<this.cooldown){this.coolup+=(148/FPS);}
   else{if(this.hasTargetsAround&&this.target){this.shoot(this.target[0],this.target[1]);this.coolup=0;}}
   this._show();
  }
  shoot(ex,way)
  {
   bullet.add(
   this.x,this.y,
   7*((ex-this.x)/calkdistans(this.x,this.y,ex,way)),
   7*((way-this.y)/calkdistans(this.x,this.y,ex,way)),
   this.damage,this);
   this.coolup=0;
  }}
 static tower =class extends Building.base{}
 static jackHammer =class extends Building.base{name="jackHammer";}
 static redPlantedGun =class extends Building.base{name="redPlantGun";}
 static goldMine =class extends Building.base{name="goldMine";}
 static wall=class extends Building.base{name="wall";next=[];aroCnt=0;width=34
 range=200;height=66;life=70;
 makeArroWith(T){this.next.push(T);this.aroCnt++;T.aroCnt++}
 start()
 {let inRange=[];for(let i of Building.wall.b){if(dst(this,i)<=this.range){
 insert(inRange,i,(x)=>(dst(x,this)))}}
 for(let i of inRange){if(i.aroCnt<2){
 this.makeArroWith(i)};if(this.aroCnt>=2){break}}
 Building.wall.b.push(this)}

 _show(L){c2.beginPath();
c2.rect(this.x-this.width/2,this.y-2*this.height/3,this.width,
this.height);c2.closePath();
c2.stroke();c2.fill()
/*c2.strokeStyle=L[0]
c2.fillStyle=L[1]*/
c2.lineWidth=L[2]}

 spawn(){let temp=[c2.strokeStyle,c2.fillStyle,c2.lineWidth]
 c2.strokeStyle="#111199";c2.lineWidth=6;c2.fillStyle="#2355ff";
  for(let P of this.next){
 c2.beginPath();c2.lineTo(this.x,this.y);c2.lineTo(P.x,P.y);c2.stroke();
  };this._show(temp);
if(this.next.length&&this.next[this.next.length-1].life<=0){this.next.pop()}
for(let P of this.next){let segmentDst=dst(this,P)
 for(let z of Zomby.b){
  let D=pointLineDst(z.x,z.y,this.x,this.y,P.x,P.y,1)
 if(D[0]<12&&dotPr(D[1]-z.x,D[2]-z.y,z.dx,z.dy)>0&&
 (dst(z,{x:(this.x+P.x)/2,y:(this.y+P.y)/2})<=(segmentDst+9/2))){
  let F0=_7ll(this.x,this.y,P.x,P.y,z.dx,z.dy,0)
  z.x-=F0[0]*6
  z.y-=F0[1]*6
 }}}}
}}
globalThis.buildingMenu=new Other();buildingMenu.width=428;
buildingMenu.options=[];
//buildingMenu.optionSelected=null;
let optionCount=Math.max(Building.pickedBuildings.length,4);
console.log(" optionCount ="+optionCount)
for(let bb=0;bb<optionCount;bb++)
{
 let t={numbr:bb};
 t._show=function(){}
 t.color="#fff200";
 if(Building.pickedBuildings[bb])
 {
  t.photo=eval(Building.pickedBuildings[bb]);
  t.typ=eval("new Building."+Building.pickedBuildings[bb]+"()");
  t._show=function()
  {
   c2.drawImage(this.photo,0,this.typ.height,this.typ.width,this.typ.height,this.place-20,buildingMenu.y-25,40,50);
   c2.font="20px Noto Mono";c2.fillStyle="#fff200";c2.fillText(this.typ.cost+"$",this.place,buildingMenu.y+48,);
  }
 }else{}
 t.spawn=function()
 {
  this.place=this.numbr*(buildingMenu.width/optionCount)+((buildingMenu.width/optionCount)/2)+((c.clientWidth-buildingMenu.width)/2);c2.fillStyle=this.color;c2.fillRect(this.place-25,buildingMenu.y-30,50,60);this._show()
 }
 buildingMenu.options.push(t);
}
buildingMenu.spawn=function()
{
 if(this.y<c.clientHeight-50){this.dy=0;}
 this.y+=this.dy*(148/FPS);
 c2.fillStyle="#8e8e8e";
 c2.fillRect((c.clientWidth-this.width)/2,this.y,this.width,60);
 for (let option of this.options)
 {
  if(option.spawn){option.spawn();}
 }
 if(mode!="build")
 {
  document.getElementById("style1").innerHTML="canvas{cursor:default;}"; 
  this.life-=10;
 }
 if(calkdistans(pointX,pointY,player.x,player.y)<player.range&&mode=="build"&&buildingMenu.optionSelected)
 {
  document.getElementById("style1").innerHTML="canvas{cursor:s-resize;}";
 }
 else
 {
  document.getElementById("style1").innerHTML="canvas{cursor:default;}";
 }
}
Building.wall.sspawn=function(){
let deadPeople=[];for(let i=0;i<Building.wall.b.length;i++)
{if(Building.wall.b[i].life<=0){deadPeople.push(i);}
};Building.wall.b=removFromArray(Building.wall.b,deadPeople);}
