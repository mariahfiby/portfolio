
/*
Copyright @ 2004 by MAGENTA Ltd. All Rights Reserved.

Permission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license ("Fonts") and associated documentation files (the "Font Software"), to reproduce and distribute the Font Software, including without limitation the rights to use, copy, merge, publish, distribute, and/or sell copies of the Font Software, and to permit persons to whom the Font Software is furnished to do so, subject to the following conditions:

The above copyright and this permission notice shall be included in all copies of one or more of the Font Software typefaces.

The Font Software may be modified, altered, or added to, and in particular the designs of glyphs or characters in the Fonts may be modified and additional glyphs or characters may be added to the Fonts, only if the fonts are renamed to names not containing the word "MgOpen", or if the modifications are accepted for inclusion in the Font Software itself by the each appointed Administrator.

This License becomes null and void to the extent applicable to Fonts or Font Software that has been modified and is distributed under the "MgOpen" name.

The Font Software may be sold as part of a larger software package but no copy of one or more of the Font Software typefaces may be sold by itself.

THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.

*/
function lighthouse(){
const T=THREE, scene=new T.Scene(),camera=new T.PerspectiveCamera(47,1,.04,500)
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'})
const gl=renderer.domElement
gl.id='gl'
const tower=new T.Group()
scene.add(tower)
function mat(color,metalness=.25,roughness=.62){return new T.MeshStandardMaterial({color,metalness,roughness})}
const iron=mat(0x292130,.64),edge=mat(0x965632,.65),brass=mat(0xd8954c,.65,.32),tile=mat(0x8d1424,.5),stone=mat(0xdcc6ac,.03),dark=mat(0x151c28),cream=mat(0xffe6bf)
const flame=new T.MeshBasicMaterial({color:0xfff8cc}),amber=new T.MeshBasicMaterial({color:0xff8a4b}),gold=new T.MeshBasicMaterial({color:0xffdf74})
function add(g,m,x,y,z,parent=tower){
 const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);parent.add(mesh);return mesh
}
function round(top,bottom,h,y,m,n=64){return add(new T.CylinderGeometry(top,bottom,h,n),m,0,y,0)}
function ring(r,t,y,m){let a=add(new T.TorusGeometry(r,t,8,64),m,0,y,0);a.rotation.x=Math.PI/2;return a}
function post(angle,r,y,h,w,m){
 const a=add(new T.CylinderGeometry(w,w,h,10),m,r*Math.sin(angle),y,r*Math.cos(angle));return a
}
const pi=Math.PI
// Tapered stone shaft, cast iron brackets and two gallery decks.
round(2.88,4.78,19,-11.08,stone);round(4.75,5.04,1.2,-20.12,dark);ring(4.74,.12,-19.54,edge)
for(let j of [0,2,4,6])ring(3.02+j*.28,.044,-3.08-j*2.8,cream)
for(let j=0;j<3;j++)for(let n=0;n<5;n++){
 const a=n*pi*2/5+.25+j*.43,r=3.2+j*.53
 for(const [w,h,d,m] of [[.83,1.95,0,iron],[.56,1.59,.12,j===1?dark:amber],[.06,1.65,.18,iron],[.62,.09,.19,iron]]){
 const o=add(new T.BoxGeometry(w,h,.32),m,(r+d)*Math.sin(a),-5.4-j*5.3,(r+d)*Math.cos(a))
 o.rotation.y=a
 }}
function deck(y,r,h,n){
 round(r-.28,r-1.2,.66,y-.42,iron);round(r,r,.22,y,iron);ring(r,.063,y+.08,edge)
 for(let i=0;i<n;i++){
 const a=2*pi*i/n
 post(a,r-.12,y+h/2,h,.045,iron)
 if(i%3===0)post(a,r-.12,y+h/2,h+.14,.078,edge)
 }
 for(let k=1;k<=3;k++)ring(r-.12,k===3?.072:.034,y+h*k/3,k===3?brass:iron)
}
deck(-3.12,4.05,1.22,36)
round(2.38,2.54,1.85,-2.19,tile)
deck(-1.46,3.18,1.03,32)
round(2.33,2.43,.53,-1.12,iron)
for(const y of [-1.3,-1.1,-.88,1.04,1.2])ring(2.35,.075,y,brass)
for(let i=0;i<12;i++){
 const a=(i+.5)*pi/6
 post(a,2.3,.08,2.18,.09,iron)
 post(a,2.37,.08,2.18,.032,brass)
 for(const y of [-.8,.96])post(a,2.3,y,.21,.145,edge)
}
round(2.48,2.44,.32,1.19,iron)
round(2.85,2.85,.14,1.4,edge)
round(.32,2.85,1.55,2.25,tile,24)
for(let i=0;i<24;i++){
 const a=pi*i/12
 const o=post(a,1.59,2.26,2.99,.046,edge)
 o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(-Math.sin(a),.615,-Math.cos(a)).normalize())
}
round(.11,.32,.54,3.19,brass);add(new T.SphereGeometry(.38,24,16),tile,0,3.6,0);round(.015,.08,1.54,4.48,iron)
// Fresnel drum with individual concentric prisms.
round(.84,.84,1.85,.05,flame)
for(let i=-9;i<=9;i++)ring(.91-.001*i*i,.052,.05+i*.098,i%3===0?amber:gold)
for(let i=0;i<6;i++)post(i*pi/3+.52,1.03,.05,1.87,.024,edge)
for(let y of [-.84,.97])ring(1,.074,y,brass)
scene.add(new T.HemisphereLight(0xa9c8ff,0x332635,1.04))
const sun=new T.DirectionalLight(0xadc6ff,1.23);sun.position.set(-7,4,2);scene.add(sun)
const rim=new T.DirectionalLight(0xff725a,3.25);rim.position.set(3,3,-4);scene.add(rim)
const bulb=new T.PointLight(0xff8839,23,8,1.7);bulb.position.set(0,.05,0);scene.add(bulb)
const V=T.Vector3,world=new T.Group()
scene.add(world)
tower.position.y=35
scene.fog=new T.FogExp2(0x344669,.0037)
let seed=139
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const bytes=new Uint8Array(256*256*4)
for(let i=0;i<bytes.length;i++)bytes[i]=rand()*256
const grain=new T.DataTexture(bytes,256,256)
grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.magFilter=grain.minFilter=T.LinearFilter;grain.needsUpdate=true
const clock={value:0},uniforms={lightDir:{value:new V(.426,.259,-.867)},tm:clock,noiseMap:{value:grain}}
const common=`
uniform sampler2D noiseMap;
uniform float tm;
varying vec3 P;
float noise(vec2 x){return texture2D(noiseMap,(x+.5)/256.).r;}
float cloud(vec2 p){
 float f=0.,a=.55;
 for(int i=0;i<5;i++){f+=a*noise(p);p=mat2(1.71,1.21,-1.21,1.71)*p;a*=.51;}return f;
}
uniform vec3 lightDir;
vec3 colour(vec3 d){
 float h=max(d.y,0.);
 float r=length(d-lightDir);
 vec3 c=mix(vec3(.167,.149,.274),vec3(.098,.067,.192),smoothstep(.0,.24,h));
 c=mix(c,vec3(.014,.019,.057),smoothstep(.14,.53,h));
 c+=vec3(.032,.012,.058)*exp(-abs(h-.23)*5.);
 c+=vec3(.39,.068,.056)*exp(-r*8.)+vec3(.081,.044,.064)*exp(-h*11.);
 return c;
}
`
// Lunar albedo from NASA's Scientific Visualization Studio, CGI Moon Kit, NASA/GSFC/Arizona State University. https://svs.gsfc.nasa.gov/4720/
uniforms.lunarMap={value:new T.TextureLoader().load("./assets/34a04d5a6cc9.jpg")}
const sky=add(new T.SphereGeometry(610,48,24),new T.ShaderMaterial({uniforms,side:T.BackSide,depthWrite:false,
vertexShader:`varying vec3 P;void main(){P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:common+`
uniform vec4 cloudBursts[2];
uniform vec3 burstColors[2];
uniform float pixelWidth,pixelHeight;
uniform sampler2D lunarMap;
void main(){
 vec3 d=normalize(P);
 float r=length(d-lightDir);
 vec3 c=colour(d);
 vec2 st=d.xz/max(.05,d.y+.064);
 float time=tm*.019;
 vec2 uv=st*vec2(2.55,3.38)+vec2(time*1.43,16.+time*.32);
 vec2 wisps=vec2(noise(uv*.83-time*.69),noise(uv*.52+time*.68));
 float sheet=cloud(uv+wisps*.61);
 float upper=cloud(st*vec2(1.03,1.71)+vec2(3.+time*.46,5.-time*.17));
 float n=sheet*.76+upper*.27;
 c+=vec3(.076,.095,.144)*smoothstep(.46,.78,upper)*smoothstep(.02,.32,d.y);
 c+=vec3(.124,.047,.052)*exp(-r*5.)*smoothstep(.41,.62,sheet);
 float b=smoothstep(.43,.72,n)*smoothstep(.0,.11,d.y);
 vec3 rim=mix(vec3(.201,.114,.211),vec3(.071,.057,.14),smoothstep(.05,.77,r));
 c=mix(c,mix(rim,vec3(.017,.012,.048),smoothstep(.46,.79,n)),b*.76);
 float lining=smoothstep(.36,.51,n)*(1.-smoothstep(.51,.64,n));
 c+=lining*(vec3(.028,.011,.049)+vec3(.164,.052,.034)*exp(-r*6.2))*smoothstep(.005,.09,d.y);
 c+=vec3(.205,.047,.042)*exp(-r*8.);
 float disc=1.-smoothstep(.079,.0805,r);
 c+=vec3(.214,.081,.041)*exp(-abs(r-.08)*40.)+vec3(.092,.039,.016)*exp(-r*5.);
 if(disc>0.){
  vec3 east=normalize(cross(lightDir,vec3(0.,1.,0.)));
  vec3 north=cross(east,lightDir);
  vec2 xy=vec2(dot(d,east),dot(d,north))/.0803;
  xy=mat2(.966,-.259,.259,.966)*xy;
  float z=sqrt(max(0.,1.-dot(xy,xy)));
  vec2 uv=.5+vec2(atan(xy.x,max(z,.001))/6.283185,asin(clamp(xy.y,-1.,1.))/3.141593);
  float rock=texture2D(lunarMap,uv).r;
  float lit=smoothstep(-.15,.65,dot(vec3(xy,z),normalize(vec3(-.26,.19,1.))));
  vec3 moon=mix(vec3(.76,.221,.19),vec3(1.15,.878,.642),rock*1.18)*(.72+.28*lit);
  c=mix(c,moon,disc*(1.-b*.57));
 }
 for(int i=0;i<2;i++){
  vec4 fire=cloudBursts[i];
  if(fire.z>0.001){
   vec2 delta=(gl_FragCoord.xy-vec2(fire.x*pixelWidth,(1.-fire.y)*pixelHeight))/pixelHeight;
   float q=dot(delta,delta)/max(.01,fire.w*fire.w);
   float aura=exp(-q*.53)*(.12+.28*b+.26*lining)+.35*exp(-q*4.)+.73*exp(-q*72.);
   c+=aura*fire.z*burstColors[i]*(1.-disc*.82);
  }
 }
 vec2 cell=d.xy*360.;
 float stars=step(.977,noise(floor(cell)))*(1.-smoothstep(.0,.37,length(fract(cell)-.5)));
 c+=stars*(.47+.10*sin(tm*1.06+cell.x*1.3))*smoothstep(.12,.37,d.y)*(1.-b)*(1.-disc);
 c+=(noise(gl_FragCoord.xy)-.5)*.016;
 gl_FragColor=vec4(c,1.);
}`}),0,0,0,scene)
sky.renderOrder=-10
const water=new T.PlaneGeometry(1,1,186,186)
const v=water.attributes.position
for(let i=0;i<v.count;i++){
 const warp=a=>a*(35+Math.abs(a)*365)
 v.setXYZ(i,warp(v.getX(i)*2),0,-warp(v.getY(i)*2))
}
Object.assign(uniforms,{pixelHeight:{value:1},cloudBursts:{value:[new T.Vector4(),new T.Vector4()]},burstColors:{value:[new V(),new V()]},pixelWidth:{value:1},festive:{value:0},flareX:{value:0},flareTint:{value:new V()}})
const ocean=add(water,new T.ShaderMaterial({uniforms,side:T.DoubleSide,
vertexShader:common+`
void main(){
 vec3 p=position+vec3(cameraPosition.x,0.,cameraPosition.z);
 float t=tm;
 p.y=.21*sin(dot(p.xz,vec2(.31,.56))+t*1.2)+.11*sin(p.z*1.42-p.x*.38+t*1.62)+.065*sin(p.x*1.74+p.z*2.18-t*2.3);
 P=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,
fragmentShader:common+`
uniform float festive,flareX,pixelWidth;uniform vec3 flareTint;
void main(){
 vec3 eye=normalize(cameraPosition-P);
 float dist=length(cameraPosition-P);
 vec2 u=P.xz*vec2(.68,1.42);
 vec2 ripple=vec2(0.);
 float a=.11;
 for(int i=0;i<4;i++){
 ripple+=(texture2D(noiseMap,(u+vec2(.34,.72)*tm)/256.).rg-.5)*a;
 a*=.73;u=mat2(1.66,-1.28,1.28,1.66)*u+tm*.36;
 }
 ripple*=1.-.81*smoothstep(55.,250.,dist);
 vec2 q=P.xz;
 vec2 grad=.21*vec2(.31,.56)*cos(dot(q,vec2(.31,.56))+tm*1.2)+.11*vec2(-.38,1.42)*cos(q.y*1.42-q.x*.38+tm*1.62)+.065*vec2(1.74,2.18)*cos(q.x*1.74+q.y*2.18-tm*2.3);
 vec3 m=normalize(vec3(-grad.x,1.,-grad.y));
 vec3 normal=normalize(vec3(ripple.x,1.,ripple.y)+.21*m);
 vec3 rd=reflect(-eye,normal);
 float f=pow(1.-max(0.,dot(eye,normal)),4.);
 vec3 base=vec3(.021,.034,.08)+.038*P.y;
 vec3 c=mix(base,colour(rd)*vec3(.73,.81,.92),.12+.69*f);
 float l=length(rd-lightDir);
 float sh=1.-smoothstep(11.,26.,abs(P.x-.12*P.z-4.));
 sh*=smoothstep(-14.,22.,P.z)*(1.-smoothstep(19.,105.,P.z));
 c+=vec3(.94,.398,.26)*(1.8*exp(-l*l*240.)+.31*exp(-l*6.));
 c=mix(c,vec3(.038,.068,.095)+ripple.x*.27,sh*.86);
 float lamp=length(rd-normalize(vec3(0.,35.,0.)-P));
 c+=vec3(1.,.58,.23)*exp(-lamp*lamp*105.);
 if(festive>0.001){

  float dx=gl_FragCoord.x/pixelWidth-flareX+ripple.x*.43;
  c+=flareTint*festive*exp(-dx*dx*290.)*(.085+.53*smoothstep(.018,.094,ripple.y));
 }
 float cabinFlash=length(rd-normalize(vec3(-79.,2.4,75.)-P));
 c+=vec3(.92,.42,.164)*exp(-cabinFlash*cabinFlash*145.)*(1.-smoothstep(4.,23.,distance(P.xz,vec2(-79.,75.))));
 c+=vec3(.095,.16,.175)*smoothstep(.076,.165,ripple.y)*smoothstep(.09,.28,P.y);
 float silver=1.-smoothstep(.012,.083,abs(l-.07));
 c+=silver*vec3(.48,.345,.19)*smoothstep(.21,.67,f);
 float coast=length((P.xz-vec2(4.,0.))/vec2(31.,23.));
 float edge=coast+.092*noise(P.xz*.45)+.04*sin(tm+P.x);
 float foam=(1.-smoothstep(.0,.15,abs(edge-1.09)))*smoothstep(.43,.73,noise(P.xz*2.+tm*.32)+.16*sin(edge*97.-tm*1.7));
 c+=foam*vec3(.32,.39,.41);
 c=mix(c,vec3(.123,.108,.228),smoothstep(130.,420.,dist)*.72);
 gl_FragColor=vec4(c,1.);
}`}),0,0,0,scene)
ocean.frustumCulled=false
// Basalt shelves, coastal ridges, and scattered offshore stacks.
// Rock Face 03, Poly Haven, CC0. World-space coordinates keep stone scale consistent across the bluff.
const loadMap=url=>{const m=new T.TextureLoader().load(url);m.wrapS=m.wrapT=T.RepeatWrapping;return m}
const stoneMap=loadMap('./assets/ea48e0e47ad4.jpg'),cracks=loadMap('./assets/c6423169583f.jpg')
const crag=new T.IcosahedronGeometry(1,2)
const verts=crag.attributes.position
for(let i=0;i<verts.count;i++){
 const x=verts.getX(i),y=verts.getY(i),z=verts.getZ(i)
 const r=1+.068*Math.sin(7*x+4*y)*Math.sin(6*z-y*2)+.055*Math.cos(12*y+z*3)
 verts.setXYZ(i,x*r,y*r,z*r)
}
const rockMat=new T.ShaderMaterial({
 uniforms:{stoneMap:{value:stoneMap},cracks:{value:cracks}},
 vertexShader:`varying vec3 point;varying vec3 norm;
 void main(){
  vec4 p=instanceMatrix*vec4(position,1.);
  point=p.xyz;
  mat3 M=mat3(instanceMatrix);
  norm=normalize(M*(position/vec3(dot(M[0],M[0]),dot(M[1],M[1]),dot(M[2],M[2]))));
  gl_Position=projectionMatrix*viewMatrix*p;
 }`,
 fragmentShader:`uniform sampler2D stoneMap;uniform sampler2D cracks;
 varying vec3 point;varying vec3 norm;
 void main(){
 vec3 n=normalize(norm);
 vec3 w=pow(abs(n),vec3(3.));w/=w.x+w.y+w.z;
 vec3 p=point*.16;
 vec3 grain=texture2D(stoneMap,p.zy).rgb*w.x+texture2D(stoneMap,p.xz).rgb*w.y+texture2D(stoneMap,p.xy).rgb*w.z;
 vec2 a=texture2D(cracks,p.zy).rg-.5,b=texture2D(cracks,p.xz).rg-.5,c=texture2D(cracks,p.xy).rg-.5;
 vec3 N=normalize(n+2.2*(vec3(0.,a.y,a.x)*w.x+vec3(b.x,0.,b.y)*w.y+vec3(c,0.)*w.z));
 float key=max(0.,dot(N,normalize(vec3(-.6,.72,.3))));
 float rim=max(0.,dot(N,normalize(vec3(.68,.26,-.55))));
 float ao=.5+.5*smoothstep(-.3,.55,n.y);
 vec3 col=grain*(vec3(.12,.18,.28)+key*vec3(.19,.23,.35)+rim*vec3(.45,.046,.067))*ao;
 col+=vec3(.024,.054,.014)*smoothstep(.57,.94,n.y)*smoothstep(1.,5.,point.y);
 col*=.74+.26*smoothstep(.05,1.5,point.y);
 col=mix(col,vec3(.144,.197,.29),smoothstep(44.,208.,distance(cameraPosition,point))*.42);
 gl_FragColor=vec4(col,1.);
 }`
})
const rocks=new T.InstancedMesh(crag,rockMat,1400)

world.add(rocks)
let count=0
const dummy=new T.Object3D()
function rock(x,y,z,w,h,d,col,tilt=.28){
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d)
 dummy.rotation.set((rand()-.5)*tilt,rand()*6,(rand()-.5)*tilt)
 dummy.updateMatrix();rocks.setMatrixAt(count,dummy.matrix);rocks.setColorAt(count++,new T.Color(col).multiplyScalar(.52+rand()*.72))
}
function height(x,z){
 const r=Math.hypot((x-4)/29,z/21)
 return 15.1-18*Math.pow(r,2.45)+.6*Math.sin(x*.63+z*.17)+.29*Math.cos(z*1.5)
}
for(let i=0;i<470;i++){
 const a=i*2.4,r=Math.sqrt(rand()),x=4+29*r*Math.cos(a),z=21*r*Math.sin(a)
 const h=height(x,z),s=1.3+rand()*3.4
 rock(x,h-9,z,s,10,s*.93,0x171f2a,.59)
 if(h>1)rock(x,h-.86,z,s*1.08,1.79,s,0x122427,.75)
}
for(let i=0;i<103;i++){
 const a=rand()*pi*2,r=1+rand()*.42
 rock(4+28*r*Math.cos(a),-.7,21*r*Math.sin(a),1+rand()*3,1+rand()*3,1+rand()*3,0x101823)
}
for(let [x,z,s] of [[-39,82,6],[-12,68,2],[-49,46,8],[29,65,4],[-6,99,1.45],[-19,-46,3],[36,-58,6]]){
 for(let i=0;i<24;i++)rock(x+(rand()-.5)*s*2,-.55,z+(rand()-.5)*s,s*rand(),s*(.22+rand()*.74),s*.53,0x141f29,.8)
}
rocks.count=count
for(let k=0;k<3;k++){
 const geo=new T.BufferGeometry(),vertices=[]
 function ridge(i){
 const a=i*pi/192,r=299+k*59+15*Math.sin(a*7)
 const h=1.3+2*k+Math.pow(.52+.48*Math.sin(a*9+k*5),2)*8+3*Math.cos(a*19)+2*Math.sin(a*42)+rand()*3
 return [r*Math.sin(a),h,r*Math.cos(a)]
 }
 let last=ridge(0)
 for(let i=1;i<=384;i++){
 const b=ridge(i)
 vertices.push(...last,...b,b[0],-6,b[2],...last,b[0],-6,b[2],last[0],-6,last[2]);last=b
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 add(geo,new T.MeshBasicMaterial({color:[0x060c17,0x0b1425,0x192949][k],side:T.DoubleSide}),0,0,0,world)
}
// Wind is applied per vertex, with a fixed root and increasing bend toward each crown.
/* Real branch silhouettes are baked once, then crossed at different angles and flexed in the vertex shader. */
const grove=new T.Group();scene.add(grove)
function firTexture(variant){
 const c=document.createElement('canvas');c.width=512;c.height=1024
 const b=c.getContext('2d')
 let rng=132+variant*787
 const r=()=>((rng=Math.imul(1664525,rng)+1013904223>>>0)/4294967296)
 function line(x,y,X,Y,w,col){
  b.strokeStyle=col;b.lineWidth=w;b.beginPath();b.moveTo(x,y);b.lineTo(X,Y);b.stroke()
 }
 line(256,1018,256,32,7,'#262128')
 line(256,1018,255,610,15,'#211f23')
 for(let j=0;j<182;j++){
  const f=r(),y=23+f*830,sign=r()<.5?-1:1
  const len=(8+204*Math.pow(f,.72))*(.29+.79*r())*sign
  const dy=(f-.26)*72+36*(r()-.5)
  const base=21+Math.floor(r()*34)
  line(256,y,256+len,y+dy,2.5,'#28272b')
  for(let k=0;k<34;k++){
   const t=k/34,x=256+t*len,v=y+t*dy+Math.sin(t*3.14)*13
   const L=(1-t*.65)*(.36+r())*(12+f*38)
   const X=x+sign*L*(.25+r()),Y=v+(r()-.57)*L*1.95
   const m=Math.floor(base*(.64+t*.48))
   const col='rgb('+Math.floor(m*.67)+','+(m+13)+','+(m+9)+')'
   line(x,v,X,Y,2,col)
   for(let n=0;n<11;n++){
    const l=n/11
    const a=x+(X-x)*l,z=v+(Y-v)*l
    line(a,z,a+sign*(2+r()*10),z-4-r()*10,1+r()*1.38,col)
   }
  }
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 return map
}
const firMaterials=Array.from({length:3},(_,i)=>{
 const m=new T.MeshBasicMaterial({map:firTexture(i),side:T.DoubleSide,alphaTest:.36})
 m.onBeforeCompile=s=>{
  s.uniforms.clock=clock
  s.vertexShader='uniform float clock;\n'+s.vertexShader.replace('#include <begin_vertex>',`
  vec3 transformed = position;
  float tip=pow(uv.y,2.3);
  float phase=clock*1.42+instanceMatrix[3].x*.39+instanceMatrix[3].z*.26;
  transformed.x+=tip*(.036*sin(phase)+.016*sin(phase*2.47+position.y*3.5));
  transformed.z+=tip*.023*cos(phase*.93);
  `)
 }
 return m
})
const firPlane=new T.PlaneGeometry(1,1,1,9)
const batches=firMaterials.map(m=>{
 const layer=new T.InstancedMesh(firPlane,m,200)
 layer.count=0;grove.add(layer);return layer
})
function pine(x,y,z,h){
 const base=rand()*pi
 const width=h*(.39+.19*rand())
 for(let j=0;j<3;j++){
  const tree=dummy;tree.position.set(x,y+h*.46,z);tree.rotation.set(0,0,0)
  tree.rotation.y=base+j*pi/3;tree.scale.set(width,h,width);tree.updateMatrix();batches[j].setMatrixAt(batches[j].count++,tree.matrix)
 }
}
for(let i=0;i<174;i++){
 const x=rand()*50-21,z=rand()*36-18,h=height(x,z)
 if(h>.15&&Math.hypot(x,z)>6&&!(x>4&&x<13&&z>0))pine(x,h-.67,z,(3+rand()*9+(x>14?3:0))*(x>10&&x<27&&z>-11&&z<11?.32:1))
}
for(let i=0;i<10;i++)pine(-40+rand()*5,2.8,82+rand()*3,3+rand()*5)

// Weathered plaster and painted iron.
const plaster=new T.DataTexture(bytes.slice(),256,256)
for(let i=0;i<bytes.length;i+=4){
 const v=169+bytes[i]*.29+11*Math.sin(i*.00017)
 plaster.image.data.set([v,v,v,255],i)
}
plaster.wrapS=plaster.wrapT=T.RepeatWrapping;plaster.repeat.set(4,3);plaster.needsUpdate=true
stone.map=plaster;stone.bumpMap=plaster;stone.bumpScale=.08
const haloCanvas=document.createElement('canvas');haloCanvas.width=haloCanvas.height=128
const pen=haloCanvas.getContext('2d'),grad=pen.createRadialGradient(64,64,0,64,64,64)
for(let [t,c] of [[0,'#fffde5'],[.09,'#ffce7ccd'],[.27,'#ff9a4844'],[1,'#ff882000']])grad.addColorStop(t,c)
pen.fillStyle=grad;pen.fillRect(0,0,128,128)
const haloMap=new T.CanvasTexture(haloCanvas)
function glow(x,y,z,s){
 const a=new T.Sprite(new T.SpriteMaterial({map:haloMap,blending:T.AdditiveBlending,depthWrite:false,transparent:true}))
 a.position.set(x,y,z);a.scale.set(s,s,1);scene.add(a);return a
}
const beacon=glow(0,35,0,16)
beacon.material.depthTest=false;beacon.renderOrder=6
for(let j=0;j<18;j++){
 const a=j*.27,r=7+j*.6,x=r*Math.sin(a),z=r*Math.cos(a),y=height(x,z)+1.6
 if(y>1){glow(x,y,z,3);add(new T.SphereGeometry(.13,6,4),amber,x,y,z,world)}
}
const beam=add(new T.CylinderGeometry(5,.23,69,32,1,true),new T.ShaderMaterial({
 transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
 vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 st;void main(){gl_FragColor=vec4(1.,.74,.43,.059*pow(1.-st.y,2.));}'
}),0,35,0,scene)
const up=new V(0,1,0),axis=new V(),focus=new V()
camera.far=850
// Sea gallery. The camera tracks along the line of pylons then arcs away from shore.
const quayside=new T.Group()
scene.add(quayside)
const origin=new V(-49,0,-72),ahead=new V(49,0,72).normalize(),along=new V(-ahead.z,0,ahead.x)
const seaward=(s,d,y)=>origin.clone().addScaledVector(along,s).addScaledVector(ahead,d).setY(y)
const rot=Math.atan2(-ahead.x,-ahead.z)
const patina=mat(0x332934,.65), trim=mat(0xcf8055,.7)
const glowing=new T.MeshBasicMaterial({color:0xffed79})
function bar(parent,x,y,z,w,h,d,m){
 return add(new T.BoxGeometry(w,h,d),m,x,y,z,parent)
}
const exhibition=(()=>{
 const exhibits=[],updates=[],petRoot=new T.Group(),flight=new T.Group()
 scene.add(flight);flight.add(petRoot)
 const P=Math.PI,TAU=2*P, sin=Math.sin, cos=Math.cos
 const node=(parent,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
 const colorMap=new Map()
 function finish(tint,bright=false){
  const key=tint+':'+bright
  if(!colorMap.has(key))colorMap.set(key,bright?new T.MeshBasicMaterial({color:tint}):new T.MeshStandardMaterial({color:tint,metalness:.09,roughness:.57,emissive:tint,emissiveIntensity:.27}))
  return colorMap.get(key)
 }
 const cube=new T.BoxGeometry(),drum=new T.CylinderGeometry(1,1,1,48),ball=new T.SphereGeometry(1,12,9)
 function shape(g,geometry,m,x,y,z,w=1,h=1,d=1){
  const o=add(geometry,typeof m==='number'?finish(m):m,x,y,z,g);o.scale.set(w,h,d);return o
 }
 const box=(g,m,...a)=>shape(g,cube,m,...a),cyl=(g,m,x,y,z,r,h)=>shape(g,drum,m,x,y,z,r,h,r)
 const orb=(g,m,x,y,z,r)=>shape(g,ball,m,x,y,z,r,r,r)
 const lamp=finish(0xffd88d,true),chalk=finish(0xfff6d8,true),bronze=finish(0xbf7540),ebony=finish(0x18162c),ice=finish(0x69efff,true)
 let state=98324
 const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 function halo(g,x,y,z,r,c,a=.65){
  const o=glow(x,y,z,r);g.add(o);o.material.color.set(c);o.material.opacity=a;return o
 }
 function circle(g,r,y,m,tube=.025){
  const ring=shape(g,new T.TorusGeometry(r,tube,6,112),m,0,y,0)
  ring.rotation.x=P/2;return ring
 }
 function batch(g){
  // Combine repeating stationary details into one draw per geometry and finish.
  const clusters=new Map()
  for(const obj of g.children.slice())if(obj.isMesh&&!obj.material.transparent){
   const key=obj.geometry.uuid+obj.material.uuid
   if(!clusters.has(key))clusters.set(key,[])
   clusters.get(key).push(obj)
  }
  for(const group of clusters.values()){
   if(group.length<3)continue
   const first=group[0],inst=new T.InstancedMesh(first.geometry,first.material,group.length)
   group.forEach((o,i)=>{o.updateMatrix();inst.setMatrixAt(i,o.matrix);g.remove(o)})
   g.add(inst)
  }
 }
 function dust(g,n,c,size,extent){
  const a=[]
  for(let j=0;j<n;j++){
   const radius=extent*(.48+.55*random()),theta=random()*TAU
   a.push(radius*cos(theta),(.07+.94*random())*extent*1.8,radius*sin(theta))
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(a,3))
  const pts=new T.Points(geom,new T.PointsMaterial({color:c,map:haloMap,transparent:true,depthWrite:false,blending:T.AdditiveBlending,size,opacity:.93}))
  g.add(pts);return pts
 }
 function tide(g,col){
  const refl=add(new T.PlaneGeometry(22,18,40,44),new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   uniforms:{tm:clock,tint:{value:new T.Color(col)}},
   vertexShader:`varying vec2 u;uniform float tm;void main(){
    u=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    p.y+=.21*sin(dot(p.xz,vec2(.31,.56))+tm*1.2)+.11*sin(p.z*1.42-p.x*.38+tm*1.62)+.065*sin(p.x*1.74+p.z*2.18-tm*2.3);
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
   fragmentShader:`varying vec2 u;uniform float tm;uniform vec3 tint;
   void main(){
    float k=u.y;
    float w=sin(k*135.+tm*2.6+sin(k*301.+u.x*19.-tm*1.7)*1.46+sin(55.*u.x+tm));
    float z=sin(k*112.+u.x*7.+tm*.9);
    float x=abs(u.x-.5+.034*w+.054*z);
    float m=(exp(-x*x*29.)+.57*exp(-abs(x-.28)*26.))*smoothstep(0.,.18,1.-k);
    gl_FragColor=vec4(mix(tint,vec3(1.,.48,.16),.4+.3*w),m*k*k*.38*smoothstep(-.22,.98,w+.35*z));}`
  }),0,.18,8.7,g);refl.rotation.x=-P/2
 }
 const colors=[0xff529e,0x69f2ff,0xfda757,0x65f3bc]
 for(let i=0;i<4;i++){
  const g=node(quayside),stand=node(g)
  exhibits.push(g)
  tide(g,colors[i])
  const r=[6.5,9.1,7.1,8.2][i]
  if(i!==3){
   cyl(stand,ebony,0,.42,0,r,.96)
   cyl(stand,bronze,0,.94,0,r+.045,.09)
   cyl(stand,ebony,0,1.01,0,r-.13,.12)
   circle(stand,r+.03,.63,lamp,.028);circle(stand,r-.39,1.08,lamp,.022)
   for(let n=0;n<120;n++){
    const a=n*TAU/120
    box(stand,n%5?bronze:lamp,(r-.7)*sin(a),1.09,(r-.7)*cos(a),.04,.025,n%5?.15:.38).rotation.y=a
   }
   batch(stand)
  }
  const motes=dust(g,88,0xffdc98,.38,10)
  updates[i]=t=>{motes.rotation.y=t*.078;motes.position.y=.3*sin(t*.87)}
 }
 const act=(i,fn)=>{const prev=updates[i];updates[i]=t=>{prev(t);fn(t)}}
 // Drama Queen, surrounded by the graduations of a celestial globe.
 const cabaret=exhibits[0],diva=node(cabaret,0,1.16,0),dial=node(cabaret,0,9.15,-1)
 const auric=finish(0xf8b963,true),ruby=finish(0xd13768,true)
 for(let a=0;a<3;a++){
  const band=node(dial)
  band.rotation.set(1.49,a*.17,a===0?0:a===1?.48:-.48)
  circle(band,8.88+a*.32,0,a===0?lamp:bronze,a===0?.035:.022)
  if(!a){
   for(let j=0;j<96;j++){
    const b=j*TAU/96
    box(band,j%4?bronze:lamp,8.65*sin(b),0,8.65*cos(b),.043,.04,j%4?.14:.32).rotation.y=b
    if(j%8===0)orb(band,chalk,8.88*sin(b),0,8.88*cos(b),.085)
   }
   batch(band)
  }
 }
 const crystals=node(cabaret,0,1.12,0),studMesh=new T.OctahedronGeometry(.23)
 for(let i=0;i<42;i++){
  const a=i*TAU/42
  const stud=shape(crystals,studMesh,i%3?bronze:ruby,6.11*cos(a),.12,6.11*sin(a),.61,.93,.61)
  stud.rotation.y=a
 }
 batch(crystals)
 const jewels=node(dial)
 for(let j=0;j<4;j++){
  const a=j*P/2,x=sin(a)*9.26,y=cos(a)*9.26
  shape(jewels,new T.OctahedronGeometry(.48),j%2?auric:chalk,x,y,0,.58,1.45,.58).rotation.z=-a
  halo(jewels,x,y,.15,2.3,0xffbd73)
 }
 const roseGlow=halo(cabaret,0,9,-3.4,29,0xff399a,.46)
 const placeholder=node(cabaret,0,9,0)
 shape(placeholder,ball,auric,0,-.75,0,1.94,1.42,.69)
 for(let i=0;i<4;i++){const a=(i-1.5)*.71;shape(placeholder,ball,lamp,2.6*sin(a),2.6*cos(a),0,.65,.91,.73).rotation.z=-a*.56}
 let divaRig,wingRig
 function mount(id,parent,pose){
  return window.loadCoastPet(id).then(gltf=>{
   gltf.scene.traverse(o=>{
    if(!o.isMesh)return
    o.frustumCulled=false
    for(const m of [].concat(o.material)){
     if(!m.userData.showLit){
      m.emissiveMap=m.map;m.emissive.set(0xfff4ff);m.emissiveIntensity=id==='aurora'?.67:.47
      m.roughness=.56;m.metalness=.05;m.userData.showLit=true
     }
    }
   })
   parent.add(gltf.scene)
   const mixer=new T.AnimationMixer(gltf.scene)
   const motions=Object.fromEntries(gltf.animations.map(c=>[c.name,mixer.clipAction(c)]))
   const actor={mixer,motions,now:motions[pose].play(),change(name){
    const next=motions[name]
    if(next&&next!==this.now){this.now.fadeOut(.29);next.reset().fadeIn(.29).play();this.now=next}
   }}
   mixer.update(.04);return actor
  })
 }
 const flyer=mount('aurora',petRoot,'Follow').then(a=>{wingRig=a}).catch(e=>console.warn('Aurora unavailable',e.message))
 let waiting=false
 function getDiva(){
  if(waiting)return
  waiting=true
  mount('flamingo',diva,'Diva').then(a=>{divaRig=a;placeholder.visible=false;document.body.classList.add('has-dancer')}).catch(e=>console.warn('Dancer unavailable',e.message))
 }
 flyer.then(()=>setTimeout(getDiva,1250))
 diva.scale.setScalar(8.62)
 act(0,t=>{
  diva.rotation.y=-.15+.42*sin(t*.55);crystals.rotation.y=-.099*t
  dial.rotation.y=.24*sin(t*.48);jewels.rotation.z=.09*t
  roseGlow.material.opacity=.47+.08*sin(t*1.32)
  placeholder.rotation.y=t*.38
 })
 // The opening bird lives in the same camera space as the lettering, then banks over the water.
 const fireflies=new T.BufferGeometry(),tail=new Float32Array(132*3)
 const sparks=new T.Points(fireflies,new T.PointsMaterial({size:.09,color:0x9ceffe,map:haloMap,transparent:true,opacity:.64,depthWrite:false,blending:T.AdditiveBlending}))
 const attr=new T.BufferAttribute(tail,3);fireflies.setAttribute('position',attr)
 sparks.frustumCulled=false;flight.add(sparks)
 const glint=halo(flight,0,0,-1.1,6,0x47bfff,.34)
 let lastT
 // A second flight starts at the lantern and crosses the camera during the pullback.
 const sunset=node(scene),phoenix=node(sunset),heading=node(scene)
 let sunbird,started=false
 const solarLight=halo(sunset,0,.04,-1.2,6.35,0xff8935,.57)
 const ribbons=[]
 for(let j=0;j<3;j++){
  const geo=new T.BufferGeometry(),position=new T.BufferAttribute(new Float32Array(45*3),3),tint=[]
  for(let k=0;k<45;k++){const c=new T.Color([0xffb34e,0xff8047,0xffecb0][j]).multiplyScalar((1-k/45)**1.8);tint.push(...c.toArray())}
  geo.setAttribute('position',position)
  geo.setAttribute('color',new T.Float32BufferAttribute(tint,3))
  const line=new T.Line(geo,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.86,blending:T.AdditiveBlending,depthWrite:false}))
  line.frustumCulled=false;sunset.add(line);ribbons.push(position)
 }
 const handLetters=[],pearl=new T.ShaderMaterial({vertexShader:'varying float h;void main(){h=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float h;void main(){gl_FragColor=vec4(mix(vec3(.62,.65,.79),vec3(1.,.98,.84),smoothstep(-.5,.47,h)),1.);}'})
 let span=0
 for(const c of 'SELECTED WORK'){
  if(c===' '){span+=.5;continue}
  const geo=new T.ExtrudeGeometry(window.coastFont.generateShapes(c,1),{depth:.18,bevelThickness:.015,bevelSize:.009,bevelSegments:2,curveSegments:9})
  geo.computeBoundingBox();const w=geo.boundingBox.max.x-geo.boundingBox.min.x
  geo.translate(-geo.boundingBox.min.x-w/2,-.5,-.09)
  const piece=add(geo,[pearl,bronze],span+w/2,0,0,heading)
  handLetters.push([piece,span+w/2]);span+=w+.16
 }
 const forward=new V(),ray=new V()
 function atScreen(group,x,y,d){
  ray.set(x*2-1,1-2*y,0).unproject(camera).sub(camera.position)
  ray.multiplyScalar(d/ray.dot(camera.getWorldDirection(forward)))
  group.position.copy(camera.position).add(ray);group.quaternion.copy(camera.quaternion)
 }
 function transition(t,p,dt,mobile){
  if(!started&&p>.10&&p<.91){
   started=true
   mount('solar',phoenix,'Follow').then(a=>sunbird=a).catch(e=>console.warn('Solar Phoenix unavailable',e.message))
  }
  const w=2*Math.tan(camera.fov*P/360)*camera.aspect
  const a=ease(.59,.713,p),b=ease(.711,.922,p)
  sunset.visible=!!sunbird&&p>.59&&p<.928
  if(sunset.visible){
   sunbird.mixer.update(dt)
   const x=.5+.24*a-.96*b,y=.49-.18*a+.106*b+.042*sin(t*1.7+p*14)
   const d=2.45+4.3*a+7*b
   atScreen(sunset,x,y,d)
   const size=(mobile?.45:.235)*d*w*.195*a*(1+.27*sin(b*P))*(1-ease(.887,.928,p))
   sunset.scale.setScalar(Math.max(.0002,size))
   phoenix.rotation.set(.11+.16*cos(t*.9),.18-1.19*a-.67*b,.14+.27*sin(p*17+t*.72))
   for(let j=0;j<3;j++){
    const arr=ribbons[j]
    for(let n=0;n<45;n++){
     const u=n/44
     arr.setXYZ(n,1.37+9*u,-.49+j*.1+(.15+u*.34)*sin(u*7+t*2.8+j)-.61*u,-1.68-3*u+j*.13)
    }
    arr.needsUpdate=true
   }
  }
  heading.visible=p>.637&&p<.925
  if(!heading.visible)return
  const open=ease(.637,.746,p),leave=ease(.804,.925,p)
  const d=4+3*open,sz=(mobile?.885:.61)*d*w/span*open*(1+leave*.65)
  atScreen(heading,.5,.595+.095*(1-open)-.295*leave,d)
  heading.scale.setScalar(Math.max(sz,.0001))
  handLetters.forEach(([m,x],i)=>{
   const lag=(1-open)*(i/13)
   m.position.x=(x-span/2)*(1+leave**3*10)
   m.position.y=lag*1.2+Math.sin(t*.8+i*.31)*.028
   m.rotation.set(.12+lag*.8,-.1+.17*x/span+lag*1.1+leave*1.2,0)
  })
 }

 function fly(t,p,w,h,fx,fy){
  const mobile=w/h<.96,dt=Math.min(.08,Math.max(0,t-(lastT??t)))
  lastT=t;transition(t,p,dt,mobile)
  if(p>.35)getDiva()
  if(quayside.visible)exhibits.forEach((f,i)=>{
   if(f.visible){updates[i](t);if(i===0&&divaRig)divaRig.mixer.update(dt)}
  })
  flight.visible=!!wingRig&&p<.5
  if(!flight.visible)return
  wingRig.mixer.update(dt)
  const lift=ease(.005,.153,p),swoop=ease(.115,.34,p),away=ease(.26,.49,p)
  const flap=sin(.63*t),hover=cos(.38*t)
  const d=26+18*lift+32*away
  const H=2*Math.tan(camera.fov*P/360)*d,W=H*camera.aspect
  const x=(mobile?.825:.822)+.026*hover-.095*lift-.56*swoop-.41*away
  const y=(mobile?.47:.372)+.022*flap-.108*lift+.185*swoop-.35*away
  const sp=(mobile?.256:.169)*(1+.085*hover)*(1-.57*swoop)
  const k=Math.min(W*sp,H*.325)/5.26
  flight.quaternion.copy(camera.quaternion)
  const ndc=new V(x*2-1,1-2*y,0).unproject(camera).sub(camera.position)
  ndc.multiplyScalar(d/ndc.dot(camera.getWorldDirection(new V())))
  flight.position.copy(camera.position).add(ndc)
  flight.scale.setScalar(k)
  petRoot.rotation.set(.15+.12*flap,-.58+.2*sin(t*.41)-.95*lift-.65*swoop,.13*sin(t*.56)+.32*lift-.41*swoop)
  glint.material.opacity=.26+.06*flap
  for(let i=0;i<132;i++){
   const u=(i/132+.18*t)%1,theta=i*2.399963+t*1.5,a=u*(.42+.72*u)
   attr.setXYZ(i,1.28+u*5.2+sin(theta)*a,-.38-u*.63+cos(theta)*a+.21*sin(u*6+t*2),-1.4-u*3.7+sin(theta*3.12)*a)
  }
  attr.needsUpdate=true
  sparks.material.size=.19*k
 }
 // Moonlit waterfront. The rooms, rooftop garden and street share one miniature scale.
 const avenue=node(exhibits[1],0,1.08,0),buildings=node(avenue)
 const ivory=finish(0xdcc8ac),slate=finish(0x172034),glass=finish(0x163854),coral=finish(0xfc9276,true),green=finish(0x286750)
 const tileTrim=finish(0x966348),copper=finish(0xefad69),goldLine=finish(0xffd195,true)
 const shadeMat=finish(0x10213b),silk=finish(0xf5e4bc),garden=[0x1a503e,0x337459,0x57905a,0x224339]
 const pip=(g,m,x,y,z,a,b,c)=>shape(g,ball,m,x,y,z,a,b,c)
 function scatter(g,xyz,c,size,alpha=1){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  const points=new T.Points(geo,new T.PointsMaterial({size,color:c,map:haloMap,transparent:true,depthWrite:false,opacity:alpha,blending:T.AdditiveBlending}))
  g.add(points);points.frustumCulled=false;return points
 }
 // Linked glazing modules have curtains, transoms, warm interior light and a skyline reflection.
 function windowWall(){
  const tex=document.createElement('canvas');tex.width=1024;tex.height=1536
  const c=tex.getContext('2d')
  for(let j=0;j<12;j++)for(let i=0;i<8;i++){
   c.save();c.translate(i*128,j*128)
   const lit=random()>.56
   const gradient=c.createLinearGradient(0,0,95,142)
   const palette=lit?(random()>.5?['#ffdc9a','#ffb25e','#743736']:['#f9c795','#df8b52','#442342']):(['#627ca2','#243860','#102136'])
   palette.forEach((value,k)=>gradient.addColorStop(k/2,value))
   c.fillStyle=gradient;c.fillRect(0,0,128,128)
   c.fillStyle=lit?'#fff6be':'#a4ceff66';c.fillRect(33,9,56,4)
   for(const edge of [0,1]){
    const width=random()*38+7
    for(let k=0;k<width;k+=4){c.fillStyle=lit?(k%8?'#6d333458':'#fee2ae70'):'#0b162e77';c.fillRect(edge?124-k:k,0,4,119)}
   }
   for(let k=0;k<4;k++){
    const height=8+random()*27
    c.fillStyle=lit?'#351f358c':'#16233eb8';c.fillRect(random()*97,117-height,22+random()*19,height)
   }
   c.fillStyle='#121623';c.fillRect(0,0,4,128);c.fillRect(0,0,128,7);c.fillRect(0,117,128,11);c.fillRect(65,0,3,128);c.fillRect(0,26,128,3)
   c.restore()
  }
  const map=new T.CanvasTexture(tex);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return new T.MeshBasicMaterial({map})
 }
 const glazing=windowWall(),facade=new T.PlaneGeometry()
 function terrace(x,y,z,w){
  box(buildings,tileTrim,x,y,z,w,.28,.46)
  for(let j=0;j<Math.ceil(w*9);j++)pip(buildings,garden[j%4],x+(random()-.5)*w,y+.21+random()*.14,z+random()*.29-.16,.11+random()*.12,.13+random()*.14,.14)
 }
 cyl(buildings,slate,0,.14,0,8.82,.24)
 circle(avenue,8.68,.274,goldLine,.025);circle(avenue,6.99,.274,bronze,.044)
 for(let i=0;i<72;i++){
  const a=i*TAU/72
  box(buildings,ivory,7.77*sin(a),.27,7.77*cos(a),.038,.012,.36).rotation.y=a
 }
 cyl(buildings,ivory,0,.37,0,6.87,.25)
 for(let j=0;j<5;j++)circle(avenue,2.62+j*.98,.504,tileTrim,.013)
 for(const [x,z,floors,w] of [[-1.38,-2.7,10,4.65],[3.51,-2.15,6,4.2],[-4.94,-.54,4,2.29]]){
  const h=floors*1.32
  box(buildings,shadeMat,x,.49+h/2,z,w,h,3.15)
  for(const s of [-1,1]){
   shape(buildings,facade,glazing,x,.515+h/2,z+1.588*s,w-.1,h,1).rotation.y=s<0?P:0
   shape(buildings,facade,glazing,x+s*(w/2+.015),.515+h/2,z,3.09,h,1).rotation.y=s*P/2
   for(const k of [-1,1]){
    box(buildings,ivory,x+s*(w/2-.055),.545+h/2,z+k*1.72,.173,h,.21)
    box(buildings,goldLine,x+s*(w/2-.055),.545+h/2,z+k*1.842,.031,h,.038)
   }
  }
  for(let f=0;f<=floors;f++){
   const y=.54+f*1.32
   box(buildings,ivory,x,y,z,w+.39,.133,3.94)
   box(buildings,tileTrim,x,y-.073,z+1.975,w+.42,.045,.044)
   box(buildings,goldLine,x,y-.112,z+1.958,w+.37,.032,.035)
   if(f===floors)continue
   box(buildings,bronze,x,y+.44,z+1.94,w,.047,.047)
   for(let j=0;j<=8;j++)box(buildings,slate,x+(j/8-.5)*w,y+.235,z+1.94,.028,.43,.035)
   if(f%3===2)terrace(x+(f%2?1:-1)*w*.235,y+.17,z+1.84,w*.39)
   for(let k=0;k<3;k++)box(buildings,shadeMat,x+w*(k-1)/4,y+.68,z+1.61,.069,1.25,.095)
  }
  // Open pergolas and garden beds on the roofs.
  box(buildings,slate,x,.7+h,z,w*.94,.22,3.4)
  terrace(x,h+.89,z+1.53,w*.95)
  terrace(x,h+.89,z-1.53,w*.95)
  for(const side of [-1,1])for(const k of [-1,1])box(buildings,copper,x+w*.336*side,h+1.39,z+k*.95,.094,1.35,.094)
  for(let i=0;i<=10;i++)box(buildings,tileTrim,x+(i-5)*w*.078,h+2.08,z,.093,.117,2.47)
  for(const k of [-1,1]){
   box(buildings,bronze,x,h+1.95,z+1.06*k,w*.86,.13,.126)
   box(buildings,goldLine,x,h+1.864,z+1.06*k,w*.83,.04,.084)
  }
  box(buildings,glass,x,h+1.24,z-.36,w*.59,.86,.96)
  for(let j=0;j<6;j++)box(buildings,lamp,x+w*(j-2.5)*.09,h+1.25,z+.135,.088,.48,.036)
  halo(avenue,x,h+1.32,z+.61,3,0xff9851,.43)
 }
 // Split leaflets on bent palm fronds, animated at the crown.
 const palms=[]
 const pVert=[],pColors=[]
 function palmFace(a,b,c,tint,f){
  pVert.push(...a,...b,...c)
  const color=new T.Color(tint)
  for(const v of [1,.86,f])pColors.push(color.r*v,color.g*v,color.b*v)
 }
 for(let k=0;k<16;k++){
  const a=k*2.39996,span=1.56+random()*1.14,lift=.48+random()*1.13
  function tip(u,side=0,drop=0){
   const r=span*u,h=lift*sin(u*2.69)-u*u*(k%3===1?1.38:.83)
   return [r*sin(a)+side*cos(a),h-drop,r*cos(a)-side*sin(a)]
  }
  const tint=[0x246955,0x589456,0x35755a,0x5c8b47][k%4]
  for(let j=0;j<19;j++){
   const u=j/19,b=(j+1)/19,width=.045+.39*sin(P*u)**.68
   for(const s of [-1,1]){
    palmFace(tip(u),tip(b),tip(u+.091,width*s,width*.7),tint,.55)
    palmFace(tip(b),tip(u+.091,width*s,width*.7),tip(u+.134,width*.78*s,width*.78),tint,.7)
   }
  }
 }
 const leaves=new T.BufferGeometry();leaves.setAttribute('position',new T.Float32BufferAttribute(pVert,3));leaves.setAttribute('color',new T.Float32BufferAttribute(pColors,3));leaves.computeVertexNormals()
 const bladeMat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 for(let j=0;j<4;j++){
  const x=[-6.28,-4.14,4.94,6.18][j],z=[1.51,4.31,3.65,.25][j],s=[1,.76,1.05,.88][j]
  for(let n=0;n<22;n++){
   const u=n/22
   cyl(buildings,n%3?tileTrim:bronze,x+.57*u*u,.58+n*.259*s,z,.182-u*.092,.29*s)
  }
  palms.push(shape(avenue,leaves,bladeMat,x+.57,.58+5.62*s,z,s,s,s))
  for(let k=0;k<4;k++)orb(buildings,bronze,x+.57+.17*sin(k*1.57),.39+5.62*s,z+.17*cos(k*1.57),.18)
  cyl(buildings,slate,x,.512,z,.56,.042)
 }
 for(let j=0;j<10;j++){
  const a=(j/9-.5)*2.74,x=6.52*sin(a),z=6.52*cos(a)
  cyl(buildings,bronze,x,1.23,z,.046,1.58);cyl(buildings,ebony,x,.69,z,.113,.41)
  cyl(buildings,lamp,x,2.08,z,.114,.36);cyl(buildings,slate,x,2.29,z,.179,.06)
  halo(avenue,x,2.1,z,1.36,0xffbd66,.86)
 }
 for(let k=0;k<7;k++)box(buildings,ivory,-.81+k*.3,.283,7.7,.18,.023,1.29)
 for(const k of [-1,1]){
  terrace(3.67*k,.65,2.09,1.49)
  for(let j=0;j<4;j++)box(buildings,tileTrim,2.24*k,.81,4.7+.098*j,1.41,.07,.091)
  for(const d of [-.54,.54])box(buildings,slate,2.24*k+d,.65,4.84,.12,.37,.42)
  for(let j=0;j<6;j++)box(buildings,j%2?silk:slate,-1.33+.37*(j-3)+k*.97,2.36,-.25,.36,.11,1.53).rotation.x=.24
 }
 const pool=node(avenue,.04,.52,2.8);pool.scale.set(1.24,1,.82)
 cyl(pool,tileTrim,0,.11,0,2.53,.23);cyl(pool,finish(0x117187,true),0,.25,0,2.41,.082)
 circle(pool,2.45,.29,ice,.023);circle(pool,2.57,.26,ivory,.082)
 cyl(pool,ivory,0,.92,0,.21,1.39);cyl(pool,lamp,0,1.56,0,.76,.14);cyl(pool,glass,0,1.67,0,.69,.1)
 const jets=node(pool),arcs=[],drops=[],ripples=[]
 for(let j=0;j<10;j++){
  const a=j*TAU/10
  const jet=new T.QuadraticBezierCurve3(new V(0,1.7,0),new V(1.13*cos(a),j%2?4:3.15,1.13*sin(a)),new V(2.12*cos(a),.3,2.12*sin(a)))
  shape(jets,new T.TubeGeometry(jet,22,.019,5,false),finish(0x4ed8e6,true),0,0,0);arcs.push(jet)
  for(let i=0;i<15;i++)drops.push(0,0,0)
 }
 for(let i=0;i<3;i++)ripples.push(circle(pool,1,.308,ice,.009))
 const spray=scatter(jets,drops,0xc0faff,.172),pSpray=spray.geometry.attributes.position,tmp=new V()
 const motor=node(avenue),cab=node(motor,0,.44,7.72)
 box(cab,0xb92343,0,.21,0,1.56,.37,.76);box(cab,glass,0,.53,0,.89,.28,.69)
 box(cab,silk,0,.716,0,.94,.076,.74)
 for(const s of [-1,1]){
  box(cab,chalk,.79,.26,.24*s,.08,.12,.13);box(cab,ruby,-.79,.26,.24*s,.08,.12,.13)
  box(cab,ebony,0,.52,.35*s,.054,.29,.021)
  for(const a of [-1,1]){
   cyl(cab,ebony,a*.51,.056,.38*s,.182,.11).rotation.x=P/2
   cyl(cab,ivory,a*.51,.056,.44*s,.086,.04).rotation.x=P/2
  }
 }
 halo(cab,.92,.18,0,1.24,0xffcf77,.73)
 batch(buildings);batch(cab)
 act(1,t=>{
  motor.rotation.y=t*.24
  avenue.rotation.y=.36+.21*sin(t*.27)
  jets.rotation.y=t*.16;jets.scale.y=1+.091*sin(t*1.73)
  palms.forEach((p,i)=>p.rotation.set(.052*sin(t*1.21+i),i+.06*cos(t+i),.079*sin(.84*t+i)))
  ripples.forEach((r,i)=>r.scale.setScalar(.39+1.92*((t*.58+i/3)%1)))
  for(let i=0;i<pSpray.count;i++){
   arcs[i%10].getPoint((t*.82+i*.1567)%1,tmp)
   pSpray.setXYZ(i,tmp.x+.054*cos(i),tmp.y,tmp.z+.052*sin(i))
  }
  pSpray.needsUpdate=true
 })


 // A brushed brass G in a sapphire gyroscope, with two independently turning axes.
 const gala=node(exhibits[2],0,10.15,0),core=node(gala)
 const warm=finish(0xffc96d,true),frost=finish(0xace7ff,true),enamel=finish(0x213154)
 const sapphire=finish(0x14213c)
 const luminous=new T.MeshStandardMaterial({color:0xffc364,metalness:.36,roughness:.23,emissive:0xff9040,emissiveIntensity:.42})
 const bezel=new T.MeshStandardMaterial({color:0xeab363,metalness:.51,roughness:.32,emissive:0x894922,emissiveIntensity:.34})
 const stonework=shape(core,new T.IcosahedronGeometry(5.71,2),sapphire,0,0,0,1,1,.6)
 const housing=node(core)
 housing.rotation.x=P/2
 cyl(housing,enamel,0,0,0,5.94,2.42)
 for(const dir of [-1,1]){
  circle(housing,5.97,dir*1.13,bezel,.12);circle(housing,5.63,dir*1.26,warm,.044)
  circle(housing,5.01,dir*1.26,bezel,.034)
  for(let n=0;n<72;n++){
   const a=n*TAU/72
   box(housing,n%6===0?frost:bezel,sin(a)*5.34,dir*1.28,cos(a)*5.34,.07,.04,n%6?.14:.39).rotation.y=a
  }
 }
 const ge=new T.ExtrudeGeometry(window.coastFont.generateShapes('G',7.23),{depth:1.22,bevelSegments:4,bevelSize:.13,bevelThickness:.095,curveSegments:19})
 ge.center()
 for(const s of [-1,1])shape(core,ge,[luminous,bezel],0,0,3.56*s).rotation.y=s===1?0:P
 const gyros=[]
 for(let j=0;j<3;j++){
  const radius=6.87+j*.98,axis=node(gala)
  gyros.push(axis)
  circle(axis,radius,0,bezel,.105);circle(axis,radius-.17,0,j===1?frost:warm,.027)
  for(let n=0;n<8;n++){
   const a=n*P/4
   const x=sin(a)*radius,z=cos(a)*radius
   orb(axis,n%2?bezel:chalk,x,0,z,n%2?.138:.233)
   if(n%2===0)halo(axis,x,0,z,1.68,0xffba4a,.66)
  }
  batch(axis)
 }
 for(let j=0;j<36;j++){
  const a=TAU*j/36
  box(housing,j%3?bezel:warm,sin(a)*5.96,0,cos(a)*5.96,.088,1.67,.079).rotation.y=a
 }
 batch(housing)
 const glimmer=halo(gala,0,0,-5,28,0x525cff,.91)
 const belt=node(gala)
 for(let j=0;j<48;j++){
  const a=random()*TAU,r=8.5+random()*1.65,s=.06+.23*random()
  box(belt,j%5?bezel:frost,cos(a)*r,(random()-.5)*10,sin(a)*r,s,s,s).rotation.set(a,a,j*1.4)
 }
 batch(belt)
 act(2,t=>{
  core.rotation.set(.18*sin(t*.67),.42*sin(t*.51),.09*cos(t*.57))
  gala.position.y=10.18+.42*sin(t*.92);belt.rotation.y=t*.24
  gyros[0].rotation.set(1.4,.48*sin(t*.43),t*.33)
  gyros[1].rotation.set(.78+.22*cos(t*.63),t*.19,.52)
  gyros[2].rotation.set(1.21,.2*sin(t*.48),-.51+.22*sin(t*.52))
 })

 // A garden of floating islands. All the blockwork, flowers and ropes share an instanced palette.
 const grove=node(exhibits[3],0,0,0),land=node(grove)
 const grasses=[0x5d994d,0x76a653,0x94bd60,0x418354],cliff=[0x473e58,0x594859,0x36314a,0x58424a],soil=[0x825342,0x6d423c,0x6c4b49,0x825341]
 const maple=[0xffb3b4,0xef8293,0xe2698b,0xac466c],spruce=[0x81ad56,0x478047,0x296558,0x235051]
 const bark=finish(0x4c2829),wood=finish(0xa0613c),gable=finish(0x22344d),vine=finish(0x42855b)
 function lantern(x,y,z,size){
  const s=size
  box(land,ebony,x,y+.28*s,z,.51*s,.11*s,.51*s);box(land,lamp,x,y,z,.37*s,.47*s,.37*s)
  box(land,bronze,x,y-.272*s,z,.47*s,.086*s,.47*s)
  for(const a of [-1,1])for(const b of [-1,1])box(land,bark,x+a*s*.179,y,z+b*s*.179,.036*s,.49*s,.036*s)
  halo(grove,x,y,z+.19*s,2.22*s,0xffaf54,.76)
 }
 function atoll(x,h,z,r){
  for(let u=-r;u<=r;u++)for(let v=-r;v<=r;v++){
   const k=Math.hypot(u,v)/r
   if(k>1.07+random()*.085)continue
   const y=h+.085*random(),height=.93+(1-k)*3.25+random()*1.43,px=x+u,pz=z+v
   const pick=p=>p[Math.floor(random()*p.length)]
   box(land,pick(cliff),px,y-.64-height*.5,pz,.99,height,.99)
   box(land,pick(soil),px,y-.36,pz,1.01,.78,1.01)
   box(land,pick(grasses),px,y+.17,pz,1.023,.36,1.024)
   if(k>.58){
    for(let j=0;j<6;j++){
     const a=random()*TAU,d=.37+random()*.23,s=.16+random()*.29
     box(land,pick(j<2?soil:cliff),px+cos(a)*d,y-.16-height*random(),pz+sin(a)*d,s,s*.8,s)
    }
    if(random()<.66){
     const d=Math.floor(random()*7)+3
     for(let j=0;j<d;j++)box(land,j%3?green:vine,px+u*.16+sin(j)*.08,y-.23*j,pz+v*.19,.185+.14*random(),.29,.19)
    }
   }
   const path=Math.abs(v)<1.48&&((u>0&&x<0)||(u<0&&x>0))
   if(path){
    box(land,pick([0xc79160,0xe0ae79,0xb2866a]),px,y+.36,pz,.98,.11,.98)
   }else{
    for(let j=0;j<6;j++){
     const a=px+random()-.5,b=pz+random()-.5,H=.12+random()*.34
     box(land,pick(grasses),a,y+.35+H*.5,b,.075,H,.09).rotation.z=.54-random()
     if(j===1&&random()<.64)box(land,pick([coral,lamp,chalk,ruby]),a,y+.4+H,b,.19,.17,.18)
    }
   }
  }
  for(let j=0;j<6;j++){
   const a=TAU*j/6+.26,px=x+cos(a)*r*.65,pz=z+sin(a)*r*.73
   for(let b=0;b<3;b++)box(land,b===0?ice:glass,px+.23*b,h-2.32-random(),pz,.19,.22,.31)
  }
 }
 // Small clustered boughs and a forked trunk give each tree its own silhouette.
 function blossom(x,y,z,s,palette){
  const block=(mat,a,b,c,d,e,f)=>box(land,mat,x+a*s,y+b*s,z+c*s,d*s,e*s,f*s)
  block(bark,0,1.27,0,.73,2.74,.73)
  for(let i=0;i<4;i++){
   const a=i*P/2
   block(wood,.49*cos(a),.23,.49*sin(a),.38,.57,.38)
  }
  const cloud=(cx,cy,cz,r)=>{
   const d=.54
   for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)for(let k=-3;k<=3;k++){
    const edge=d*Math.hypot(i,j,k*1.51)/r
    if(edge>1.04+random()*.12||edge<.54||random()<.085)continue
    const kind=Math.min(3,Math.max(0,Math.floor(1.32-k*.74+1.22*random())))
    block(palette[kind],cx+i*d,cy+k*d,cz+j*d,.555,.555,.555)
    if(edge>.85&&random()<.27)block(palette[kind],cx+i*d+.21,cy+k*d-.29,cz+j*d+.21,.31,.24,.32)
   }
  }
  for(let i=0;i<5;i++){
   const a=i*2.4,dx=sin(a),dz=cos(a),h=3.8+i*.47,r=i===4?.23:1.81
   for(let j=0;j<6;j++){
    const u=j/6
    block(j%3?bark:wood,dx*r*u,2+(h-2)*u,dz*r*u,.61-.26*u,.71,.59-.19*u)
   }
   cloud(dx*r,h,dz*r,i===4?1.91:1.33)
   if(i===0||i===2){
    const h2=h-1.79
    block(bronze,dx*r,h-1.1,dz*r,.052,1.51,.052)
    lantern(x+dx*r*s,y+h2*s,z+dz*r*s,.94*s)
   }
  }
 }
 atoll(-4.75,7.7,0,4);atoll(5.15,6.61,-.5,3)
 blossom(-5.97,8.04,-.36,1.37,maple);blossom(6.32,6.97,-1.56,1.07,spruce)
 blossom(-2.63,8.06,-1.78,.69,spruce)
 // Slung cedar footbridge with two continuous, sagging handrails.
 const walk=u=>new V(-1.16+3.83*u,8.17-1.1*u-.66*sin(P*u),.47)
 for(let j=0;j<=11;j++){
  const v=walk(j/11)
  box(land,j%2?wood:tileTrim,v.x,v.y,v.z,.314,.16,1.6).rotation.z=Math.atan((-.99-2.12*cos(j*P/11))/3.83)
  for(const s of [-1,1]){
   const z=v.z+.755*s
   if(j%3===0||j===11)box(land,bark,v.x,v.y+.46,z,.113,1.24,.14)
   if(j===0||j===11)lantern(v.x,v.y+1.37,z,.85)
  }
 }
 for(const k of [-1,1])for(const level of [-.12,.57,.98]){
  const line=new T.CatmullRomCurve3(Array.from({length:16},(_,i)=>walk(i/15).add(new V(0,level,.754*k))))
  shape(grove,new T.TubeGeometry(line,24,level<0?.077:.036,5,false),level<0?bark:copper,0,0,0)
 }
 // A tiled gable, a lit loft, door and chimney.
 const cabin=node(grove,4.35,7.04,.46);cabin.rotation.y=-.38
 box(cabin,wood,0,1.02,0,2.26,2.05,2.18)
 for(let i=0;i<9;i++)box(cabin,i%2?tileTrim:wood,0,.14+i*.238,0,2.36,.21,2.27)
 for(const k of [-1,1]){
  for(const l of [-1,1])box(cabin,bark,k*1.16,1.075,l*1.115,.245,2.23,.24)
  for(let j=0;j<5;j++){
   box(cabin,j%2?bark:tileTrim,0,2.18+j*.26,0,2.4-.45*j,.29,2.25)
   const xx=k*(1.48-j*.307),yy=2.13+j*.303
   box(cabin,gable,xx,yy,0,.49,.275,3.06)
   box(cabin,bronze,xx,yy,-1.5,.48,.19,.135)
   box(cabin,copper,xx,yy,1.5,.48,.19,.135)
   for(let l=0;l<8;l++)box(cabin,glass,xx,yy+.15,-1.31+l*.38,.43,.09,.26)
  }
  box(cabin,lamp,.767*k,1.23,1.15,.48,.69,.058)
  box(cabin,bark,.767*k,1.22,1.197,.06,.71,.06)
  box(cabin,bark,.767*k,1.22,1.197,.51,.052,.06)
 }
 box(cabin,copper,0,3.56,0,.39,.21,3.17)
 box(cabin,bark,0,.81,1.13,.79,1.64,.15)
 box(cabin,lamp,0,1.21,1.21,.39,.45,.04)
 box(cabin,lamp,0,2.54,1.136,.54,.42,.06)
 box(cabin,slate,-.77,3.16,-.72,.51,1.54,.52);box(cabin,bronze,-.77,3.95,-.72,.63,.17,.63)
 halo(cabin,0,1.38,1.46,3.7,0xffab45,.73);batch(cabin)
 const vapour=Array.from({length:8},()=>box(cabin,finish(0x847b99),0,0,0,.2,.2,.2))
 // Layered streams spill from a pool over each lip. The outer layers are translucent.
 const cascades=[],spritz=[],petals=[]
 const pane=new T.ShaderMaterial({uniforms:{tm:clock},side:T.DoubleSide,transparent:true,depthWrite:false,
  vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;uniform float tm;
  void main(){
   float u=v.x,f=v.y,a=tm*1.62;
   float s=sin(62.*u+sin(u*18.+a)*1.3+f*2.6);
   float m=sin(u*27.-f*13.-a*4.)*.5+.5;
   vec3 c=mix(vec3(.03,.29,.55),vec3(.18,.79,.91),.32+.21*s+.34*m);
   float foam=pow(1.-f,6.)+pow(f,17.)+smoothstep(.42,.51,abs(u-.5))*.45;
   c=mix(c,vec3(.76,.98,1.),min(1.,foam+.2*smoothstep(.83,1.,s)));
   gl_FragColor=vec4(c,.82+.15*s);
  }`})
 for(const [x,y,z] of [[-4.76,8.15,4.55],[5.21,7.07,3.08]]){
  box(land,glass,x,y-.032,z-1.33,1.39,.14,2.76)
  const geom=new T.PlaneGeometry(1,1,12,25),pos=geom.attributes.position
  for(let i=0;i<pos.count;i++){
   const u=pos.getX(i),f=1-(pos.getY(i)+.5),d=Math.sqrt(f)
   pos.setXYZ(i,u*(1.48+f*.39),-f*y,.99*d+.07*sin(u*14)+.06*cos(u*23+3*d))
  }
  shape(grove,geom,pane,x,y,z)
  cascades.push([x,y,z])
  for(let i=0;i<130;i++)spritz.push(0,0,0)
  for(let i=0;i<42;i++){
   const r=.09+random()*.23
   box(land,i%3?ice:chalk,x+random()*2.37-1.18,.13+random()*.25,z+.97+random()*.92-.46,r,r*.63,r)
  }
  halo(grove,x,.5,z+1.15,4.6,0x57dfff,.67)
 }
 const mist=scatter(grove,spritz,0x94efff,.29,.95).geometry.attributes.position
 for(let j=0;j<9;j++)lantern(-4.78+3.93*sin(1.13*j),8.98,3.79*cos(1.13*j),.68)
 for(let i=0;i<30;i++)petals.push(box(grove,i%2?coral:finish(0xffb0bb,true),0,0,0,.098,.028,.122))
 batch(land)
 act(3,t=>{
  grove.rotation.y=.15+.2*sin(t*.33)
  for(let i=0;i<mist.count;i++){
   const [x,y,z]=cascades[i%2],u=(i*.618+t*.84)%1,v=sin(i*7.52)
   if(i%3===0)mist.setXYZ(i,x+v*.98,.13+sin(u*P)*(.36+Math.abs(v)*.75),z+.98+u*1.28)
   else mist.setXYZ(i,x+v*(.78+u*.22),y*(1-u*u),z+.095+u+.066*sin(i))
  }
  mist.needsUpdate=true
  petals.forEach((p,i)=>{
   const f=(i*.618+t*.14)%1
   p.position.set(-7+2.49*sin(i*38.91)+f*3.6,13.59-5.43*f+.47*cos(i),.84+1.74*cos(i*24)+f*2)
   p.rotation.set(i+t*1.1,i+2.2*t,t+i*.13)
  })
  vapour.forEach((p,i)=>{
   const u=(i/8+t*.23)%1
   p.position.set(-.77+.84*u+sin(i)*.11,4.17+u*2.29,-.72+.27*u)
   p.scale.setScalar(.041+.32*sin(u*P))
  })
 })


 return {exhibits,fly,dance(name){divaRig?.change(name)}}
})()
const screens=exhibition.exhibits

// A timber sailing boat on the return leg, with a curved mainsail and jib.
const cutter=new T.Group()
scene.add(cutter)
const hullMat=mat(0x552e24,.21),canvasMat=new T.MeshStandardMaterial({color:0xffe4bf,side:T.DoubleSide,roughness:.89})
const hull=new T.SphereGeometry(1,32,14,0,pi*2,pi*.5,pi*.5)
const shell=add(hull,hullMat,0,1.02,0,cutter);shell.scale.set(5.2,1.7,1.55)
const deckTop=add(new T.CylinderGeometry(1,1,.12,36),trim,0,1,0,cutter);deckTop.scale.set(5.2,1,1.55)
bar(cutter,0,6.5,0,.13,11.6,.13,patina)
bar(cutter,-2,2.16,0,4.48,.1,.1,patina)
for(const side of [-1,1]){
 const g=new T.PlaneGeometry(1,1,12,18),v=g.attributes.position
 for(let k=0;k<v.count;k++){
 const a=v.getX(k)+.5,b=v.getY(k)+.5
 v.setXYZ(k,side*(.15+a*(1-b)*4.39),2.31+b*(side<0?9.7:8.36)+a*.46*(1-b),.9*Math.sin(a*pi)*(1-b))
 }
 g.computeVertexNormals()
 add(g,side<0?canvasMat:new T.MeshStandardMaterial({color:0xb82f39,side:T.DoubleSide}),0,0,0,cutter)
}
bar(cutter,1,1.35,0,1.6,.68,1.18,hullMat);bar(cutter,1,1.43,.62,1.26,.3,.03,glowing)
const cabin=glow(0,0,0,3);cutter.add(cabin);cabin.position.set(1,1.6,.82)
const sailLight=new T.PointLight(0xffb773,11,10,1.6);sailLight.position.set(.7,2.3,1.5);cutter.add(sailLight)
const cordage=[],seams=[]
function cord(points,target=cordage){
 for(let i=1;i<points.length;i++)target.push(...points[i-1],...points[i])
}
for(const side of [-1,1]){
 cord([[0,11.9,0],[side*2.7,6.35,.04],[side*5.09,1.1,0]])
 cord([[0,10,0],[side*.74,1.1,1.45]])
 cord([[0,8,0],[side*.74,1.1,-1.45]])
 for(let j=1;j<=6;j++){
  const b=j*.134,points=[]
  for(let k=0;k<=24;k++){
   const a=k/24
   points.push([side*(.15+a*(1-b)*4.39),2.31+b*(side<0?9.7:8.36)+a*.46*(1-b),.9*Math.sin(a*pi)*(1-b)+.02])
  }
  cord(points,seams)
 }
 const deckLine=[],stripe=[]
 for(let j=0;j<=32;j++){
  let a=Math.PI*j/32,x=5.1*Math.cos(a),z=side*1.58*Math.sin(a)
  deckLine.push([x,1.47+.23*Math.cos(a)**4,z])
  stripe.push([x,.79,z])
  if(j%4===0)cord([[x,1,z],deckLine[j]])
 }
 cord(deckLine);cord(stripe,seams)
}
for(const [pts,col,opacity] of [[cordage,0xb2a28e,.67],[seams,0xffdeb1,.32]]){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 cutter.add(new T.LineSegments(g,new T.LineBasicMaterial({color:col,transparent:true,opacity})))
}
bar(cutter,1,1.72,0,2.26,.11,1.64,patina)
for(const x of [.61,1.06,1.51])bar(cutter,x,1.43,.66,.06,.38,.05,patina)
for(const x of [-4.5,4.58]){
 bar(cutter,x,1.38,0,.09,.66,.09,brass)
 add(new T.SphereGeometry(.09,8,6),flame,x,1.77,0,cutter)
 const lamp=glow(0,0,0,1.2);cutter.add(lamp);lamp.position.set(x,1.77,0)
}
const gulls=new T.Group();scene.add(gulls)
const wing=new T.BufferGeometry()
wing.setAttribute('position',new T.Float32BufferAttribute([0,0,.19, .54,.16,.1, 0,0,-.18, .54,.16,.1, 1.21,-.03,-.19, 0,0,-.18],3))
const feather=new T.MeshBasicMaterial({color:0x101528,side:T.DoubleSide})
for(let j=0;j<7;j++){
 const bird=new T.Group();gulls.add(bird)
 for(const side of [-1,1])add(wing,feather,0,0,0,bird).scale.x=side
}
function soar(t){
 gulls.position.set(13+35*Math.sin(.069*t),37+3*Math.sin(.14*t),-23+24*Math.cos(t*.069))
 gulls.rotation.y=t*.069
 gulls.children.forEach((bird,j)=>{
  bird.position.set(-j*2.6,1.6*Math.sin(j*5+t*.52),j%2?j*2.3:-j*1.6)
  bird.rotation.z=.19*Math.cos(j+t*.68)
  bird.children.forEach((w,k)=>w.rotation.z=(k?1:-1)*(.12+.53*Math.sin(t*4.8+j)*Math.max(0,Math.cos(.74*t+j))))
 })
}

const boatFlag=bar(cutter,-.68,12,0,1.3,.48,.07,tile)
// A small keeper's cottage, a covered porch, and a stepped path down the island.
const timber=mat(0x593730,.06),renderWall=mat(0xd9b59b,.02),roof=mat(0x4c2a31,.2)
const home=new T.Group()
home.position.set(8,14.68,3.4);home.rotation.y=-.25;world.add(home)
bar(home,0,1.34,0,5.9,3.36,4.5,renderWall)
const triangle=new T.Shape()
triangle.moveTo(-2.25,0);triangle.lineTo(2.25,0);triangle.lineTo(0,1.53);triangle.closePath()
const attic=add(new T.ExtrudeGeometry(triangle,{depth:5.91,bevelEnabled:false}),renderWall,-2.955,3.0,0,home)
attic.rotation.y=pi/2
for(const sign of [-1,1]){
 const slope=bar(home,0,3.69,sign*1.33,6.8,.2,3.31,roof)
 slope.rotation.x=sign*.596
 for(let i=-3;i<=3;i++){
  const seam=bar(home,i,3.8,sign*1.33,.05,.08,3.32,timber)
  seam.rotation.x=sign*.596
 }
 for(const x of [-1.92,1.92]){
  bar(home,x,1.82,sign*2.26,1.1,1.25,.14,timber)
  for(const j of [-1,1])for(const k of [-1,1])bar(home,x+.224*j,1.82+.25*k,sign*2.35,.39,.45,.04,amber)
  const shine=glow(0,0,0,3.6);home.add(shine);shine.position.set(x,1.83,sign*2.42);shine.material.opacity=.5
 }
 bar(home,sign*2.7,1.27,3.28,.09,2.54,.09,timber)
 bar(home,sign*2.98,1.68,0,.05,1.17,1.35,amber)
}
bar(home,0,1.25,2.29,1.01,2.4,.12,timber)
bar(home,0,1.89,2.39,.67,.65,.04,gold)
bar(home,0,2.62,2.95,6.21,.145,1.56,roof).rotation.x=.165
bar(home,0,.01,3,6.34,.31,1.7,timber)
bar(home,1.72,4.34,-.68,.58,2.26,.67,timber)
const porch=new T.PointLight(0xffac56,6,6,1.55);porch.position.set(.4,2.1,3.1);home.add(porch)
for(let i=0;i<22;i++){
 const z=7+i*.51,x=8+Math.sin(i*.2)*1.74
 const y=height(x,z)+1.12
 bar(world,x,y,z,1.9,.31,.69,timber)
 if(i%4===0){
  bar(world,x-.93,y+.56,z,.085,1.33,.085,iron)
  bar(world,x-.93,y+1.25,z,.17,.27,.17,amber)
  glow(x-.93,y+1.24,z,2.4)
 }
}
for(const y of [-2.88,-1.31]){
 for(let k=0;k<12;k++){
 const a=k*pi/6,r=y<-2?3.87:3.04
 const pin=post(a,r,y+.16,.23,.069,brass)
 pin.position.y=y+.16
 }
}
for(let j=0;j<3;j++)for(let n=0;n<5;n++){
 const a=n*pi*2/5+.25+j*.43,r=3.2+j*.53
 const sill=bar(tower,(r+.13)*Math.sin(a),-6.44-j*5.3,(r+.13)*Math.cos(a),1.12,.14,.61,cream)
 sill.rotation.y=a
}
// The east headland. Batch the repeating masonry, lancets and roof courses by geometry.
const palace=new T.Group()
palace.position.set(18,13,-3.6);palace.rotation.y=-.36;world.add(palace)
const pennants=[]
const meadowLights=new T.BufferGeometry(),motes=[]
for(let i=0;i<94;i++){
 const a=i*2.39996,r=2+Math.sqrt((i*.618)%1)*10
 const x=14+Math.cos(a)*r,z=5.3+Math.sin(a)*r*.62
 motes.push(x,Math.max(7,height(x,z))+1.6+4.1*Math.pow(Math.sin(i*7.8),4),z)
}
meadowLights.setAttribute('position',new T.Float32BufferAttribute(motes,3))
const fireflies=new T.Points(meadowLights,new T.ShaderMaterial({
 transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{tm:clock},
 vertexShader:`uniform float tm;varying float fade;
 void main(){
 float phase=position.x*7.1+position.z*3.6;
 vec3 p=position+.48*vec3(sin(tm*.47+phase),sin(tm*.77+phase),cos(tm*.54+phase));
 vec4 eye=modelViewMatrix*vec4(p,1.);
 fade=pow(.5+.5*cos(tm*(.86+.21*sin(phase))+phase),3.)*(1.-smoothstep(125.,240.,-eye.z));
 gl_PointSize=clamp(1020./max(1.,-eye.z),3.,23.);
 gl_Position=projectionMatrix*eye;
 }`,
 fragmentShader:`varying float fade;
 void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.747,.31,fade*(.8*exp(-d*d*175.)+.19*exp(-d*d*19.)));}`
}))
world.add(fireflies)
{
 const groups=new Map(),block=new T.BoxGeometry(),drum=new T.CylinderGeometry(1,1,1,24),orb=new T.SphereGeometry(1,10,8)
 const arch=new T.Shape()
 arch.moveTo(-.5,0);arch.lineTo(-.5,.66);arch.quadraticCurveTo(-.5,.88,0,1);arch.quadraticCurveTo(.5,.88,.5,.66);arch.lineTo(.5,0);arch.closePath()
 const pane=new T.ShapeGeometry(arch,6)
 const slate=mat(0x353565,.24,.46),ivory=mat(0xffdbca,.08),sand=mat(0xc39892,.08),bronze=mat(0xeab161,.43,.39),shade=mat(0x362435,.13)
 ivory.map=plaster;sand.map=plaster
 const lit=new T.MeshBasicMaterial({color:0xffc071}),dim=new T.MeshBasicMaterial({color:0xe97444})
 const form=new T.Object3D()
 function piece(g,m,x,y,z,sx,sy,sz,a=0){
  form.position.set(x,y,z);form.scale.set(sx,sy,sz);form.rotation.set(0,a,0);form.updateMatrix()
  const key=g.uuid+m.uuid
  if(!groups.has(key))groups.set(key,{g,m,parts:[]})
  groups.get(key).parts.push(form.matrix.clone())
 }
 function box(m,...args){piece(block,m,...args)}
 function band(m,x,y,z,r,h){piece(drum,m,x,y,z,r,h,r)}
 function lancet(x,y,z,a,w,h,light){
  const sn=Math.sin(a),cs=Math.cos(a)
  piece(pane,shade,x,y,z,w*1.32,h*1.12,1,a)
  piece(pane,light,x+sn*.035,y+.06,z+cs*.035,w,h,1,a)
  box(bronze,x+sn*.07,y+.43*h,z+cs*.07,.045,h*.87,.044,a)
  box(sand,x,y,z,w*1.56,.12,.29,a)
 }
 const cap=new T.LatheGeometry([[1.16,0],[1.16,.027],[.91,.081],[.66,.27],[.45,.53],[.18,.85],[.04,1]].map(p=>new T.Vector2(...p)),24)
 function turret(x,z,y,r,h,spire,flag=false){
  const top=y+h
  band(sand,x,y-5,z,r*1.16,10.4)
  band(ivory,x,y+h*.5,z,r,h)
  for(const [k,f,m] of [[0,1.17,sand],[.13,1.07,bronze],[.58,1.05,sand],[.74,1.12,bronze],[.77,1.16,ivory],[.97,1.08,sand],[1,1.17,bronze]])band(m,x,y+h*k,z,r*f,.15*r)
  band(ivory,x,y+h*.87,z,r*1.09,h*.2)
  for(let j=0;j<10;j++){
   const a=j*pi/5
   const X=Math.sin(a),Z=Math.cos(a)
   lancet(x+X*r*1.105,y+h*.8,z+Z*r*1.105,a,r*.29,Math.min(h*.144,r*1.1),j%4===0?dim:lit)
   box(sand,x+X*r*1.04,y+h*.705,z+Z*r*1.04,.16*r,h*.116,.18*r,a)
   if(j%2===0&&h>6)lancet(x+X*r*1.012,y+h*.39,z+Z*r*1.012,a,r*.31,h*.145,j%3?dim:lit)
  }
  piece(cap,slate,x,top,z,r,spire,r)
  for(const [k,f] of [[.036,1.137],[.264,.69],[.532,.466],[.846,.199]])band(bronze,x,top+k*spire,z,r*f,.06*r)
  piece(orb,bronze,x,top+spire,z,.135*r,.19*r,.135*r)
  band(bronze,x,top+spire+.54,z,.042,1.39)
  if(flag){
   const cloth=new T.PlaneGeometry(2.48,.82,12,3)
   cloth.translate(-1.24,0,0)
   const mesh=add(cloth,new T.MeshStandardMaterial({side:T.DoubleSide,color:0xbf1748,emissive:0x410727}),x,top+spire+.8,z,palace)
   pennants.push(mesh)
  }
 }
 box(sand,0,-5,0,14,11,8.6)
 box(ivory,0,3,0,12.8,6,7.5)
 box(bronze,0,6,0,13.3,.28,8)
 box(ivory,0,8,0,7.3,4.2,5)
 for(const side of [-1,1]){
  for(let j=-5;j<=5;j++){
   lancet(j,2,side*3.79,side>0?0:pi,.52,2.28,j%3?lit:dim)
   box(ivory,j,6.47,side*3.84,.56,.98,.6)
  }
  turret(6.1*side,-3.52,0,1.59,side>0?12:10,6.9,true)
  turret(6.32*side,3.8,0,1.36,7.45,5.2)
  turret(3.24*side,.66,5.7,1.23,side>0?6.3:8.6,5.12)
  turret(1.92*side,4.4,0,1.05,6.87,4.14)
 }
 turret(-.53,-1.18,8,2.23,9.27,9.05,true)
 turret(.36,2.12,5,1.64,6.84,5.38)
 box(ivory,0,2.96,4.5,3.82,6.42,2)
 lancet(0,.06,5.54,0,1.86,4.06,dim)
 for(let j=-2;j<=2;j++)box(ivory,j*.76,6.53,5.32,.45,.93,.51)
 for(let j=0;j<9;j++)box(sand,0,-.18*j,5.9+j*.36,2.6,.39,.45)
 // Stone stair down to the eastern shore, with parapets and glazed lanterns.
 for(let j=0;j<27;j++){
  const u=j/26,z=9.06+j*.413,x=Math.sin(u*5.4)*1.08
  const y=-1.37-9.72*Math.pow(u,1.36),angle=Math.atan(.54*Math.cos(u*5.4))
  box(sand,x,y-3,z,2.8,6,.66,angle)
  box(ivory,x,y,z,2.81,.126,.72,angle)
  for(const d of [-1,1]){
   const X=x+1.26*d*Math.cos(angle),Z=z-1.26*d*Math.sin(angle)
   box(sand,X,y+.14,Z,.29,.54,.66,angle)
   if(j%5===0){
    box(bronze,X,y+.69,Z,.085,.82,.085)
    box(lit,X,y+1.18,Z,.205,.39,.205)
    box(slate,X,y+1.4,Z,.34,.08,.34)
    const light=glow(0,0,0,3.45);palace.add(light);light.position.set(X,y+1.2,Z);light.material.opacity=.68
   }
  }
 }
 // Gilded tracery on the gate and a small rose window above the arch.
 const rose=new T.TorusGeometry(1,.075,6,32)
 piece(rose,bronze,0,5.11,5.57,.57,.57,.57)
 for(let i=0;i<8;i++){
  const a=i*pi/4
  piece(orb,lit,.33*Math.cos(a),5.11+.33*Math.sin(a),5.59,.1,.1,.045)
 }
 piece(orb,lit,0,5.11,5.59,.14,.14,.05)
 for(let j=-3;j<=3;j++){
  box(bronze,j*.23,1.67,5.613,.034,3.23-.036*j*j,.045)
 }
 for(let j=0;j<4;j++)box(bronze,0,.4+j*.76,5.616,1.84,.042,.047)

 for(const {g,m,parts} of groups.values()){
  const batch=new T.InstancedMesh(g,m,parts.length)
  parts.forEach((matrix,i)=>batch.setMatrixAt(i,matrix));palace.add(batch)
 }
 for(const [x,y,z] of [[0,2.6,5.74],[-6.2,6.5,5.3],[6.3,6.5,5.32],[-.54,16,1.4]]){
  const haze=glow(0,0,0,5);palace.add(haze);haze.position.set(x,y,z);haze.material.opacity=.53
 }
}
function breeze(t){
 for(const [i,mesh] of pennants.entries()){
  const pos=mesh.geometry.attributes.position
  for(let k=0;k<pos.count;k++){
   const x=pos.getX(k)
   pos.setZ(k,x*.14*Math.sin(x*3.4+t*3+i))
  }
  pos.needsUpdate=true
 }
}

// Ballistic stars in the sky, with co-timed scene and cloud lighting.
const finale=new T.Group()
scene.add(finale)
let showStart=null
const shellLights=[0,1].map(i=>{
 const light=new T.DirectionalLight(0xffffff,0)
 light.target.position.copy(palace.position);scene.add(light,light.target)
 return light
})
const sparkVertex=`
attribute vec3 velocity,tint,star;
attribute float lag;
uniform float age,aspect,radius,strength,density,willow;
uniform vec2 center;
varying vec3 light;
void main(){
 float seed=star.x;
 float trail=lag*(.154+.24*star.y+.33*willow);
 float t=age-trail;
 vec3 p=vec3(0.);
 float bright=0.,size=0.;
 vec3 hue=tint;
 if(t<0.){
  if(star.z>.5&&t>-.91){
   float u=-t/.91;
   p.xy=vec2((.5-center.x)*.33*u+.001*sin(35.*u),-(.435-center.y)*(.57*u+.43*u*u));
   bright=(1.-lag)*smoothstep(-.91,-.73,t);
   size=4.4; hue=vec3(1.,.68,.29);
  }
 }else{
  float speed=1.-exp(-2.15*t);
  p=velocity*speed*radius;
  p.x+=.011*t*t+.003*sin(4.*t+seed*230.)*t;
  p.y-=radius*(.17+.081*seed+.045*willow)*t*t;
  float life=1.08+star.y*1.13+.65*willow;
  float burn=1.-smoothstep(life*.34,life,age);
  float pulse=sin(26.*age+seed*347.);
  float flicker=mix(1.,.53+.47*pulse,smoothstep(.5,1.6,t));
  bright=burn*flicker*pow(1.-lag,1.6)*(.36+.85*seed);
  size=2.4+seed*2.25+2.*exp(-age*6.);
  hue=mix(tint,vec3(1.,.52,.145),min(1.,.6*lag+.48*age/life));
  hue+=vec3(.65,.56,.47)*exp(-age*7.);
 }
 vec2 ndc=vec2(2.*center.x-1.,1.-2.*center.y)+2.*p.xy/vec2(aspect,1.);
 float depth=310.-p.z*170.;
 vec4 proj=projectionMatrix*vec4(0.,0.,-depth,1.);
 gl_Position=vec4(ndc*proj.w,proj.zw);
 gl_PointSize=max(1.,density*size*(1.-.56*lag));
 light=hue*bright*strength;
}`
const sparkFragment=`
varying vec3 light;
void main(){
 float d=length(gl_PointCoord-.5);
 gl_FragColor=vec4(light*(exp(-d*d*22.)+.17*exp(-d*d*8.)),1.);
}`
const palette=[[1,.63,.185],[1,.18,.34],[.47,.37,1],[1,.81,.45],[.26,.83,1],[.86,.41,.96]]
const sequence=[['peony',0,.216,0],['ring',1,.147,.8],['palm',3,.198,1.56],['heart',1,.153,2.29],['willow',0,.24,3.28],['peony',2,.132,3.58],['crown',4,.189,4.48],['willow',3,.211,5.44]]
const shells=sequence.map(([kind,col,scale,offset],slot)=>{
 const geo=new T.BufferGeometry(),velocity=[],tint=[],star=[],lag=[]
 const n=kind==='palm'?125:kind==='willow'?224:198
 for(let j=0;j<n;j++){
  const q=j/n,a=j*2.399963,z=1-2*(j+.5)/n,r=Math.sqrt(1-z*z),v=.82+.2*Math.random()
  const seed=Math.random(),burn=Math.random()
  let x=Math.cos(a)*r*v,y=Math.sin(a)*r*v,d=z*v,hue=palette[col]
  if(j%8===0)hue=palette[3]
  if(kind==='heart'){
   const b=2*pi*q
   x=Math.sin(b)**3
   y=(13*Math.cos(b)-5*Math.cos(2*b)-2*Math.cos(3*b)-Math.cos(4*b)+2)/16
   x+=.048*(burn-.5);y+=.05*(seed-.5);d*=.07
  }else if(kind==='ring'||kind==='crown'){
   const b=2*pi*q
   const outer=j%3!==0
   const f=(outer?.985:.63)+seed*.04
   x=f*Math.cos(b);y=.76*f*Math.sin(b)+.24*x;d=.4*f*Math.sin(b)
   if(!outer)hue=palette[3]
   if(kind==='crown'&&outer){x*=1+.17*Math.sin(b*9);y*=1+.17*Math.sin(b*9)}
  }else if(kind==='palm'){
   const b=(j%11)*2*pi/11+.055*(burn-.5)
   x=Math.cos(b)*v;y=Math.sin(b)*v;d*=.3
  }else if(kind==='willow'){
   y=y*.72+.26;x*=1.04
  }else if(j%4===1){x*=.52;y*=.52;d*=.52;hue=palette[3]}
  for(let k=0;k<32;k++){
   velocity.push(x,y,d);tint.push(...hue);star.push(seed,burn,j===0?1:0);lag.push(k/32)
  }
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(velocity.length),3))
 for(const [name,values] of Object.entries({velocity,tint,star,lag}))geo.setAttribute(name,new T.Float32BufferAttribute(values,name==='lag'?1:3))
 const u={age:{value:0},center:{value:new T.Vector2()},aspect:{value:1},strength:{value:1},radius:{value:1},density:{value:1},willow:{value:kind==='willow'?1:0}}
 const burst=new T.Points(geo,new T.ShaderMaterial({uniforms:u,vertexShader:sparkVertex,fragmentShader:sparkFragment,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 burst.frustumCulled=false;finale.add(burst)
 return {burst,u,cycle:-100,col,scale,offset}
})
function fireworks(t,travel){
 uniforms.pixelWidth.value=gl.width;uniforms.pixelHeight.value=gl.height
 const intensity=ease(.818,.925,travel)
 finale.visible=intensity>0
 uniforms.festive.value=0
 for(let k=0;k<2;k++){shellLights[k].intensity=0;uniforms.cloudBursts.value[k].z=0}
 if(!finale.visible){showStart=null;return}
 if(showStart===null)showStart=t
 const elapsed=t-showStart+.38
 shells.forEach(({burst,u,col,scale,offset},j)=>{
  const tick=elapsed-offset,cycle=Math.floor((tick+.91)/6.55),age=tick-cycle*6.55
  burst.visible=age<2.91
  if(!burst.visible)return
  const side=(j+cycle+20)%2
  if(shells[j].cycle!==cycle){
   shells[j].cycle=cycle
   const frac=.205+.106*Math.random()
   u.center.value.set(side?1-frac:frac,.19+.066*Math.random())
   u.radius.value=scale*(.91+.17*Math.random())*Math.min(1,camera.aspect*1.34)
  }
  u.age.value=age;u.aspect.value=camera.aspect;u.strength.value=.96*intensity;u.density.value=renderer.getPixelRatio()
  const flash=age<0?0:Math.min(1,age*32)*(.53*Math.exp(-age*6.2)+.59*Math.exp(-age*1.83))*intensity
  if(flash>uniforms.cloudBursts.value[side].z){
   const light=shellLights[side]
   light.position.copy(palace.position).add(new V(side?56:-56,56,28).applyQuaternion(camera.quaternion))
   light.color.setRGB(...palette[col]);light.intensity=flash*3.55
   uniforms.cloudBursts.value[side].set(u.center.value.x,u.center.value.y,flash,u.radius.value)
   uniforms.burstColors.value[side].set(...palette[col])
  }
  if(flash>uniforms.festive.value){
   uniforms.festive.value=flash
   uniforms.flareX.value=u.center.value.x
   uniforms.flareTint.value.set(...palette[col])
  }
 })
}

const paths=new Map()
function passage(mobile,station,travel,t){
 const spacing=mobile?15:26
 const slide=station*spacing
 const start=seaward(3*spacing,0,14)
 if(!paths.has(spacing))paths.set(spacing,new T.CatmullRomCurve3([start,seaward(4.13*spacing,-9,10),new V(-164,11,-21),new V(-181,9,53),new V(-149,15,121),new V(-106,8,155),new V(-54,10,191),new V(-14,7,208),new V(31,13,185),new V(22,10,172),new V(-34,12,165)]))
 const path=paths.get(spacing)
 const eye=path.getPoint(travel).addScaledVector(along,slide-3*spacing)
 quayside.visible=travel<.25
 screens.forEach((screen,j)=>{
  const k=j-station,n=Math.min(1,Math.abs(k))
  const offset=mobile?.3:Math.min(29,13.55*camera.aspect)
  screen.position.copy(seaward(j*spacing+offset,(mobile?32:43)+n*n*5,0))
  screen.scale.setScalar((mobile?Math.min(.95,camera.aspect*1.2):1)*(1-.37*n*n))
  screen.rotation.y=rot+(mobile?0:-.32)+.17*Math.max(-1,Math.min(1,k))
  screen.visible=n<.99
  screen.position.y-=ease(.57,.97,n)*21
  screen.position.y-=ease(.04,.16,travel)*23
 })
 cutter.visible=travel>.17
 const boatPosition=new V(-79,0,75)
 cutter.scale.setScalar(1.35);cutter.position.copy(boatPosition)
 cutter.position.y=.04+.14*Math.sin(t*1.39)
 cutter.rotation.set(.029*Math.sin(t*1.16),-1.21,.049*Math.sin(t*.95))
 return eye
}

const orbit=new T.CatmullRomCurve3([[-49,14,-72],[-70,9,-48],[-74,15,-12],[-54,25,25],[-28,18,61],[18,8,77],[58,15,41],[65,27,-9],[27,41,-54],[-21,32,-84],[-53,15,-64],[-69,10,2],[-38,13,110]].map(a=>new V(...a)))
const route=new T.CatmullRomCurve3([[-34,11,129],[-30,5,99],[-28,2.15,79],[-23,3.6,54],[-20,16,30],[-9,30,15],[-6.7,35.5,4],[-8,36,-5],[-19,32,-19],[-33,24,-39],[-49,14,-72]].map(p=>new V(...p)))
const ease=(a,b,t)=>{let u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)}
// The title and headland share the opening camera's world transform.
const headland=new T.Group(),type=new T.Group()
scene.add(headland);headland.add(type)
// Mesh lettering. Each contour is cut and bevelled, including the counters of A and R.
const glyphs=[]
function contour(points,isHole=false){
 const s=isHole?new T.Path():new T.Shape()
 points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s
}
function capital(l){
 if(l==='M')return contour([[0,0],[0,1],[.265,1],[.5,.373],[.735,1],[1,1],[1,0],[.804,0],[.804,.706],[.57,0],[.43,0],[.196,.706],[.196,0]])
 if(l==='A'){
 const a=contour([[0,0],[.365,1],[.635,1],[1,0],[.77,0],[.701,.21],[.299,.21],[.23,0]])
 a.holes.push(contour([[.359,.395],[.641,.395],[.5,.806]],true));return a
 }
 if(l==='R'){
 const r=new T.Shape();r.moveTo(0,0);r.lineTo(0,1);r.lineTo(.51,1)
 r.bezierCurveTo(1.04,1,1.07,.49,.714,.396);r.lineTo(1,0);r.lineTo(.737,0);r.lineTo(.486,.36);r.lineTo(.232,.36);r.lineTo(.232,0);r.closePath()
 const hole=new T.Path();hole.moveTo(.232,.54);hole.lineTo(.5,.54);hole.bezierCurveTo(.772,.54,.772,.82,.5,.82);hole.lineTo(.232,.82);hole.closePath();r.holes.push(hole);return r
 }
 if(l==='I')return contour([[.37,0],[.37,1],[.63,1],[.63,0]])
 return contour([[0,0],[0,1],[.22,1],[.22,.61],[.78,.61],[.78,1],[1,1],[1,0],[.78,0],[.78,.411],[.22,.411],[.22,0]])
}
const face=new T.ShaderMaterial({vertexShader:`varying vec2 pos;void main(){pos=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 pos;void main(){float f=smoothstep(-.49,.51,pos.y);vec3 ivory=mix(vec3(.63,.69,.79),vec3(1.,.973,.885),f);ivory+=.038*sin(6.*pos.x+4.*pos.y);gl_FragColor=vec4(ivory,1.);}`}),sideMat=mat(0x62708b,.4,.48)
for(const l of 'MARIAH'){
 const geometry=new T.ExtrudeGeometry(capital(l),{depth:.115,bevelThickness:.007,bevelSize:.007,bevelSegments:3,curveSegments:20})
 geometry.translate(-.5,-.5,-.0575)
 glyphs.push(add(geometry,[face,sideMat],0,0,0,type))
}


const foreground=new T.Group();headland.add(foreground)
const grassPos=[],grassUV=[],grassTint=[]
function blade(x,y,z,dx,dy,k,r){
 grassPos.push(x,y,z);grassUV.push(dx,dy,k);grassTint.push(r)
}
for(let j=0;j<21000;j++){
 const x=rand()*1.52-.26,z=rand(),v=.747+.045*Math.sin(x*12.3+.4)+.033*Math.cos(x*21.5)+z*.42
 const ht=(.021+rand()*.06)*(1+z*.77),w=.00031+rand()*.0008
 const l=.27+.73*rand(),wind=(rand()-.33)*.024
 function node(k,edge){blade(x,v,z,edge*w*(1-k)+wind*k*k,-ht*k,k,l)}
 for(let i=0;i<3;i++){
  const a=i/3,b=(i+1)/3
  node(a,-1);node(a,1);node(b,-1)
  if(i<2){node(a,1);node(b,1);node(b,-1)}
 }
}

const meadow=new T.BufferGeometry()
meadow.setAttribute('position',new T.Float32BufferAttribute(grassPos,3))
meadow.setAttribute('shape',new T.Float32BufferAttribute(grassUV,3))
meadow.setAttribute('tone',new T.Float32BufferAttribute(grassTint,1))
const startFrustum=new T.Vector4(),opacity={value:1}
const grass=add(meadow,new T.ShaderMaterial({uniforms:{tm:clock,frame:{value:startFrustum},opacity},transparent:true,side:T.DoubleSide,
 vertexShader:`uniform float tm;uniform vec4 frame;attribute vec3 shape;attribute float tone;varying vec3 shade;
 void main(){
 float z=position.z;float d=29.-z*17.;
 vec2 st=position.xy+shape.xy;
 st.x+=shape.z*shape.z*(.008*sin(tm*1.8+position.x*23.+z*5.)+.004*cos(tm*3.+position.x*48.));
 float l=tone*(1.-smoothstep(.0,.49,z))*(.25+.75*shape.z);
 shade=mix(vec3(.012,.024,.046),vec3(.53,.65,.50),l);
 shade+=vec3(.18,.025,.027)*pow(.5+.5*sin(position.x*14.),7.)*l;
 vec3 v=vec3((st.x-frame.x)*frame.z,(frame.y-st.y)*frame.w,-1.)*d;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
 }`,fragmentShader:'uniform float opacity;varying vec3 shade;void main(){gl_FragColor=vec4(shade,opacity);}' }),0,0,0,foreground)
grass.frustumCulled=false;grass.renderOrder=4
// Scarlet coastal blooms on the nearer ridge.
const poppy=new T.BufferGeometry(),bud=[],petalColors=[]
for(let k=0;k<5;k++){
 const angle=k*1.2566
 function petalPoint(u,v){
  let x=u*.64*Math.sin(v*2.5),y=.06+v*.99-.15*u*u*v
  bud.push(x*Math.cos(angle)-y*Math.sin(angle),x*Math.sin(angle)+y*Math.cos(angle),.32*v*v+.21*u*u+.09*Math.sin(5*u+k)*v)
  petalColors.push(.09+v*.91,.055+.33*v*v,.09+.33*v)
 }
 for(let i=0;i<6;i++)for(let j=0;j<3;j++){
  const u=i/3-1,v=j/3,a=u+1/3,b=v+1/3
  petalPoint(u,v);petalPoint(a,v);petalPoint(a,b);petalPoint(u,v);petalPoint(a,b);petalPoint(u,b)
 }
}
poppy.setAttribute('position',new T.Float32BufferAttribute(bud,3))
poppy.setAttribute('color',new T.Float32BufferAttribute(petalColors,3))
const petals=new T.InstancedMesh(poppy,new T.MeshBasicMaterial({vertexColors:true,transparent:true,fog:false,side:T.DoubleSide}),370)

petals.frustumCulled=false;petals.renderOrder=5;foreground.add(petals)
const flowerData=[]
for(let i=0;i<370;i++){
 const x=(i<222?.87:.09)+(rand()+rand()+rand()-1.5)*.108
 const y=.712+.05*Math.sin(x*12.3+.4)+.033*Math.cos(x*21.5)+rand()*.18-.053*rand()
 flowerData.push([x,y,12+rand()*12,rand()**2*.009+.002,rand()*6])
 petals.setColorAt(i,new T.Color([0xffaa9a,0xcd7069,0xfad19c,0xaf4b70][i%4]))
}
let lastAspect=-1
function placeOpening(w,h,p,t){
 headland.visible=p<.185
 if(!headland.visible)return
 const a=w/h,mobile=a<.96,fx=mobile?.64:.545,fy=mobile?.31:.286
 const H=2*Math.tan((mobile?57:46)*pi/360),W=H*a
 if(a!==lastAspect){
  lastAspect=a
  headland.position.set(-34,11,129)
  const temp=new T.PerspectiveCamera()
  temp.position.copy(headland.position);temp.lookAt(0,35,0)
  headland.quaternion.copy(temp.quaternion)
  startFrustum.set(fx,fy,W,H)
  glyphs.forEach((o,i)=>{
   const d=35
   o.position.set((.116+i*.154-fx)*W*d,(fy-(mobile?.615:.62))*H*d,-d)
   o.scale.set(.119*W*d,Math.min(.235*H,.136*W)*d,Math.min(.19*H,.14*W)*d)
  })
 }
 opacity.value=1-ease(.085,.126,p)
 petals.material.opacity=opacity.value
 if(opacity.value>.01){
 flowerData.forEach(([x,y,d,s,b],i)=>{
 dummy.position.set((x-fx+.006*Math.sin(b+t*1.8))*W*d,(fy-y+.005*Math.cos(b+t))*H*d,-d)
 dummy.rotation.set(.6*Math.sin(b+t*.8),.84*Math.cos(b+t*.63),b);dummy.scale.setScalar(s*d);dummy.updateMatrix();petals.setMatrixAt(i,dummy.matrix)
 })
 petals.instanceMatrix.needsUpdate=true
 }
}
const leaves=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({side:T.DoubleSide,fog:false}),105)
leaves.frustumCulled=false;scene.add(leaves)
const seeds=Array.from({length:105},()=>[rand(),rand(),rand(),rand()])
function drift(t){
 seeds.forEach(([u,v,z,r],i)=>{
 const d=7+z*42,s=.009+r*r*.045
 dummy.position.set((((u+t*.014)%1)-.5)*d*2.6, (.5-((v+t*(.019+.013*r))%1))*d*1.55,-d)
 dummy.position.applyQuaternion(camera.quaternion).add(camera.position)
 dummy.rotation.set(2*t+u*8,t*1.5+z*10,r*11+t);dummy.scale.set(s*1.6,s,.009);dummy.updateMatrix();leaves.setMatrixAt(i,dummy.matrix)
 leaves.setColorAt(i,new T.Color(i%2?0xb46671:0x662752))
 })
 leaves.instanceMatrix.needsUpdate=true
}
let startCam,H,gap,approach
return {gl,dance:exhibition.dance,resize(w,h){
 const mobile=w/h<.96
 startCam=new T.PerspectiveCamera()
 startCam.position.set(-34,11,129);startCam.lookAt(0,35,0)
 H=2*Math.tan((mobile?57:46)*pi/360)
 gap=new V((.501-(mobile?.64:.545))*H*w/h*35,((mobile?.31:.286)-(mobile?.615:.62))*H*35,-35).applyQuaternion(startCam.quaternion).add(startCam.position)
 approach=new T.CatmullRomCurve3([startCam.position,startCam.position.clone().lerp(gap,.48),gap,new V(-28,2.25,79),new V(-23,3.6,54),new V(-20,16,30)])

 renderer.setPixelRatio(Math.min(devicePixelRatio,1.3,Math.sqrt(1440000/(w*h))))
 renderer.setSize(w,h,false);camera.aspect=w/h;uniforms.lightDir.value.set(w/h<.96?.316:.457,w/h<.96?.31:.24,-.867).normalize()
},render(w,h,p,t,mx,my,travel,station){
 const mobile=w/h<.96
 clock.value=t
 const start=1-ease(0,.34,p),end=ease(.7,.985,p),close=ease(.39,.61,p)*(1-ease(.68,.95,p))
 const opening=1-ease(.025,.2,p)
 const galleryEye=passage(mobile,station,travel,t)
 const openingSweep=ease(.845,1,p)
 quayside.visible=quayside.visible&&p>.838
 for(const frame of screens)frame.position.y-=23*(1-ease(.838,.978,p))
 const pt=p>=1?galleryEye:p<.4?approach.getPoint(p/.4):route.getPoint(p)
 camera.position.copy(pt)
 camera.position.y+=.095*Math.sin(t*.56)+my*.45
 camera.position.x+=mx*1.45*(1-opening*.95)
 camera.fov=mobile?57:46
 const out=ease(.01,.245,travel)
 const direction=origin.clone().addScaledVector(along,station*(mobile?15:26)).addScaledVector(ahead,90)
 direction.y=camera.position.y
 focus.set(0,35,0)
 if(p>.845)focus.lerp(direction,openingSweep*(1-out))
 focus.y+=out*(-23+7*Math.sin(travel*6.28))
 camera.lookAt(focus)
 const firstX=.5+(mobile?.14:.045)*start-(mobile?.08:.26)*end+(mobile?.07:.25)*ease(.88,1,travel)
 const low=ease(.078,.21,p)*(1-ease(.225,.445,p))
 const firstY=.5-(mobile?.19:.214)*start-(mobile?.33:.23)*end-.23*Math.sin(p*pi)*(1-close)-low*(mobile?.115:.169)+.072*Math.sin(travel*8)*end
 const aisleX=mobile?.49:.26
 const finalX=(mobile?.46:.217)+.045*Math.cos(travel*9)+ease(.85,1,travel)*(mobile?.035:.29)
 const fx=firstX*(1-openingSweep)+openingSweep*(aisleX*(1-out)+out*finalX)
 const fy=firstY*(1-openingSweep)+openingSweep*((mobile?.273:.34)*(1-out)+out*((mobile?.365:.468)+Math.sin(travel*8)*.052))
 camera.fov=(mobile?57:46)+openingSweep*out*(mobile?7:11)
 const pass=ease(.015,.13,p)*(1-ease(.13,.215,p))
 camera.setViewOffset(w,h,(.5-fx)*w,(.5-fy)*h,w,h)
 if(p<.205){
  const pathDir=gap.clone().sub(startCam.position).normalize()
  const drive=new T.PerspectiveCamera()
  drive.position.copy(camera.position);drive.lookAt(camera.position.clone().add(pathDir))
  const k=ease(0,.095,p)*(1-ease(.095,.205,p))
  camera.quaternion.slerp(drive.quaternion,k)
  camera.setViewOffset(w,h,(.5-fx)*w*(1-k),(.5-fy)*h*(1-k),w,h)
 }
 camera.rotateZ(.024*Math.sin(p*2*pi)*Math.sin(p*pi))
 camera.updateMatrixWorld(true);exhibition.fly(t,p,w,h,fx,fy);placeOpening(w,h,p,t);drift(t);soar(t);breeze(t);fireworks(t,travel);sky.position.copy(camera.position)
 axis.set(Math.cos(t*.29+2.5),-.045,Math.sin(t*.29+2.5)).normalize()
 beam.position.copy(tower.position).addScaledVector(axis,34.5)
 beam.quaternion.setFromUnitVectors(up,axis)
 const sweep=Math.max(0,axis.dot(camera.position.clone().sub(focus).normalize()))
 beacon.scale.setScalar(13+10*Math.pow(sweep,12))
 beacon.material.opacity=.72+.24*sweep
 renderer.render(scene,camera)
}}
}
