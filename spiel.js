class Plat{
constructor(){this.insetL=0;this.insetR=0;}
}
class M4{
constructor(){}
static sin(a){return Math.sin(a);}

static cos(a){return Math.cos(a);}

static sqrt(a){return Math.sqrt(a);}

static clamp(x,a,b){return ((x<a)?a:((x>b)?b:x));}

static mix(a,b,t){return (a+(((b-a))*t));}

static smooth(a,b,x){let t=M4.clamp((((x-a))/((b-a))),0,1);return ((t*t)*((3-(2*t))));}

static wrap(a){while((a>3.1415927)){(a-=6.2831855);}while((a<(-3.1415927))){(a+=6.2831855);}return a;}

static id(m){for(let i=0;(i<16);i++){(m[i]=(((i%5)===0)?1:0));}}

static mul(o,a,b){for(let c=0;(c<4);c++){for(let r=0;(r<4);r++){(o[(Math.imul(c,4)+r|0)]=((((a[r]*b[Math.imul(c,4)])+(a[(4+r|0)]*b[(Math.imul(c,4)+1|0)]))+(a[(8+r|0)]*b[(Math.imul(c,4)+2|0)]))+(a[(12+r|0)]*b[(Math.imul(c,4)+3|0)])));}}}

static persp(m,fovY,asp,n,f){let t=(1/Math.tan((fovY/2)));for(let i=0;(i<16);i++){(m[i]=0);}(m[0]=(t/asp));(m[5]=t);(m[10]=(((f+n))/((n-f))));(m[11]=(-1));(m[14]=(((2*f)*n)/((n-f))));}

static ortho(m,r,t,n,f){for(let i=0;(i<16);i++){(m[i]=0);}(m[0]=(1/r));(m[5]=(1/t));(m[10]=((-2)/((f-n))));(m[14]=((-((f+n)))/((f-n))));(m[15]=1);}

static look(m,ex,ey,ez,dx,dy,dz,roll){let ux=0;let uy=1;let uz=0;if((Math.abs(dy)>0.999)){{(uy=0);(uz=1);}
}let rx=((dy*uz)-(dz*uy));let ry=((dz*ux)-(dx*uz));let rz=((dx*uy)-(dy*ux));let l=(1/M4.sqrt((((rx*rx)+(ry*ry))+(rz*rz))));(rx*=l);(ry*=l);(rz*=l);(ux=((ry*dz)-(rz*dy)));(uy=((rz*dx)-(rx*dz)));(uz=((rx*dy)-(ry*dx)));if((roll!==0)){{let c=M4.cos(roll);let s=M4.sin(roll);let a=((rx*c)+(ux*s));let b=((ry*c)+(uy*s));let d=((rz*c)+(uz*s));(ux=((ux*c)-(rx*s)));(uy=((uy*c)-(ry*s)));(uz=((uz*c)-(rz*s)));(rx=a);(ry=b);(rz=d);}
}(m[0]=rx);(m[4]=ry);(m[8]=rz);(m[1]=ux);(m[5]=uy);(m[9]=uz);(m[2]=(-dx));(m[6]=(-dy));(m[10]=(-dz));(m[3]=(m[7]=(m[11]=0)));(m[15]=1);(m[12]=(-((((rx*ex)+(ry*ey))+(rz*ez)))));(m[13]=(-((((ux*ex)+(uy*ey))+(uz*ez)))));(m[14]=(((dx*ex)+(dy*ey))+(dz*ez)));}

static model(m,x,y,z,yaw,pitch,roll,s){let cy=M4.cos(yaw);let sy=M4.sin(yaw);let cx=M4.cos(pitch);let sx=M4.sin(pitch);let cz=M4.cos(roll);let sz=M4.sin(roll);(m[0]=((((cy*cz)+((sy*sx)*sz)))*s));(m[1]=((cx*sz)*s));(m[2]=(((((-sy)*cz)+((cy*sx)*sz)))*s));(m[3]=0);(m[4]=(((((-cy)*sz)+((sy*sx)*cz)))*s));(m[5]=((cx*cz)*s));(m[6]=((((sy*sz)+((cy*sx)*cz)))*s));(m[7]=0);(m[8]=((sy*cx)*s));(m[9]=((-sx)*s));(m[10]=((cy*cx)*s));(m[11]=0);(m[12]=x);(m[13]=y);(m[14]=z);(m[15]=1);}

static frustum(p,m){for(let i=0;(i<6);i++){{let a=(i/2|0);let s=(((i%2)===0)?1:(-1));for(let k=0;(k<4);k++){(p[(Math.imul(i,4)+k|0)]=(m[(Math.imul(k,4)+3|0)]+(s*m[(Math.imul(k,4)+a|0)])));}let l=(1/M4.sqrt((((p[Math.imul(i,4)]*p[Math.imul(i,4)])+(p[(Math.imul(i,4)+1|0)]*p[(Math.imul(i,4)+1|0)]))+(p[(Math.imul(i,4)+2|0)]*p[(Math.imul(i,4)+2|0)]))));for(let k=0;(k<4);k++){(p[(Math.imul(i,4)+k|0)]*=l);}}
}}

static sphere(p,x,y,z,r){for(let i=0;(i<5);i++){if((((((p[Math.imul(i,4)]*x)+(p[(Math.imul(i,4)+1|0)]*y))+(p[(Math.imul(i,4)+2|0)]*z))+p[(Math.imul(i,4)+3|0)])<(-r))){return false;}}return true;}

static hash(x,y,s){let h=((Math.imul(x,374761393)+Math.imul(y,668265263)|0)+Math.imul(s,1274126177)|0);(h=Math.imul(((h^((h>>>13|0)))),1274126177));return (((h^((h>>>16|0))))&2147483647);}

static rnd(x,y,s){return (((M4.hash(x,y,s)%100003))/100003);}

static noise(x,y,s){let xi=(Math.floor(x)|0);let yi=(Math.floor(y)|0);let fx=(x-xi);let fy=(y-yi);(fx=((fx*fx)*((3-(2*fx)))));(fy=((fy*fy)*((3-(2*fy)))));return M4.mix(M4.mix(M4.rnd(xi,yi,s),M4.rnd((xi+1|0),yi,s),fx),M4.mix(M4.rnd(xi,(yi+1|0),s),M4.rnd((xi+1|0),(yi+1|0),s),fx),fy);}

static fbm(x,y,oct,s){let a=0.5;let r=0;let n=0;for(let i=0;(i<oct);i++){{(r+=(a*M4.noise(x,y,(s+Math.imul(i,17)|0))));(n+=a);(a*=0.5);(x*=2.03);(y*=2.03);}
}return (r/n);}

}
class Ic{
constructor(){}
}
class Sh{
constructor(defs,vs,fs){this.id=0;this.loc=new HashMap();let h=(("#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;\n"+defs)+"uniform mat4 uVP;uniform mat4 uSV;uniform vec3 uEye,uSun,uSunC,uUp,uDn,uFogC,uFogS;uniform vec4 uFog;uniform float uT,uSnow,uExp,uShOn;uniform vec3 uWind;uniform sampler2D uNoise;uniform sampler2DShadow uShT;\nvec3 dec(vec3 c){return c*c;}\n");(this.id=GL.glCreateProgram());let a=Sh.sh(35633,(h+vs));let b=Sh.sh(35632,(((h+"out vec4 o;\n")+"float shadow(vec3 P,vec3 N){if(uShOn<.5)return 1.;vec4 q=uSV*vec4(P+N*.25,1.);vec3 s=q.xyz*.5+.5;vec2 e=abs(q.xy);if(max(e.x,e.y)>.99)return 1.;s.z-=.0012;float t=1./2048.;float r=texture(uShT,s)*2.+texture(uShT,s+vec3(t*1.1,t*.4,0))+texture(uShT,s+vec3(-t*.4,t*1.1,0))+texture(uShT,s+vec3(-t*1.1,-t*.4,0))+texture(uShT,s+vec3(t*.4,-t*1.1,0));return mix(r/6.,1.,smoothstep(.85,.99,max(e.x,e.y)));}\nvec3 fogc(vec3 d){float s=max(dot(d,uSun),0.);return mix(uFogC,uFogS,pow(s,5.)*.75+pow(s,1.5)*.2);}\nvec3 fin(vec3 c,vec3 P){vec3 v=P-uEye;float d=length(v);v/=d;float f=1.-exp(-d*uFog.x-pow(d*uFog.x*.8,2.));float m=uFog.y*exp(-max(P.y-uFog.z,0.)*uFog.w);f=1.-(1.-f)*exp(-d*m);c=mix(c,fogc(v),clamp(f,0.,1.));return c;}\nvec4 tone(vec3 c){c*=uExp;c=c*(1.+c*.12)/(1.+c*.55);c=sqrt(max(c,0.));c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.42);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.10);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;return vec4(c,1.);}\nvec3 amb(vec3 N){return mix(uDn,uUp,N.y*.5+.5);}\n")+fs));GL.glAttachShader(this.id,a);GL.glAttachShader(this.id,b);GL.glLinkProgram(this.id);let r=new Int32Array(1);GL.glGetProgramiv(this.id,35714,r,0);if((r[0]===0)){throw new RuntimeException(("Link: "+GL.glGetProgramInfoLog(this.id)));}GL.glDeleteShader(a);GL.glDeleteShader(b);}
static sh(t,s){if((Sh.DUMP!==null)){Sh.DUMP.add(((((t===35633)?"v":"f"))+s));}let i=GL.glCreateShader(t);GL.glShaderSource(i,s);GL.glCompileShader(i);let r=new Int32Array(1);GL.glGetShaderiv(i,35713,r,0);if((r[0]===0)){throw new RuntimeException(((("Shader: "+GL.glGetShaderInfoLog(i))+"\n")+s));}return i;}

u(n){let l=this.loc.get(n);if((l===null)){{(l=GL.glGetUniformLocation(this.id,n));this.loc.put(n,l);}
}return l;}

f$Sf(n,a){GL.glUniform1f(this.u(n),a);}

f$Sff(n,a,b){GL.glUniform2f(this.u(n),a,b);}

f$Sfff(n,a,b,c){GL.glUniform3f(this.u(n),a,b,c);}

v(n,a){GL.glUniform3f(this.u(n),a[0],a[1],a[2]);}

f$Sffff(n,a,b,c,d){GL.glUniform4f(this.u(n),a,b,c,d);}

i(n,a){GL.glUniform1i(this.u(n),a);}

m(n,a){GL.glUniformMatrix4fv(this.u(n),1,false,a,0);}

}
class Lvl{
constructor(){this.name=null;this.sub=null;this.amb=null;this.seed=0;this.az=0;this.el=0;this.sun=null;this.up=null;this.dn=null;this.fogC=null;this.fogS=null;this.top=null;this.fog=0;this.mist=0;this.mistY=0;this.mistF=0;this.cloud=0;this.star=0;this.snow=0;this.exp=1;this.mtnFog=0;this.mtnMist=0;this.hill=0;this.tilt=0;this.rise=0;this.lake=false;this.gA=null;this.gB=null;this.soil=null;this.grass=0;this.flowers=0;this.rocks=0;this.forest=0;this.trees=null;this.leaf=null;this.wind=0;this.part=0;this.stands=null;}
static c(a,b,d){return Float32Array.of(a,b,d);}

}
class Spec{
constructor(id,mesh,name,plural,art,legal,pts,kgA,kgB,rb,rn,rh,walk,run,shy,call,trophy){this.id=0;this.mesh=null;this.name=null;this.plural=null;this.art=null;this.legal=false;this.bird=false;this.pts=0;this.kgA=0;this.kgB=0;this.rb=0;this.rn=0;this.rh=0;this.walk=0;this.run=0;this.shy=0;this.call=null;this.trophy=null;(this.id=id);(this.mesh=mesh);(this.name=name);(this.plural=plural);(this.art=art);(this.legal=legal);(this.pts=pts);(this.kgA=kgA);(this.kgB=kgB);(this.rb=rb);(this.rn=rn);(this.rh=rh);(this.walk=walk);(this.run=run);(this.shy=shy);(this.call=call);(this.trophy=trophy);(this.bird=(((id===1)||(id===11))||(id===18)));}
den(){return ((this.art==="d")?"den":((this.art==="e")?"die":"das"));}

der(){return ((this.art==="d")?"der":((this.art==="e")?"die":"das"));}

}
class Miss{
constructor(){this.title=null;this.text=null;this.done=null;this.lvl=0;this.pay=0;this.ammo=6;this.time=0;this.minDist=0;this.stand=0;this.ids=null;this.cnt=null;this.blatt=false;this.drive=false;this.noProt=true;this.who=20;}
static m(lvl,title,pay,ammo,idCnt,text,done){let q=new Miss();(q.lvl=lvl);(q.title=title);(q.pay=pay);(q.ammo=ammo);(q.ids=new Int32Array((idCnt.length/2|0)));(q.cnt=new Int32Array((idCnt.length/2|0)));for(let i=0;(i<q.ids.length);i++){{(q.ids[i]=idCnt[Math.imul(i,2)]);(q.cnt[i]=idCnt[(Math.imul(i,2)+1|0)]);}
}(q.text=text);(q.done=done);return q;}

dist(d){(this.minDist=d);return this;}

secs(s){(this.time=s);return this;}

blatt$(){(this.blatt=true);return this;}

drive$(){(this.drive=true);return this;}

who$i(w){(this.who=w);return this;}

st(s){(this.stand=s);return this;}

static a(x){return x;}

}
class Save{
constructor(p){this.coins=100;this.points=0;this.rifle=0;this.scope=0;this.rifles=1;this.items=0;this.diff=1;this.quality=2;this.gnomes=0;this.shots=0;this.hits=0;this.sleigh=0;this.snd=true;this.lefty=false;this.vib=true;this.tut=false;this.sens=1;this.stars=new Int32Array(Miss.ALL.length);this.kills=new Int32Array(20);this.best=new Int32Array(5);this.dist=new Int32Array(20);this.weight=new Int32Array(20);this.medal=new Int32Array(20);this.range=0;this.p=null;(this.p=p);try{this.read(p.loadSave());}
catch(e){}
}
read(s){if((s===null)){return;}for(let l of $split(s,"\n")){{let i=l.indexOf(String.fromCharCode(61));if((i<0)){continue;}let k=l.substring(0,i);let v=l.substring((i+1|0));if((k==="coins")){(this.coins=Save.in(v));}else{if((k==="points")){(this.points=Save.in(v));}else{if((k==="rifle")){(this.rifle=Math.min(3,Save.in(v)));}else{if((k==="scope")){(this.scope=Math.min(2,Save.in(v)));}else{if((k==="rifles")){(this.rifles=(Save.in(v)|1));}else{if((k==="items")){(this.items=Save.in(v));}else{if((k==="diff")){(this.diff=Math.min(2,Save.in(v)));}else{if((k==="quality")){(this.quality=Math.min(2,Save.in(v)));}else{if((k==="gnomes")){(this.gnomes=Save.in(v));}else{if((k==="shots")){(this.shots=Save.in(v));}else{if((k==="hits")){(this.hits=Save.in(v));}else{if((k==="sleigh")){(this.sleigh=Save.in(v));}else{if((k==="range")){(this.range=Save.in(v));}else{if((k==="snd")){(this.snd=(v==="1"));}else{if((k==="lefty")){(this.lefty=(v==="1"));}else{if((k==="vib")){(this.vib=(v==="1"));}else{if((k==="tut")){(this.tut=(v==="1"));}else{if((k==="sens")){(this.sens=M4.clamp($parseFloat(v),0.3,2.5));}else{if((k==="stars")){Save.arr(v,this.stars);}else{if((k==="kills")){Save.arr(v,this.kills);}else{if((k==="best")){Save.arr(v,this.best);}else{if((k==="dist")){Save.arr(v,this.dist);}else{if((k==="weight")){Save.arr(v,this.weight);}else{if((k==="medal")){Save.arr(v,this.medal);}}}}}}}}}}}}}}}}}}}}}}}}}
}}

static in(s){return Math.max(0,$parseInt(s.trim()));}

static arr(s,a){let q=$split(s,",");for(let i=0;((i<a.length)&&(i<q.length));i++){if((q[i].length>0)){(a[i]=Save.in(q[i]));}}}

static st(a){let b=new StringBuilder();for(let i=0;(i<a.length);i++){b.append(((i>0)?",":"")).append(a[i]);}return b.toString();}

write(){this.p.storeSave((((((((((((((((((((((((((((((((((((((((((((((((("coins="+this.coins)+"\npoints=")+this.points)+"\nrifle=")+this.rifle)+"\nscope=")+this.scope)+"\nrifles=")+this.rifles)+"\nitems=")+this.items)+"\ndiff=")+this.diff)+"\nquality=")+this.quality)+"\ngnomes=")+this.gnomes)+"\nshots=")+this.shots)+"\nhits=")+this.hits)+"\nsleigh=")+this.sleigh)+"\nrange=")+this.range)+"\nsnd=")+((this.snd?1:0)))+"\nlefty=")+((this.lefty?1:0)))+"\nvib=")+((this.vib?1:0)))+"\ntut=")+((this.tut?1:0)))+"\nsens=")+this.sens)+"\nstars=")+Save.st(this.stars))+"\nkills=")+Save.st(this.kills))+"\nbest=")+Save.st(this.best))+"\ndist=")+Save.st(this.dist))+"\nweight=")+Save.st(this.weight))+"\nmedal=")+Save.st(this.medal))+"\n"));}

has(i){return (((this.items&i))!==0);}

totalStars(){let n=0;for(let s of this.stars){(n=(n+$bitCount(s))|0);}return n;}

open(m){if((m<2)){return true;}let d=0;for(let i=0;(i<m);i++){if((this.stars[i]===0)){d++;}}return (d<2);}

reset(){let a=this.snd;let b=this.lefty;let c=this.vib;let s=this.sens;let q=this.quality;let d=this.diff;(this.coins=100);(this.points=(this.rifle=(this.scope=(this.items=(this.gnomes=(this.shots=(this.hits=(this.sleigh=(this.range=0)))))))));(this.rifles=1);(this.tut=false);for(let x of [this.stars,this.kills,this.best,this.dist,this.weight,this.medal]){Arrays.fill(x,0);}(this.snd=a);(this.lefty=b);(this.vib=c);(this.sens=s);(this.quality=q);(this.diff=d);this.write();}

rank(){let r=0;for(let i=0;(i<Save.RP.length);i++){if((this.points>=Save.RP[i])){(r=i);}}return r;}

}
class Mesh{
constructor(raw){this.nv=0;this.ni=0;this.nb=0;this.stride=0;this.parent=null;this.joint=null;this.muzzle=new Float32Array(3);this.minY=1000000000;this.maxY=(-1000000000);this.radius=0;this.data=null;this.vOff=0;this.iOff=0;this.vbo=0;this.ibo=0;(this.data=Mesh.buf(raw));(this.nv=this.data.getInt());(this.ni=this.data.getInt());(this.nb=this.data.getInt());(this.stride=((this.nb>0)?28:20));(this.parent=new Int32Array(this.nb));(this.joint=new Float32Array(Math.imul(this.nb,3)));for(let i=0;(i<this.nb);i++){{(this.parent[i]=this.data.getInt());for(let k=0;(k<3);k++){(this.joint[(Math.imul(i,3)+k|0)]=this.data.getFloat());}}
}(this.vOff=this.data.position());(this.iOff=(this.vOff+Math.imul(this.nv,this.stride)|0));let mz=(-1000000000);for(let i=0;(i<this.nv);i++){{let o=(this.vOff+Math.imul(i,this.stride)|0);let x=this.data.getFloat(o);let y=this.data.getFloat((o+4|0));let z=this.data.getFloat((o+8|0));(this.minY=Math.min(this.minY,y));(this.maxY=Math.max(this.maxY,y));(this.radius=Math.max(this.radius,M4.sqrt((((x*x)+(y*y))+(z*z)))));if(((((this.nb>0)&&(this.data.get((o+20|0))===4))&&(z>mz))&&(Math.abs(x)<0.05))){{(mz=z);(this.muzzle[0]=0);(this.muzzle[1]=y);(this.muzzle[2]=z);}
}}
}}
static buf(b){let d=ByteBuffer.allocateDirect(b.length).order(ByteOrder.LITTLE_ENDIAN);d.put(b);d.position(0);return d;}

upload(){let b=new Int32Array(2);GL.glGenBuffers(2,b,0);(this.vbo=b[0]);(this.ibo=b[1]);this.data.position(this.vOff);GL.glBindBuffer(34962,this.vbo);GL.glBufferData(34962,Math.imul(this.nv,this.stride),this.data,35044);this.data.position(this.iOff);GL.glBindBuffer(34963,this.ibo);GL.glBufferData(34963,Math.imul(this.ni,2),this.data,35044);}

bind(){GL.glBindBuffer(34962,this.vbo);GL.glBindBuffer(34963,this.ibo);GL.glVertexAttribPointer(0,3,5126,false,this.stride,0);GL.glVertexAttribPointer(1,4,5120,true,this.stride,12);GL.glVertexAttribPointer(2,4,5121,true,this.stride,16);GL.glEnableVertexAttribArray(0);GL.glEnableVertexAttribArray(1);GL.glEnableVertexAttribArray(2);if((this.nb>0)){{GL.glVertexAttribPointer(3,4,5121,false,this.stride,20);GL.glVertexAttribPointer(4,4,5121,true,this.stride,24);GL.glEnableVertexAttribArray(3);GL.glEnableVertexAttribArray(4);}
}else{{GL.glDisableVertexAttribArray(3);GL.glDisableVertexAttribArray(4);}
}}

}
class World$Grp{
constructor(){this.mesh=null;this.lod=null;this.lodD=0;this.maxD=0;this.sway=0.35;this.grass=false;this.shadow=true;this.far=false;this.cells=null;this.start=null;this.buf=null;this.vbo=0;this.n=0;}
}
class World{
constructor(l){this.l=null;this.h=new Float32Array(40401);this.cellY=new Float32Array(784);this.trees=new ArrayList();this.grid=new HashMap();this.sunDir=new Float32Array(3);this.standY=0;this.stand=0;this.grps=new ArrayList();this.byName=new HashMap();this.tv=null;this.ti=null;this.tvbo=0;this.tibo=0;this.tn=0;this.wvbo=0;this.wn=0;this.wv=null;this.r=null;this.hutPos=Float32Array.of((-62),158);(this.l=l);(this.r=new Random(l.seed));let a=((l.az*3.1415927)/180);let e=((l.el*3.1415927)/180);(this.sunDir[0]=(M4.sin(a)*M4.cos(e)));(this.sunDir[1]=M4.sin(e));(this.sunDir[2]=(M4.cos(a)*M4.cos(e)));for(let j=0;(j<201);j++){for(let i=0;(i<201);i++){(this.h[(Math.imul(j,201)+i|0)]=this.hraw(((i*5)-500),((j*5)-500)));}}for(let j=0;(j<28);j++){for(let i=0;(i<28);i++){(this.cellY[(Math.imul(j,28)+i|0)]=this.height(((((i+0.5))*35.714287)-500),((((j+0.5))*35.714287)-500)));}}this.plant();this.terrain();for(let g of this.grps.a){this.pack(g);}}
bowl(x,z){return M4.sqrt((((((x-0))*((x-0)))/22500)+((((z-62))*((z-62)))/19600)));}

lakeD(x,z){let dx=(((x-62))/46);let dz=(((z-28))/34);return (M4.sqrt(((dx*dx)+(dz*dz)))+(((M4.noise((x*0.06),(z*0.06),5)-0.5))*0.45));}

hraw(x,z){let s=this.l.seed;let y=(((((M4.fbm(((x/95)+40),((z/95)+40),3,s)-0.5))*2)*this.l.hill)+((((M4.fbm(((x/26)+9),((z/26)+9),2,(s+5|0))-0.5))*this.l.hill)*0.32));let b=this.bowl(x,z);(y*=(0.45+(0.55*M4.smooth(0.45,1,b))));(y+=(M4.smooth(30,250,z)*this.l.tilt));if((b>0.75)){(y+=((Math.pow((b-0.75),1.35)*this.l.rise)*((0.7+(0.6*M4.noise(((x/60)+7),(z/60),(s+9|0)))))));}let d=M4.sqrt(((x*x)+(z*z)));if((d>370)){(y-=(M4.smooth(370,500,d)*((y+40))));}for(let st of this.l.stands){{let q=M4.sqrt(((((x-st[0]))*((x-st[0])))+(((z-st[1]))*((z-st[1])))));(y+=(M4.smooth(38,6,q)*2.2));}
}if(this.l.lake){{let q=this.lakeD(x,z);(y=M4.mix(((-3.2)-(3.5*M4.smooth(1,0.3,q))),Math.max(y,(-2.4)),M4.smooth(0.92,1.45,q)));}
}return y;}

height(x,z){let fx=(((x+500))/5);let fz=(((z+500))/5);let i=(M4.clamp(fx,0,199.999)|0);let j=(M4.clamp(fz,0,199.999)|0);(fx=M4.clamp((fx-i),0,1));(fz=M4.clamp((fz-j),0,1));let a=this.h[(Math.imul(j,201)+i|0)];let b=this.h[((Math.imul(j,201)+i|0)+1|0)];let c=this.h[(Math.imul(((j+1|0)),201)+i|0)];let d=this.h[((Math.imul(((j+1|0)),201)+i|0)+1|0)];return (((fx+fz)<=1)?((a+(((b-a))*fx))+(((c-a))*fz)):((d+(((c-d))*((1-fx))))+(((b-d))*((1-fz)))));}

normal(x,z,n){let e=2.5;let a=(this.height((x-e),z)-this.height((x+e),z));let b=(this.height(x,(z-e))-this.height(x,(z+e)));let q=(1/M4.sqrt((((a*a)+(b*b))+((4*e)*e))));(n[0]=(a*q));(n[1]=((2*e)*q));(n[2]=(b*q));}

forest(x,z){let m=(M4.sqrt((((((x-0))*((x-0)))/16384)+((((z-62))*((z-62)))/14884)))+(((M4.fbm(((x/42)+3),((z/42)+3),3,(this.l.seed+31|0))-0.5))*0.85));let f=M4.smooth(0.93,1.1,m);if((M4.fbm(((x/21)+60),((z/21)+60),2,(this.l.seed+41|0))>0.74)){(f=Math.max(f,0.75));}return f;}

water(x,z){return (this.l.lake&&(this.height(x,z)<(-2.95)));}

nearStand(x,z,rad){for(let s of this.l.stands){{let dx=(x-s[0]);let dz=(z-s[1]);let d=M4.sqrt(((dx*dx)+(dz*dz)));if((d<rad)){return true;}let tx=(0-s[0]);let tz=(82-s[1]);let q=M4.sqrt(((tx*tx)+(tz*tz)));if(((d<75)&&(((((dx*tx)+(dz*tz)))/(((d*q)+0.01)))>(((d<48)?0.2:0.6))))){return true;}}
}return false;}

grp(m,lod,lodD,maxD){let g=this.byName.get(m);if((g===null)){{(g=new World$Grp());(g.mesh=m);(g.lod=lod);(g.lodD=lodD);(g.maxD=maxD);(g.cells=new Array(784).fill(null));this.byName.put(m,g);this.grps.add(g);}
}return g;}

add(g,x,y,z,s,cr,cg,cb,yaw){let c=World.cell(x,z);if((g.cells[c]===null)){(g.cells[c]=new ArrayList());}g.cells[c].add(Float32Array.of(x,y,z,s,cr,cg,cb,yaw));g.n++;}

static cell(x,z){let i=(M4.clamp((((x+500))/35.714287),0,27)|0);let j=(M4.clamp((((z+500))/35.714287),0,27)|0);return (Math.imul(j,28)+i|0);}

prop$Sffff(m,x,z,yaw,s){this.prop$Sffffff(m,x,this.height(x,z),z,yaw,s,320);}

prop$Sffffff(m,x,y,z,yaw,s,maxD){let g=this.grp(m,null,0,maxD);this.add(g,x,y,z,s,1,1,1,yaw);}

block(x,z,rad,hgt){let t=Float32Array.of(x,z,rad,hgt);this.trees.add(t);let k=World.key(x,z);let q=this.grid.get(k);if((q===null)){{(q=new ArrayList());this.grid.put(k,q);}
}q.add(t);}

static key(x,z){return ((Math.imul((((Math.floor((x/12))|0)+500|0)),1000)+(Math.floor((z/12))|0)|0)+500|0);}

obstacle(x,z,rad){let best=null;let bd=rad;for(let i=(-1);(i<=1);i++){for(let j=(-1);(j<=1);j++){{let q=this.grid.get(World.key((x+Math.imul(i,12)),(z+Math.imul(j,12))));if((q===null)){continue;}for(let t of q.a){{let d=(M4.sqrt(((((t[0]-x))*((t[0]-x)))+(((t[1]-z))*((t[1]-z)))))-t[2]);if((d<bd)){{(bd=d);(best=t);}
}}
}}
}}return best;}

ray(x0,y0,z0,x1,y1,z1,wood){let dx=(x1-x0);let dy=(y1-y0);let dz=(z1-z0);let d=M4.sqrt(((dx*dx)+(dz*dz)));let n=Math.max(1,(((d/1.5))|0));for(let i=1;(i<=n);i++){{let t=(i/n);let x=(x0+(dx*t));let y=(y0+(dy*t));let z=(z0+(dz*t));if((y<this.height(x,z))){return t;}if(wood){{let q=this.grid.get(World.key(x,z));if((q!==null)){for(let b of q.a){{let a=(b[0]-x0);let c=(b[1]-z0);let u=((((a*dx)+(c*dz)))/((d*d)));if(((u<0)||(u>t))){continue;}let ex=((x0+(dx*u))-b[0]);let ez=((z0+(dz*u))-b[1]);if(((((ex*ex)+(ez*ez))<(b[2]*b[2]))&&((y0+(dy*u))<(this.height(b[0],b[1])+b[3])))){return u;}}
}}}
}}
}return 1;}

plant(){let tm=["fichte0","fichte1","fichte2","laerche","laub0","laub1","birke"];let tl=["fichteL","fichteL","fichteL","laercheL","laubL","laubL","laubL"];let rad=Float32Array.of(0.24,0.26,0.13,0.22,0.2,0.21,0.13);let bob=0;for(let x=(-345);(x<345);(x+=6.2)){for(let z=(-190);(z<345);(z+=6.2)){{let px=(x+(((this.r.nextFloat()-0.5))*5.6));let pz=(z+(((this.r.nextFloat()-0.5))*5.6));let d=M4.sqrt(((px*px)+(pz*pz)));if((d>350)){continue;}let f=(this.forest(px,pz)*this.l.forest);if((d>220)){(f*=0.72);}if(((((this.r.nextFloat()>(f*0.92))||this.nearStand(px,pz,17))||((this.l.lake&&(this.lakeD(px,pz)<1.5))))||this.spot(px,pz))){continue;}let q=this.r.nextFloat();let t=0;let ac=0;for(let i=0;(i<this.l.trees.length);i++){{(ac+=this.l.trees[i]);if((q<ac)){{(t=i);break;}
}}
}if((((M4.fbm((px/55),(pz/55),2,(this.l.seed+77|0))>0.53)&&(t<3))&&(this.l.trees[4]>0))){(t=(4+(((this.r.nextFloat()*2.99))|0)|0));}let s=(0.72+(this.r.nextFloat()*0.62));let v=(0.84+(this.r.nextFloat()*0.32));let c=((t>=4)?this.l.leaf[(((this.r.nextFloat()*this.l.leaf.length))|0)]:null);let y=(this.height(px,pz)-0.1);let g=this.grp(tm[t],tl[t],62,900);(g.sway=((t<4)?0.22:0.3));if((c!==null)){this.add(g,px,y,pz,s,(c[0]*v),(c[1]*v),(c[2]*v),(this.r.nextFloat()*6.28));}else{this.add(g,px,y,pz,s,(v*((0.92+(0.16*this.r.nextFloat())))),v,(v*0.94),(this.r.nextFloat()*6.28));}this.block(px,pz,((rad[t]*s)*1.15),(12*s));if((((d<230)&&(this.r.nextFloat()<0.22))&&(this.l.snow===0))){{let bx=(px+(((this.r.nextFloat()-0.5))*6));let bz=(pz+(((this.r.nextFloat()-0.5))*6));let b=this.grp("farn",null,0,110);(b.sway=0.15);(b.shadow=false);this.add(b,bx,this.height(bx,bz),bz,(0.8+(this.r.nextFloat()*0.7)),(0.48*v),(0.56*v),(0.22*v),(this.r.nextFloat()*6));}
}}
}}for(let i=0;(i<1500);i++){{let x=(((this.r.nextFloat()-0.5))*420);let z=(62+(((this.r.nextFloat()-0.5))*400));let f=this.forest(x,z);if(((this.nearStand(x,z,9)||((this.l.lake&&(this.lakeD(x,z)<1.15))))||this.spot(x,z))){continue;}let q=this.r.nextFloat();let y=this.height(x,z);if((((q<0.32)&&(f>0.15))&&(f<0.98))){{let c=this.l.leaf[(((this.r.nextFloat()*this.l.leaf.length))|0)];let v=(0.7+(this.r.nextFloat()*0.3));let g=this.grp("busch","laubL",45,420);(g.sway=0.22);if(((this.l.snow>0)&&(this.r.nextFloat()<0.6))){continue;}this.add(g,x,(y-0.15),z,(0.6+(this.r.nextFloat()*0.7)),((c[0]*v)*0.8),(c[1]*v),(c[2]*v),(this.r.nextFloat()*6));}
}else{if(((q>0.55)&&(q<(0.55+(0.22*this.l.rocks))))){{let s=((Math.pow(this.r.nextFloat(),3)*(((this.l.rocks>1)?2.6:1.5)))+0.22);let g=this.grp(("fels"+((i%3))),null,0,420);this.add(g,x,(y+(s*0.12)),z,s,(0.9+(this.r.nextFloat()*0.2)),1,1,(this.r.nextFloat()*6));if((s>0.6)){this.block(x,z,(s*0.85),(s*0.7));}}
}else{if(((q>0.95)&&(f>0.3))){{this.prop$Sffff("stamm",x,z,(this.r.nextFloat()*6),(0.8+(this.r.nextFloat()*0.5)));}
}else{if(((q>0.915)&&(f>0.2))){this.prop$Sffff("stumpf",x,z,(this.r.nextFloat()*6),(0.8+(this.r.nextFloat()*0.6)));}else{if((((q>0.895)&&(f>0.3))&&(this.l.snow===0))){this.prop$Sffffff("pilz",x,y,z,(this.r.nextFloat()*6),1.4,60);}}}}}}
}let st=(1.18/M4.sqrt(this.l.grass));let c=new Float32Array(3);for(let x=(-175);(x<175);(x+=st)){for(let z=(-80);(z<235);(z+=st)){{let px=(x+(((this.r.nextFloat()-0.5))*st));let pz=(z+(((this.r.nextFloat()-0.5))*st));let f=this.forest(px,pz);if((((this.r.nextFloat()<(f*0.85))||((this.l.lake&&(this.lakeD(px,pz)<1.08))))||(this.path(px,pz)>0.4))){continue;}let clump=M4.noise((px/7),(pz/7),99);if((this.r.nextFloat()>(0.45+(clump*0.9)))){continue;}let hi=((clump>0.58)&&(this.r.nextFloat()<0.5));this.ground(px,pz,c);let v=(1.02+(this.r.nextFloat()*0.28));let g=this.grp((hi?"gras2":"gras"),"grasL",36,125);(g.grass=true);(g.shadow=false);(g.sway=0.55);this.add(g,px,(this.height(px,pz)-0.02),pz,(((hi?0.95:0.75))+(this.r.nextFloat()*0.55)),Math.min(1.2,(c[0]*v)),Math.min(1.2,((c[1]*v)*1.03)),(c[2]*v),(this.r.nextFloat()*6));if((this.r.nextFloat()<(0.035*this.l.flowers))){{let fc=[Float32Array.of(1,1,1),Float32Array.of(0.98,0.85,0.2),Float32Array.of(0.62,0.45,0.95),Float32Array.of(0.95,0.45,0.55),Float32Array.of(0.35,0.45,0.95)];let k=fc[(((M4.noise((px/14),(pz/14),7)*4.99))|0)];let b=this.grp("blume",null,0,75);(b.shadow=false);(b.sway=0.06);this.add(b,(px+0.3),this.height((px+0.3),pz),pz,(0.9+(this.r.nextFloat()*0.5)),k[0],k[1],k[2],(this.r.nextFloat()*6));}
}}
}}this.props();}

spot(x,z){return ((((((x-this.hutPos[0]))*((x-this.hutPos[0])))+(((z-this.hutPos[1]))*((z-this.hutPos[1]))))<289)||(((((x+46))*((x+46)))+(((z-62))*((z-62))))<36));}

props(){for(let s of this.l.stands){this.prop$Sffffff("kanzel",s[0],(this.height(s[0],s[1])+4.6),s[1],Math.atan2((0-s[0]),(62-s[1])),1,600);}let hx=this.hutPos[0];let hz=this.hutPos[1];this.prop$Sffffff("huette",hx,(this.height(hx,hz)+0.1),hz,2.72,1,900);for(let i=(-3);(i<=3);(i=(i+3)|0)){for(let j=(-3);(j<=3);(j=(j+3)|0)){this.block((hx+(i*0.9)),(hz+(j*0.8)),2,5);}}this.prop$Sffff("holzstoss",(hx+8.5),(hz-1),1.2,1);this.block((hx+8.5),(hz-1),1.3,1);this.prop$Sffff("marterl",(-9),(-38),2.6,1);this.prop$Sffff("wegweiser",14,(-44),2.9,1);this.prop$Sffff("krippe",(-46),62,0.5,1);this.block((-46),62,1,2);for(let i=0;(i<11);i++){{let x=((-70)+(i*3.3));let z=(26+(i*0.8));if(((i!==6)&&(!((this.l.lake&&(this.lakeD(x,z)<1.2)))))){this.prop$Sffff("zaun",x,z,(-0.24),1);}}
}if(((this.l.snow===0)&&(!this.l.lake))){for(let i=0;(i<6);i++){{let x=((26+Math.imul(((i%3)),21)|0)+(this.r.nextFloat()*6));let z=((92+Math.imul(((i/3|0)),27)|0)+(this.r.nextFloat()*8));if((this.forest(x,z)<0.2)){{this.prop$Sffff("heuballen",x,z,(this.r.nextFloat()*3),1);this.block(x,z,0.75,1.2);}
}}
}}let kx=168;let kz=268;this.prop$Sffffff("kirche",kx,(this.height(kx,kz)+6.5),kz,3.6,1.25,1200);}

path(x,z){let px=(((-8)+(M4.sin((z*0.035))*16))-(M4.smooth(40,158,z)*46));return (((z>(-100))&&(z<160))?M4.smooth(2.2,0.9,(Math.abs((x-px))+((M4.noise(x,z,3)-0.5)))):0);}

ground(x,z,c){let n=M4.fbm(((x/34)+5),((z/34)+5),3,(this.l.seed+3|0));let m=M4.smooth(0.36,0.66,n);let f=this.forest(x,z);let p=(this.path(x,z)*0.8);if(this.l.lake){(p=Math.max(p,M4.smooth(1.22,1.02,this.lakeD(x,z))));}for(let k=0;(k<3);k++){{let g=M4.mix(this.l.gA[k],this.l.gB[k],m);let fl=((k===0)?0.36:((k===1)?0.3:0.19));(g=M4.mix(g,fl,((f*0.75)*Math.min(1,(this.l.forest+0.2)))));(c[k]=M4.mix(g,this.l.soil[k],p));}
}}

terrain(){let cn=8;let b=ByteBuffer.allocateDirect(Math.imul(Math.imul(Math.imul(Math.imul(cn,cn),26),26),20)).order(ByteOrder.LITTLE_ENDIAN);let c=new Float32Array(3);let n=new Float32Array(3);for(let cj=0;(cj<cn);cj++){for(let ci=0;(ci<cn);ci++){for(let j=0;(j<=25);j++){for(let i=0;(i<=25);i++){{let gi=(Math.imul(ci,25)+i|0);let gj=(Math.imul(cj,25)+j|0);let x=((gi*5)-500);let z=((gj*5)-500);b.putFloat(x).putFloat(this.h[(Math.imul(gj,201)+gi|0)]).putFloat(z);this.normal(x,z,n);for(let k=0;(k<3);k++){b.put((((n[k]*127))<<24>>24));}b.put(0);this.ground(x,z,c);for(let k=0;(k<3);k++){b.put(((M4.clamp((c[k]*255),0,255)|0)<<24>>24));}b.put((-1));}
}}}}b.position(0);(this.tv=b);(this.ti=ByteBuffer.allocateDirect(7500).order(ByteOrder.nativeOrder()).asShortBuffer());let w=26;for(let j=0;(j<25);j++){for(let i=0;(i<25);i++){{let a=(Math.imul(j,w)+i|0);let q=Int32Array.of(a,(a+w|0),(a+1|0),(a+1|0),(a+w|0),((a+w|0)+1|0));for(let k of q){this.ti.put((k<<16>>16));}}
}}this.ti.position(0);(this.tn=3750);if(this.l.lake){{(this.wn=6);let x0=(-5);let x1=130;let z0=(-25);let z1=85;let y=(-3.2);(this.wv=World.fb(Float32Array.of(x0,y,z0,x0,y,z1,x1,y,z0,x1,y,z0,x0,y,z1,x1,y,z1)));}
}}

static fb(f){let b=ByteBuffer.allocateDirect(Math.imul(f.length,4)).order(ByteOrder.nativeOrder()).asFloatBuffer();b.put(f);b.position(0);return b;}

pack(g){(g.start=new Int32Array(785));(g.buf=ByteBuffer.allocateDirect(Math.imul(g.n,32)).order(ByteOrder.nativeOrder()).asFloatBuffer());let k=0;for(let i=0;(i<784);i++){{(g.start[i]=k);if((g.cells[i]!==null)){for(let f of g.cells[i].a){{g.buf.put(f);k++;}
}}}
}(g.start[784]=k);g.buf.position(0);(g.cells=null);}

upload(){let b=new Int32Array((3+this.grps.size()|0));GL.glGenBuffers(b.length,b,0);(this.tvbo=b[0]);(this.tibo=b[1]);(this.wvbo=b[2]);this.tv.position(0);this.ti.position(0);GL.glBindBuffer(34962,this.tvbo);GL.glBufferData(34962,this.tv.capacity(),this.tv,35044);GL.glBindBuffer(34963,this.tibo);GL.glBufferData(34963,Math.imul(this.tn,2),this.ti,35044);if((this.wv!==null)){{this.wv.position(0);GL.glBindBuffer(34962,this.wvbo);GL.glBufferData(34962,Math.imul(this.wn,12),this.wv,35044);}
}for(let i=0;(i<this.grps.size());i++){{let g=this.grps.get(i);(g.vbo=b[(3+i|0)]);g.buf.position(0);GL.glBindBuffer(34962,g.vbo);GL.glBufferData(34962,Math.imul(g.n,32),g.buf,35044);}
}}

free(){let b=new Int32Array((3+this.grps.size()|0));(b[0]=this.tvbo);(b[1]=this.tibo);(b[2]=this.wvbo);for(let i=0;(i<this.grps.size());i++){(b[(3+i|0)]=this.grps.get(i).vbo);}GL.glDeleteBuffers(b.length,b,0);}

}
class Animal{
constructor(s,m,x,z,yaw){this.s=null;this.m=null;this.x=0;this.y=0;this.z=0;this.yaw=0;this.speed=0;this.scale=1;this.st=1;this.t=0;this.tx=0;this.tz=0;this.scare=0;this.dieT=(-1);this.age=0;this.gone=false;this.spotted=false;this.counted=false;this.kingly=false;this.driven=false;this.bay=false;this.glow=0;this.spotT=0;this.callT=(5+(Animal.R.nextFloat()*25));this.nr=(-1);this.weight=0;this.trophy=0;this.years=0;this.hitDist=0;this.hitZone=0;this.woundT=0;this.leader=null;this.dieSide=1;this.groundP=0;this.groundR=0;this.alt=0;this.orbit=0;this.phase=(Animal.R.nextFloat()*6);this.gait=0;this.neckA=0;this.neckT=0;this.headY=0;this.headYT=0;this.lookT=0;this.earT=0;this.up=0;this.upT=0;this.grazeA=0;this.bones=new Float32Array(240);this.skin=new Float32Array(240);this.M=new Float32Array(16);this.rot=new Float32Array(60);this.loc=new Float32Array(60);this.pt=new Float32Array(3);this.roll=0;this.hitT=0;(this.s=s);(this.m=m);(this.x=x);(this.z=z);(this.yaw=yaw);(this.tx=x);(this.tz=z);(this.scale=(0.92+(Animal.R.nextFloat()*0.16)));(this.weight=(s.kgA+(((s.kgB-s.kgA))*Math.pow(Animal.R.nextFloat(),1.5))));(this.trophy=Animal.R.nextFloat());(this.years=(1+Animal.R.nextInt(((s.bird||(s.kgB<10))?4:11))|0));(this.grazeA=this.solveGraze());if(((s.id===8)||(s.id===6))){(this.years=(this.years+3)|0);}}
jy(b){return this.m.joint[(Math.imul(b,3)+1|0)];}

jz(b){return this.m.joint[(Math.imul(b,3)+2|0)];}

solveGraze(){let lo=0;let hi=2.6;for(let i=0;(i<18);i++){{let a=(((lo+hi))/2);this.clear();this.neck(a);this.solve();if((this.point(4,this.m.muzzle)[1]>0.035)){(lo=a);}else{(hi=a);}}
}return lo;}

clear(){for(let i=0;(i<60);i++){{(this.rot[i]=0);(this.loc[i]=0);}
}}

neck(a){(this.rot[6]+=(a*0.62));(this.rot[9]+=(a*0.42));(this.rot[12]-=(a*0.16));}

solve(){for(let b=0;(b<this.m.nb);b++){{let cx=M4.cos(this.rot[Math.imul(b,3)]);let sx=M4.sin(this.rot[Math.imul(b,3)]);let cy=M4.cos(this.rot[(Math.imul(b,3)+1|0)]);let sy=M4.sin(this.rot[(Math.imul(b,3)+1|0)]);let cz=M4.cos(this.rot[(Math.imul(b,3)+2|0)]);let sz=M4.sin(this.rot[(Math.imul(b,3)+2|0)]);let a00=((cy*cz)+((sy*sx)*sz));let a01=(((-cy)*sz)+((sy*sx)*cz));let a02=(sy*cx);let a10=(cx*sz);let a11=(cx*cz);let a12=(-sx);let a20=(((-sy)*cz)+((cy*sx)*sz));let a21=((sy*sz)+((cy*sx)*cz));let a22=(cy*cx);let p=this.m.parent[b];let jx=this.m.joint[Math.imul(b,3)];let jy=this.m.joint[(Math.imul(b,3)+1|0)];let jz=this.m.joint[(Math.imul(b,3)+2|0)];let o=Math.imul(b,12);if((p<0)){{this.set(o,Float32Array.of(a00,a01,a02,(jx+this.loc[0]),a10,a11,a12,(jy+this.loc[1]),a20,a21,a22,(jz+this.loc[2])));}
}else{{let q=Math.imul(p,12);let dx=((jx-this.m.joint[Math.imul(p,3)])+this.loc[Math.imul(b,3)]);let dy=((jy-this.m.joint[(Math.imul(p,3)+1|0)])+this.loc[(Math.imul(b,3)+1|0)]);let dz=((jz-this.m.joint[(Math.imul(p,3)+2|0)])+this.loc[(Math.imul(b,3)+2|0)]);for(let r=0;(r<3);r++){{let u=this.bones[(q+Math.imul(r,4)|0)];let v=this.bones[((q+Math.imul(r,4)|0)+1|0)];let w=this.bones[((q+Math.imul(r,4)|0)+2|0)];(this.bones[(o+Math.imul(r,4)|0)]=(((u*a00)+(v*a10))+(w*a20)));(this.bones[((o+Math.imul(r,4)|0)+1|0)]=(((u*a01)+(v*a11))+(w*a21)));(this.bones[((o+Math.imul(r,4)|0)+2|0)]=(((u*a02)+(v*a12))+(w*a22)));(this.bones[((o+Math.imul(r,4)|0)+3|0)]=((((u*dx)+(v*dy))+(w*dz))+this.bones[((q+Math.imul(r,4)|0)+3|0)]));}
}}
}for(let r=0;(r<3);r++){{let k=(o+Math.imul(r,4)|0);(this.skin[k]=this.bones[k]);(this.skin[(k+1|0)]=this.bones[(k+1|0)]);(this.skin[(k+2|0)]=this.bones[(k+2|0)]);(this.skin[(k+3|0)]=(((this.bones[(k+3|0)]-(this.bones[k]*jx))-(this.bones[(k+1|0)]*jy))-(this.bones[(k+2|0)]*jz)));}
}}
}}

set(o,v){for(let i=0;(i<12);i++){(this.bones[(o+i|0)]=v[i]);}}

scaleBone(b,k){for(let i=0;(i<12);i++){if(((i%4)!==3)){(this.skin[(Math.imul(b,12)+i|0)]*=k);}}for(let r=0;(r<3);r++){(this.skin[((Math.imul(b,12)+Math.imul(r,4)|0)+3|0)]=(((this.bones[((Math.imul(b,12)+Math.imul(r,4)|0)+3|0)]-(this.skin[(Math.imul(b,12)+Math.imul(r,4)|0)]*this.m.joint[Math.imul(b,3)]))-(this.skin[((Math.imul(b,12)+Math.imul(r,4)|0)+1|0)]*this.m.joint[(Math.imul(b,3)+1|0)]))-(this.skin[((Math.imul(b,12)+Math.imul(r,4)|0)+2|0)]*this.m.joint[(Math.imul(b,3)+2|0)])));}}

point(b,p){for(let r=0;(r<3);r++){(this.pt[r]=((((this.skin[(Math.imul(b,12)+Math.imul(r,4)|0)]*p[0])+(this.skin[((Math.imul(b,12)+Math.imul(r,4)|0)+1|0)]*p[1]))+(this.skin[((Math.imul(b,12)+Math.imul(r,4)|0)+2|0)]*p[2]))+this.skin[((Math.imul(b,12)+Math.imul(r,4)|0)+3|0)]));}return this.pt;}

world(bone,ox,oy,oz,out){let a=(this.m.joint[Math.imul(bone,3)]+ox);let b=(this.m.joint[(Math.imul(bone,3)+1|0)]+oy);let c=(this.m.joint[(Math.imul(bone,3)+2|0)]+oz);let k=this.skin;let o=Math.imul(bone,12);let px=((((k[o]*a)+(k[(o+1|0)]*b))+(k[(o+2|0)]*c))+k[(o+3|0)]);let py=((((k[(o+4|0)]*a)+(k[(o+5|0)]*b))+(k[(o+6|0)]*c))+k[(o+7|0)]);let pz=((((k[(o+8|0)]*a)+(k[(o+9|0)]*b))+(k[(o+10|0)]*c))+k[(o+11|0)]);(out[0]=((((this.M[0]*px)+(this.M[4]*py))+(this.M[8]*pz))+this.M[12]));(out[1]=((((this.M[1]*px)+(this.M[5]*py))+(this.M[9]*pz))+this.M[13]));(out[2]=((((this.M[2]*px)+(this.M[6]*py))+(this.M[10]*pz))+this.M[14]));}

alive(){return (this.st!==5);}

small(){return (this.s.kgB<12);}

cy(){return (this.y+((this.jy(1))*this.scale));}

pose(dt){this.clear();let H=this.jy(1);let v=this.speed;let hop=(((this.s.id===0)||(this.s.id===13))||(this.s.id===12));let dead=(this.st===5);let trot=M4.smooth((this.s.walk*1.4),(this.s.walk*2.6),v);if(hop){(trot=1);}(this.gait+=(((trot-this.gait))*Math.min(1,(dt*5))));let stride=M4.mix((H*1.9),(H*4.6),this.gait);(this.phase+=(((dt*v)/Math.max(0.05,(stride*this.scale)))*((dead?0:1))));(this.phase-=Math.floor(this.phase));let amp=Math.min(1,(v/((this.s.walk*0.7))));if(dead){(amp=0);}if(this.s.bird){{this.poseBird(dt,amp);return;}
}let aw=(M4.mix(0.36,0.74,this.gait)*amp);let fl=(M4.mix(0.55,1.15,this.gait)*amp);let ph=Float32Array.of(M4.mix(0.25,0.5,this.gait),M4.mix(0.75,0.62,this.gait),0,M4.mix(0.5,0.1,this.gait));for(let i=0;(i<4);i++){{let p=(((this.phase+ph[i]))*6.2832);let sw=M4.sin(p);let li=Math.max(0,M4.cos(p));let b=(6+Math.imul(i,3)|0);if((i>1)){(b=(12+Math.imul(((i-2|0)),3)|0));}(this.rot[Math.imul(b,3)]-=((aw*sw)*(((i>1)?0.95:1))));if((i<2)){{(this.rot[(Math.imul(b,3)+3|0)]+=((fl*li)*1.15));(this.rot[(Math.imul(b,3)+6|0)]+=((fl*li)*0.5));}
}else{{(this.rot[(Math.imul(b,3)+3|0)]+=((fl*li)*0.85));(this.rot[(Math.imul(b,3)+6|0)]-=((fl*li)*0.75));}
}}
}let g2=M4.sin((this.phase*6.2832));let br=((M4.sin((this.age*1.7))*0.006)*H);(this.rot[0]+=(((g2*0.1)*this.gait)*amp));(this.rot[3]-=(((g2*0.15)*this.gait)*amp));(this.loc[1]+=((((((Math.abs(M4.sin((this.phase*3.1416)))*0.12)*H)*this.gait)*amp)+br)-(((((1-this.gait))*amp)*0.008)*H)));let want=((this.st===0)?this.grazeA:((this.st===2)?(-0.12):(((this.st===3)||(this.st===4))?0.22:0.16)));if(dead){(want=0.3);}(this.neckT=want);(this.neckA+=(((this.neckT-this.neckA))*Math.min(1,(dt*(((this.st===2)?5:2.2))))));this.neck(this.neckA);if((this.st===0)){{(this.rot[12]+=(M4.sin((this.age*5.2))*0.05));(this.rot[7]+=(M4.sin((this.age*0.45))*0.22));}
}(this.lookT-=dt);if((this.lookT<0)){{(this.lookT=(1.2+(Animal.R.nextFloat()*3)));(this.headYT=((((this.st===2)||(this.st===1)))?(((Animal.R.nextFloat()-0.5))*1.1):0));(this.earT=(Animal.R.nextFloat()*6));}
}(this.headY+=(((this.headYT-this.headY))*Math.min(1,(dt*3))));if(dead){(this.headY*=0.9);}(this.rot[7]+=(this.headY*0.35));(this.rot[10]+=(this.headY*0.35));(this.rot[13]+=(this.headY*0.4));if((this.gait>0.5)){(this.rot[9]+=((g2*0.08)*amp));}let ear=(M4.sin(((this.age*9)+this.earT))*(((M4.sin(((this.age*0.7)+this.earT))>0.8)?0.35:0)));if((this.st===3)){(ear=0);}(this.rot[54]+=((this.st===3)?(-0.5):0));(this.rot[57]+=((this.st===3)?(-0.5):0));(this.rot[56]+=ear);(this.rot[59]+=((-ear)*0.7));(this.rot[15]+=(((((this.st===3)&&(this.s.id!==2))?1:0))+((((this.s.id===9)&&(this.st===3))?0.5:0))));(this.rot[16]+=((M4.sin((this.age*(((this.s.id===19)?15:2.3))))*(((this.s.id===19)?0.55:0.22)))*((dead?0:1))));(this.upT=(((this.st===2)&&(((this.s.id===10)||hop)))?1:0));(this.up+=(((this.upT-this.up))*Math.min(1,(dt*6))));if((this.up>0.01)){{let k=(this.up*(((this.s.id===10)?1.25:0.85)));(this.rot[0]-=k);(this.loc[1]+=((this.up*0.15)*H));(this.loc[2]-=((this.up*0.1)*H));(this.rot[36]+=(k*0.92));(this.rot[45]+=(k*0.92));(this.rot[6]+=(k*0.55));(this.rot[12]+=(k*0.35));(this.rot[18]+=(0.6*this.up));(this.rot[27]+=(0.6*this.up));(this.rot[15]+=(k*0.6));}
}if((this.dieT>=0)){{(this.dieT+=dt);let a=M4.smooth(0,0.28,this.dieT);let b=Math.pow(M4.clamp((((this.dieT-0.14))/0.62),0,1),1.7);let w=((this.dieT>0.76)?((M4.sin((((this.dieT-0.76))*16))*0.06)*Math.exp(((-((this.dieT-0.76)))*7))):0);(this.rot[18]+=(((a*((1-b)))*1)+(b*0.35)));(this.rot[27]+=(((a*((1-b)))*1.1)+(b*0.1)));(this.rot[21]+=(((a*((1-b)))*1.6)+(b*0.5)));(this.rot[30]+=(((a*((1-b)))*1.5)+(b*0.25)));(this.rot[36]+=(b*0.25));(this.rot[45]-=(b*0.15));(this.rot[0]+=((a*((1-b)))*0.46));(this.loc[1]-=((((a*((1-b)))*H)*0.1)+(((b*((1-b)))*H)*0.5)));(this.roll=((((b-w))*1.52)*this.dieSide));(this.rot[8]-=((b*0.22)*this.dieSide));(this.rot[11]-=((b*0.18)*this.dieSide));(this.rot[14]-=((b*0.1)*this.dieSide));}
}this.solve();}

poseBird(dt,amp){let fly=(this.st===6);let p=(this.phase*6.2832);(this.age+=0);let flap=((this.s.id===18)?((M4.sin((this.age*2.1))*(((M4.sin((this.age*0.35))>0.55)?0.55:0.06)))+0.1):(M4.sin((this.age*34))*0.95));if(fly){{(this.rot[20]=flap);(this.rot[29]=(-flap));(this.rot[36]=1.2);(this.rot[45]=1.2);(this.rot[0]=((this.s.id===18)?0:(-0.18)));}
}else{{(this.rot[36]=(((-M4.sin(p))*0.6)*amp));(this.rot[45]=((M4.sin(p)*0.6)*amp));let g=(((this.st===0)&&(M4.sin((this.age*1.1))>(-0.2)))?1:0);(this.neckA+=(((g-this.neckA))*Math.min(1,(dt*7))));(this.rot[0]=(this.neckA*0.45));(this.rot[6]=((this.neckA*1)+((((this.s.id===11)&&(g===0))?(-0.2):0))));(this.rot[12]=(((-this.neckA)*0.1)+((M4.sin((this.age*9))*0.08)*this.neckA)));(this.rot[13]=(M4.sin((this.age*1.3))*0.5));}
}if((this.dieT>=0)){{(this.dieT+=dt);(this.roll=((M4.smooth(0,0.35,this.dieT)*1.6)*this.dieSide));(this.rot[6]+=0.5);}
}this.solve();if((!fly)){{this.scaleBone(6,0.001);this.scaleBone(9,0.001);}
}}

matrix(w){let n=Animal.NRM;w.normal(this.x,this.z,n);let fx=M4.sin(this.yaw);let fz=M4.cos(this.yaw);let sl=(-(((n[0]*fx)+(n[2]*fz))));let side=((n[0]*fz)-(n[2]*fx));if((this.st===6)){{(sl=0);(side=0);}
}let k=((this.dieT>=0)?1:(((this.s.kgB<30)?0.9:0.55)));(this.groundP+=((((sl*k)-this.groundP))*0.2));(this.groundR+=((((((this.dieT>=0)?side:(side*0.2)))-this.groundR))*0.2));let q=Math.abs(M4.sin(Math.min(1.55,Math.abs(this.roll))));let lift=(((q*this.s.rb)*((this.s.bird?0.8:0.74)))*this.scale);let back=((((-M4.sin(this.roll))*this.jy(1))*0.75)*this.scale);M4.model(this.M,(this.x-(back*fz)),(this.y+lift),(this.z+(back*fx)),this.yaw,(-this.groundP),(((-this.groundR)*(((this.dieT>=0)?1:1)))+this.roll),this.scale);}

static segSeg(a,b,ox,oy,oz,dx,dy,dz,len,tOut){let ux=(b[0]-a[0]);let uy=(b[1]-a[1]);let uz=(b[2]-a[2]);let wx=(a[0]-ox);let wy=(a[1]-oy);let wz=(a[2]-oz);let A=(((ux*ux)+(uy*uy))+(uz*uz));let B=(((ux*dx)+(uy*dy))+(uz*dz));let D=(((ux*wx)+(uy*wy))+(uz*wz));let E=(((dx*wx)+(dy*wy))+(dz*wz));let den=(A-(B*B));let s=((den>1.0E-7)?M4.clamp(((((B*E)-D))/den),0,1):0);let t=M4.clamp(((B*s)+E),0,len);(s=((A>1.0E-9)?M4.clamp(((((B*t)-D))/A),0,1):0));let ex=(((a[0]+(ux*s))-ox)-(dx*t));let ey=(((a[1]+(uy*s))-oy)-(dy*t));let ez=(((a[2]+(uz*s))-oz)-(dz*t));(tOut[0]=t);return M4.sqrt((((ex*ex)+(ey*ey))+(ez*ez)));}

hit(ox,oy,oz,dx,dy,dz,len){let cxx=(this.x-ox);let cyy=(this.cy()-oy);let czz=(this.z-oz);let tt=M4.clamp((((cxx*dx)+(cyy*dy))+(czz*dz)),0,len);let ex=(cxx-(dx*tt));let ey=(cyy-(dy*tt));let ez=(czz-(dz*tt));if(((((ex*ex)+(ey*ey))+(ez*ez))>((9*this.scale)*this.scale))){return 0;}let k=this.scale;(this.hitT=1000000000);let zone=0;this.world(4,0,0,0,Animal.P0);let mz=this.point(4,this.m.muzzle);(Animal.P1[0]=((((this.M[0]*mz[0])+(this.M[4]*mz[1]))+(this.M[8]*mz[2]))+this.M[12]));(Animal.P1[1]=((((this.M[1]*mz[0])+(this.M[5]*mz[1]))+(this.M[9]*mz[2]))+this.M[13]));(Animal.P1[2]=((((this.M[2]*mz[0])+(this.M[6]*mz[1]))+(this.M[10]*mz[2]))+this.M[14]));if((Animal.segSeg(Animal.P0,Animal.P1,ox,oy,oz,dx,dy,dz,len,Animal.TT)<((this.s.rh*k)*0.85))){{(zone=2);(this.hitT=Animal.TT[0]);}
}this.world(2,0,0,0,Animal.P0);this.world(4,0,0,0,Animal.P1);if(((Animal.segSeg(Animal.P0,Animal.P1,ox,oy,oz,dx,dy,dz,len,Animal.TT)<(this.s.rn*k))&&(Animal.TT[0]<this.hitT))){{(zone=3);(this.hitT=Animal.TT[0]);}
}let bl=(this.jz(6)-this.jz(12));this.world(1,0,0,(this.jz(6)-this.jz(1)),Animal.P0);this.world(0,0,0,(this.jz(12)-this.jz(0)),Animal.P1);let db=Animal.segSeg(Animal.P0,Animal.P1,ox,oy,oz,dx,dy,dz,len,Animal.TT);if((db<(this.s.rb*k))){{if(((Animal.TT[0]<this.hitT)||(zone===0))){{(zone=4);(this.hitT=Animal.TT[0]);}
}this.world(1,0,((-this.s.rb)*0.22),((this.jz(6)-this.jz(1))+(this.s.rb*0.15)),Animal.P0);this.world(1,0,((-this.s.rb)*0.02),((this.jz(6)-this.jz(1))-(bl*0.3)),Animal.P1);if((Animal.segSeg(Animal.P0,Animal.P1,ox,oy,oz,dx,dy,dz,len,Animal.TT)<((this.s.rb*0.6)*k))){(zone=1);}}
}if((zone===0)){for(let b=6;(b<18);(b=(b+3)|0)){{this.world(b,0,0,0,Animal.P0);if(this.s.bird){{if((b<12)){continue;}(Animal.P1[0]=Animal.P0[0]);(Animal.P1[1]=this.y);(Animal.P1[2]=Animal.P0[2]);}
}else{this.world((b+2|0),0,(-this.m.joint[(Math.imul(((b+2|0)),3)+1|0)]),0,Animal.P1);}if((Animal.segSeg(Animal.P0,Animal.P1,ox,oy,oz,dx,dy,dz,len,Animal.TT)<((this.s.rb*0.24)*k))){{(zone=5);(this.hitT=Animal.TT[0]);}
}}
}}return zone;}

}
class Rend{
constructor(p){this.plat=null;this.W=0;this.H=0;this.meshes=new HashMap();this.terr=null;this.obj=null;this.grass=null;this.skin=null;this.skinSh=null;this.gloss=null;this.sky=null;this.water=null;this.mtn=null;this.dep=null;this.part=null;this.noise=0;this.font=0;this.pic=0;this.white=0;this.shTex=0;this.shFbo=0;this.partVbo=0;this.pbuf=ByteBuffer.allocateDirect(345600).order(ByteOrder.nativeOrder()).asFloatBuffer();this.pn=0;this.vp=new Float32Array(16);this.view=new Float32Array(16);this.proj=new Float32Array(16);this.sv=new Float32Array(16);this.fr=new Float32Array(24);this.tmp=new Float32Array(16);this.eye=new Float32Array(3);this.dir=new Float32Array(3);this.zoom=1;this.time=0;this.fov=0;this.wind=new Float32Array(3);this.quality=2;this.world=null;this.shOk=false;this.flash=0;this.target=0;this.cdist=new Float32Array(784);this.cvis=new Array(784).fill(false);this.drawn=0;this.stage=false;this.cut=0;(this.plat=p);}
mesh(n){let m=this.meshes.get(n);if((m===null)){{(m=new Mesh(this.plat.load((n+".bin"))));m.upload();this.meshes.put(n,m);}
}return m;}

init(){this.meshes.clear();(this.shOk=false);(this.terr=new Sh("","layout(location=0)in vec3 a;layout(location=1)in vec4 n;layout(location=2)in vec4 c;out vec3 N,P;out vec4 C;void main(){P=a;N=n.xyz;C=c;gl_Position=uVP*vec4(a,1.);}","in vec3 N,P;in vec4 C;void main(){vec3 n=normalize(N);vec4 a=texture(uNoise,P.xz*.013),b=texture(uNoise,P.xz*.11+a.rg*.12),d=texture(uNoise,P.xz*.9);float ds=distance(P,uEye);vec3 c=dec(C.rgb);float k=a.r*.8+b.r*.7+b.g*.35;c*=.42+k*.62;c*=.80+.40*d.g;c=mix(c,c*vec3(1.25,1.08,.68),smoothstep(.45,.75,a.a)*.40*(1.-uSnow));n=normalize(n+vec3(b.r-.5,0.,b.a-.5)*.55+vec3(d.g-.5,0.,d.r-.5)*.30);float steep=smoothstep(.80,.62,normalize(N).y+(b.r-.5)*.22);vec3 rock=vec3(.30,.29,.28)*(.55+b.r*.9);c=mix(c,rock,steep*C.a);float sn=uSnow*(1.-steep*.8);vec3 snow=vec3(.80,.86,.95)*(.82+.25*b.r);c=mix(c,snow,sn*smoothstep(.22,.40,b.r*.5+a.r*.6));float s=shadow(P,normalize(N));float l=max(dot(n,uSun),0.);vec3 r=c*(amb(n)+uSunC*l*s);r+=uSunC*s*sn*step(.985,texture(uNoise,P.xz*3.1).g+d.g*.42)*.5*smoothstep(40.,5.,ds);o=tone(fin(r,P));}"));(this.obj=new Sh("","layout(location=0)in vec3 a;layout(location=1)in vec4 n;layout(location=2)in vec4 c;layout(location=5)in vec4 i;layout(location=6)in vec4 j;uniform float uSway;\n#ifdef GRASS\nuniform vec2 uFade;uniform float uCut;\n#endif\nout vec3 N,P;out vec4 C;out float S;\nvoid main(){float q=cos(j.w),s=sin(j.w);float z=i.w;\n#ifdef GRASS\nfloat dd=distance(i.xyz,uEye);z*=1.-smoothstep(uFade.x,uFade.y,dd);z*=smoothstep(uCut*.8,uCut+.01,dd);\n#endif\nvec3 p=a*z;p=vec3(p.x*q+p.z*s,p.y,p.z*q-p.x*s);vec3 m=vec3(n.x*q+n.z*s,n.y,n.z*q-n.x*s);float w=c.a*step(.03,c.a);P=p+i.xyz;float g=sin(uT*1.3+i.x*.09+i.z*.07)*.5+sin(uT*2.9+i.x*.31+P.y*.5)*.25+.55;P.xz+=uWind.xy*w*w*g*uSway*(.5+z*.5);\n#ifdef GRASS\nP.xz+=vec2(sin(uT*3.7+i.x),cos(uT*3.1+i.z))*w*.02;\n#endif\nN=m;C=vec4(w>0.?c.rgb*j.rgb:c.rgb,w);S=1.;\n#ifdef GRASS\nC.rgb=c.rgb*j.rgb;N=normalize(vec3(0.,1.,0.)+m*.2);vec4 v=uSV*vec4(i.xyz+vec3(0.,.3,0.),1.);vec3 t=v.xyz*.5+.5;t.z-=.0012;S=(uShOn<.5||max(abs(v.x),abs(v.y))>.98)?1.:textureLod(uShT,t,0.);\n#endif\ngl_Position=uVP*vec4(P,1.);}","in vec3 N,P;in vec4 C;in float S;void main(){vec3 n=normalize(N);if(!gl_FrontFacing&&C.a>.03)n=n;vec3 c=dec(C.rgb);\n#ifdef GRASS\nfloat s=S;vec3 v=normalize(P-uEye);float l=max(dot(n,uSun),0.)*.85+pow(max(dot(v,uSun),0.),3.)*C.a*.9;c=mix(c,vec3(.75,.80,.88),uSnow*smoothstep(.5,1.,C.a)*.6);\n#else\nfloat g=texture(uNoise,vec2(P.x*.23+P.y*.19,P.z*.23-P.y*.15+P.x*.05)).g;c*=.78+.44*g;float s=shadow(P,n);vec3 v=normalize(P-uEye);float f=step(.03,C.a);float l=max(dot(n,uSun),0.);l=mix(l,l*.75+.12,f);l+=f*pow(max(dot(v,uSun),0.),4.)*.55*(1.-l);c=mix(c,vec3(.80,.86,.95),uSnow*mix(smoothstep(.35,.72,n.y+(g-.5)*.7)*.95,smoothstep(.30,.95,n.y+(g-.5)*1.5+(c.g-.10)*2.2)*.80,f));\n#endif\no=tone(fin(c*(amb(n)+uSunC*l*s),P));}"));(this.grass=new Sh("#define GRASS\n","layout(location=0)in vec3 a;layout(location=1)in vec4 n;layout(location=2)in vec4 c;layout(location=5)in vec4 i;layout(location=6)in vec4 j;uniform float uSway;\n#ifdef GRASS\nuniform vec2 uFade;uniform float uCut;\n#endif\nout vec3 N,P;out vec4 C;out float S;\nvoid main(){float q=cos(j.w),s=sin(j.w);float z=i.w;\n#ifdef GRASS\nfloat dd=distance(i.xyz,uEye);z*=1.-smoothstep(uFade.x,uFade.y,dd);z*=smoothstep(uCut*.8,uCut+.01,dd);\n#endif\nvec3 p=a*z;p=vec3(p.x*q+p.z*s,p.y,p.z*q-p.x*s);vec3 m=vec3(n.x*q+n.z*s,n.y,n.z*q-n.x*s);float w=c.a*step(.03,c.a);P=p+i.xyz;float g=sin(uT*1.3+i.x*.09+i.z*.07)*.5+sin(uT*2.9+i.x*.31+P.y*.5)*.25+.55;P.xz+=uWind.xy*w*w*g*uSway*(.5+z*.5);\n#ifdef GRASS\nP.xz+=vec2(sin(uT*3.7+i.x),cos(uT*3.1+i.z))*w*.02;\n#endif\nN=m;C=vec4(w>0.?c.rgb*j.rgb:c.rgb,w);S=1.;\n#ifdef GRASS\nC.rgb=c.rgb*j.rgb;N=normalize(vec3(0.,1.,0.)+m*.2);vec4 v=uSV*vec4(i.xyz+vec3(0.,.3,0.),1.);vec3 t=v.xyz*.5+.5;t.z-=.0012;S=(uShOn<.5||max(abs(v.x),abs(v.y))>.98)?1.:textureLod(uShT,t,0.);\n#endif\ngl_Position=uVP*vec4(P,1.);}","in vec3 N,P;in vec4 C;in float S;void main(){vec3 n=normalize(N);if(!gl_FrontFacing&&C.a>.03)n=n;vec3 c=dec(C.rgb);\n#ifdef GRASS\nfloat s=S;vec3 v=normalize(P-uEye);float l=max(dot(n,uSun),0.)*.85+pow(max(dot(v,uSun),0.),3.)*C.a*.9;c=mix(c,vec3(.75,.80,.88),uSnow*smoothstep(.5,1.,C.a)*.6);\n#else\nfloat g=texture(uNoise,vec2(P.x*.23+P.y*.19,P.z*.23-P.y*.15+P.x*.05)).g;c*=.78+.44*g;float s=shadow(P,n);vec3 v=normalize(P-uEye);float f=step(.03,C.a);float l=max(dot(n,uSun),0.);l=mix(l,l*.75+.12,f);l+=f*pow(max(dot(v,uSun),0.),4.)*.55*(1.-l);c=mix(c,vec3(.80,.86,.95),uSnow*mix(smoothstep(.35,.72,n.y+(g-.5)*.7)*.95,smoothstep(.30,.95,n.y+(g-.5)*1.5+(c.g-.10)*2.2)*.80,f));\n#endif\no=tone(fin(c*(amb(n)+uSunC*l*s),P));}"));(this.skin=new Sh("","layout(location=0)in vec3 a;layout(location=1)in vec4 n;layout(location=2)in vec4 c;layout(location=3)in vec4 b;layout(location=4)in vec4 w;uniform vec4 uB[60];uniform mat4 uM;out vec3 N,P,L;out vec4 C;\n#ifdef SHADOW\nuniform vec4 uPl;\n#endif\nvoid main(){vec4 x=vec4(0.),y=vec4(0.),z=vec4(0.);for(int k=0;k<4;k++){int i=int(b[k])*3;x+=uB[i]*w[k];y+=uB[i+1]*w[k];z+=uB[i+2]*w[k];}vec4 p=vec4(a,1.);vec4 q=uM*vec4(dot(x,p),dot(y,p),dot(z,p),1.);N=mat3(uM)*vec3(dot(x.xyz,n.xyz),dot(y.xyz,n.xyz),dot(z.xyz,n.xyz));P=q.xyz;L=a;C=c;\n#ifdef SHADOW\nfloat h=dot(uPl.xyz,P)-uPl.w;P-=uSun*(max(h,0.)/max(dot(uPl.xyz,uSun),.12));P+=uPl.xyz*.035;\n#endif\ngl_Position=uVP*vec4(P,1.);}","in vec3 N,P,L;in vec4 C;uniform vec4 uGlow;\n#ifdef SHADOW\nuniform float uA;void main(){float d=distance(P,uEye);o=vec4(0.02,.025,.03,uA*exp(-d*uFog.x*1.4));}\n#else\nvoid main(){vec3 n=normalize(N),v=normalize(uEye-P);vec3 c=dec(C.rgb);float g=C.a;float f=1.-smoothstep(0.,.12,g);vec2 q=vec2(L.x*1.6+L.y*2.3,L.z*3.1-L.y*1.1);float h=texture(uNoise,q*1.7).b*.6+texture(uNoise,q*4.3).b*.4;c*=mix(1.,.48+1.04*h,f);n=normalize(n+f*(h-.5)*.55*vec3(.3,.6,.7));float s=shadow(P,n);float l=max(dot(n,uSun)*.9+.1,0.);vec3 r=c*(amb(n)+uSunC*l*s);float rim=pow(1.-max(dot(n,v),0.),3.);r+=rim*f*(uUp*.10+uSunC*s*.16*max(dot(-v,uSun)*.6+.5,0.))*(.4+c);r+=g*pow(max(dot(n,normalize(uSun+v)),0.),70.)*(uSunC*s+uUp)*.9;r=mix(r,uGlow.rgb*(.6+rim*2.),uGlow.a*(.25+rim));o=tone(fin(r,P));}\n#endif\n"));(this.skinSh=new Sh("#define SHADOW\n","layout(location=0)in vec3 a;layout(location=1)in vec4 n;layout(location=2)in vec4 c;layout(location=3)in vec4 b;layout(location=4)in vec4 w;uniform vec4 uB[60];uniform mat4 uM;out vec3 N,P,L;out vec4 C;\n#ifdef SHADOW\nuniform vec4 uPl;\n#endif\nvoid main(){vec4 x=vec4(0.),y=vec4(0.),z=vec4(0.);for(int k=0;k<4;k++){int i=int(b[k])*3;x+=uB[i]*w[k];y+=uB[i+1]*w[k];z+=uB[i+2]*w[k];}vec4 p=vec4(a,1.);vec4 q=uM*vec4(dot(x,p),dot(y,p),dot(z,p),1.);N=mat3(uM)*vec3(dot(x.xyz,n.xyz),dot(y.xyz,n.xyz),dot(z.xyz,n.xyz));P=q.xyz;L=a;C=c;\n#ifdef SHADOW\nfloat h=dot(uPl.xyz,P)-uPl.w;P-=uSun*(max(h,0.)/max(dot(uPl.xyz,uSun),.12));P+=uPl.xyz*.035;\n#endif\ngl_Position=uVP*vec4(P,1.);}","in vec3 N,P,L;in vec4 C;uniform vec4 uGlow;\n#ifdef SHADOW\nuniform float uA;void main(){float d=distance(P,uEye);o=vec4(0.02,.025,.03,uA*exp(-d*uFog.x*1.4));}\n#else\nvoid main(){vec3 n=normalize(N),v=normalize(uEye-P);vec3 c=dec(C.rgb);float g=C.a;float f=1.-smoothstep(0.,.12,g);vec2 q=vec2(L.x*1.6+L.y*2.3,L.z*3.1-L.y*1.1);float h=texture(uNoise,q*1.7).b*.6+texture(uNoise,q*4.3).b*.4;c*=mix(1.,.48+1.04*h,f);n=normalize(n+f*(h-.5)*.55*vec3(.3,.6,.7));float s=shadow(P,n);float l=max(dot(n,uSun)*.9+.1,0.);vec3 r=c*(amb(n)+uSunC*l*s);float rim=pow(1.-max(dot(n,v),0.),3.);r+=rim*f*(uUp*.10+uSunC*s*.16*max(dot(-v,uSun)*.6+.5,0.))*(.4+c);r+=g*pow(max(dot(n,normalize(uSun+v)),0.),70.)*(uSunC*s+uUp)*.9;r=mix(r,uGlow.rgb*(.6+rim*2.),uGlow.a*(.25+rim));o=tone(fin(r,P));}\n#endif\n"));(this.gloss=new Sh("","layout(location=0)in vec3 a;layout(location=1)in vec4 n;layout(location=2)in vec4 c;uniform mat4 uM;out vec3 N,P;out vec4 C;void main(){vec4 p=uM*vec4(a,1.);P=p.xyz;N=mat3(uM)*n.xyz;C=c;gl_Position=uVP*p;}","in vec3 N,P;in vec4 C;void main(){vec3 n=normalize(N),v=normalize(uEye-P);vec3 c=dec(C.rgb);float g=C.a;vec3 r=reflect(-v,n);float fr=pow(1.-max(dot(n,v),0.),4.);vec3 env=mix(uDn*.5,uUp*1.5,smoothstep(-.15,.35,r.y))+uSunC*pow(max(dot(r,uSun),0.),40.)*1.5;float l=max(dot(n,uSun),0.);vec3 k=c*(amb(n)+uSunC*l*.8)*(1.-g*.5)+env*g*(mix(vec3(.05),c,step(.5,g))+fr*.4);o=tone(k);}"));(this.sky=new Sh("","out vec2 X;void main(){X=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(X,.99999,1.);}","in vec2 X;uniform vec3 uR,uU,uF,uTop;uniform float uCloud,uStar;void main(){vec3 d=normalize(uF+uR*X.x+uU*X.y);float h=max(d.y,0.);vec3 c=mix(uFogC,uTop,1.-exp(-h*5.));c=mix(c,fogc(d),exp(-h*7.));float s=max(dot(d,uSun),0.);vec3 sc=uSunC/max(max(uSunC.r,uSunC.g),uSunC.b);if(uStar<.5){c+=uFogS*(pow(s,18.)*.35+pow(s,180.)*.9)+sc*smoothstep(.99955,.9998,s)*9.;}else{vec3 m=uSun;float disc=smoothstep(.9990,.9992,s);float cr=texture(uNoise,d.xy*9.).r;c=mix(c,vec3(1.5,1.45,1.25)*(.6+.55*cr),disc);c+=vec3(.5,.55,.65)*(pow(s,200.)*.6+pow(s,24.)*.16);vec2 g=d.xz/(d.y+.35)*42.;vec2 id=floor(g);float r=fract(sin(dot(id,vec2(127.1,311.7)))*43758.5);vec2 f=fract(g)-.5;c+=step(.955,r)*smoothstep(.16,.0,length(f+vec2(r-.97,.98-r)*9.))*(.4+.6*fract(r*91.))*h*(.7+.3*sin(uT*3.+r*900.));}if(d.y>.01){vec2 p=d.xz/(d.y+.12);float a=texture(uNoise,p*.045+uT*.0006).a,b=texture(uNoise,p*.13-uT*.0009+a*.1).a,e=texture(uNoise,p*.36).a;float n=a*.60+b*.28+e*.12;float k=smoothstep(1.-uCloud,1.-uCloud+.22,n)*smoothstep(.01,.16,d.y);float th=smoothstep(1.-uCloud,1.3-uCloud,n);vec3 cc=mix(mix(uFogC,vec3(1.),.35)*(.9+.4*uSunC),uTop*.6+uUp*.45,th*.75);cc=mix(cc,uFogS*1.5,pow(s,6.)*.6*(1.-th));c=mix(c,cc,k*.85);}o=tone(c);}"));(this.water=new Sh("","layout(location=0)in vec3 a;out vec3 P;void main(){P=a;gl_Position=uVP*vec4(a,1.);}","in vec3 P;uniform vec3 uTop;void main(){vec3 v=normalize(P-uEye);vec2 t=vec2(uT*.018,uT*.012);float a=texture(uNoise,P.xz*.05+t).r+texture(uNoise,P.xz*.083-t.yx*1.4).r,b=texture(uNoise,P.zx*.05-t).r+texture(uNoise,P.zx*.09+t*1.3).r;vec3 n=normalize(vec3((a-1.)*.55,1.,(b-1.)*.55));vec3 r=reflect(v,n);r.y=abs(r.y);float f=.04+.96*pow(1.-max(dot(-v,n),0.),5.);vec3 sk=mix(fogc(r),uTop,1.-exp(-r.y*4.));float hz=smoothstep(.02,.16,r.y);sk=mix(sk*vec3(.30,.38,.34),sk,hz);vec3 c=mix(vec3(.015,.075,.085)*(uUp+uSunC*.5)*2.,sk,clamp(f*1.3+.08,0.,1.));c+=uSunC*pow(max(dot(r,uSun),0.),260.)*3.;c=mix(c,vec3(.62,.72,.82)*(amb(n)+uSunC*.4*max(uSun.y,0.)),uSnow*.9);o=tone(fin(c,P));}"));(this.mtn=new Sh("","layout(location=0)in vec3 a;layout(location=1)in vec4 n;layout(location=2)in vec4 c;uniform vec3 uO;out vec3 N,P;out vec4 C;void main(){P=a+uO;N=n.xyz;C=c;gl_Position=uVP*vec4(P,1.);gl_Position.z=min(gl_Position.z,gl_Position.w*.99998);}","in vec3 N,P;in vec4 C;uniform vec2 uMf;void main(){vec3 n=normalize(N);vec4 t=texture(uNoise,P.xz*.004+P.y*.003),t2=texture(uNoise,P.xz*.017+P.y*.02);vec3 c=dec(C.rgb)*(.55+.55*t.r+.45*t2.r);float s=clamp(C.a+uSnow*smoothstep(.30,.62,n.y+(t2.r-.5)*.7)+(t2.r-.5)*C.a,0.,1.);c=mix(c,vec3(.82,.87,.95),s);n=normalize(n+vec3(t2.r-.5,0.,t2.a-.5)*.45);vec3 r=c*(amb(n)+uSunC*max(dot(n,uSun),0.));vec3 v=P-uEye;float d=length(v);float f=1.-exp(-d*uMf.x);f=max(f,uMf.y*exp(-max(P.y,0.)*.010));o=tone(mix(r,fogc(v/d),f));}"));(this.dep=new Sh("","layout(location=0)in vec3 a;layout(location=5)in vec4 i;layout(location=6)in vec4 j;void main(){float q=cos(j.w),s=sin(j.w);vec3 p=a*i.w;p=vec3(p.x*q+p.z*s,p.y,p.z*q-p.x*s)+i.xyz;gl_Position=uSV*vec4(p,1.);}","void main(){o=vec4(1.);}"));(this.part=new Sh("","layout(location=0)in vec4 a;layout(location=1)in vec4 b;layout(location=2)in vec4 c;out vec2 Q;out vec4 C;flat out float K;void main(){Q=b.xy;K=b.z;C=c;gl_Position=uVP*vec4(a.xyz,1.);}","in vec2 Q;in vec4 C;flat in float K;void main(){float r=length(Q);float a;if(K<.5)a=smoothstep(1.,.0,r);else if(K<1.5){float n=texture(uNoise,Q*.23+C.a).r;a=smoothstep(1.,.2,r+(n-.5)*1.1);}else if(K<2.5){a=exp(-r*r*5.)+max(0.,1.-abs(Q.y)*14.)*max(0.,1.-abs(Q.x))*.6;}else{a=step(abs(Q.x)*1.5+abs(Q.y),1.);}if(a*C.a<.004)discard;vec3 c=C.rgb*uExp;c=sqrt(c/(1.+c*.45));o=vec4(c,a*C.a);}"));(this.noise=this.tex("noise.raw",true));(this.font=this.tex("font.raw",false));(this.pic=this.tex("bilder.raw",true));let t=new Int32Array(1);GL.glGenTextures(1,t,0);(this.shTex=t[0]);GL.glBindTexture(3553,this.shTex);GL.glTexImage2D(3553,0,33190,2048,2048,0,6402,5125,null);GL.glTexParameteri(3553,10241,9729);GL.glTexParameteri(3553,10240,9729);GL.glTexParameteri(3553,10242,33071);GL.glTexParameteri(3553,10243,33071);GL.glTexParameteri(3553,34892,34894);GL.glTexParameteri(3553,34893,515);GL.glGenFramebuffers(1,t,0);(this.shFbo=t[0]);GL.glBindFramebuffer(36160,this.shFbo);GL.glFramebufferTexture2D(36160,36096,3553,this.shTex,0);GL.glDrawBuffers(1,Int32Array.of(0),0);(this.shOk=(GL.glCheckFramebufferStatus(36160)===36053));GL.glBindFramebuffer(36160,this.target);GL.glGenBuffers(1,t,0);(this.partVbo=t[0]);}

tex(n,rep){let b=Mesh.buf(this.plat.load(n));let w=b.getInt();let h=b.getInt();let c=b.getInt();let t=new Int32Array(1);GL.glGenTextures(1,t,0);GL.glBindTexture(3553,t[0]);GL.glTexImage2D(3553,0,((c===1)?33321:32856),w,h,0,((c===1)?6403:6408),5121,b);GL.glGenerateMipmap(3553);GL.glTexParameteri(3553,10241,((c===1)?9729:9987));GL.glTexParameteri(3553,10240,9729);GL.glTexParameteri(3553,10242,(rep?10497:33071));GL.glTexParameteri(3553,10243,(rep?10497:33071));return t[0];}

setWorld(w){if(((this.world!==null)&&(this.world!==w))){this.world.free();}(this.world=w);w.upload();this.bake();}

reupload(){if((this.world!==null)){{this.world.upload();this.bake();}
}}

bake(){let s=this.world.sunDir;let a=new Float32Array(16);let D=420;M4.look(a,(s[0]*D),(8+(s[1]*D)),(62+(s[2]*D)),(-s[0]),(-s[1]),(-s[2]),0);M4.ortho(this.tmp,215,215,20,900);M4.mul(this.sv,this.tmp,a);if((!this.shOk)){return;}GL.glBindFramebuffer(36160,this.shFbo);GL.glViewport(0,0,2048,2048);GL.glDepthMask(true);GL.glColorMask(false,false,false,false);GL.glClear(256);GL.glEnable(2929);GL.glDepthFunc(515);GL.glDisable(2884);GL.glDisable(3042);GL.glEnable(32823);GL.glPolygonOffset(1.5,2);GL.glUseProgram(this.dep.id);this.dep.m("uSV",this.sv);for(let g of this.world.grps.a){if((g.shadow&&(!(g.mesh==="kirche")))){{let m=this.mesh(("p_"+g.mesh));m.bind();this.inst(g,0);GL.glDrawElementsInstanced(4,m.ni,5123,0,g.n);}
}}GL.glDisableVertexAttribArray(5);GL.glDisableVertexAttribArray(6);GL.glVertexAttrib4f(5,0,(-0.35),0,1);GL.glVertexAttrib4f(6,1,1,1,0);let cn=8;for(let c=0;(c<Math.imul(cn,cn));c++){this.chunk(c);}GL.glDisable(32823);GL.glColorMask(true,true,true,true);GL.glBindFramebuffer(36160,this.target);GL.glViewport(0,0,this.W,this.H);}

inst(g,first){GL.glBindBuffer(34962,g.vbo);GL.glVertexAttribPointer(5,4,5126,false,32,Math.imul(first,32));GL.glVertexAttribPointer(6,4,5126,false,32,(Math.imul(first,32)+16|0));GL.glEnableVertexAttribArray(5);GL.glEnableVertexAttribArray(6);GL.glVertexAttribDivisor(5,1);GL.glVertexAttribDivisor(6,1);}

chunk(c){let o=Math.imul(Math.imul(Math.imul(c,26),26),20);GL.glBindBuffer(34962,this.world.tvbo);GL.glBindBuffer(34963,this.world.tibo);GL.glVertexAttribPointer(0,3,5126,false,20,o);GL.glVertexAttribPointer(1,4,5120,true,20,(o+12|0));GL.glVertexAttribPointer(2,4,5121,true,20,(o+16|0));GL.glEnableVertexAttribArray(0);GL.glEnableVertexAttribArray(1);GL.glEnableVertexAttribArray(2);GL.glDisableVertexAttribArray(3);GL.glDisableVertexAttribArray(4);GL.glDrawElements(4,this.world.tn,5123,0);}

camera(ex,ey,ez,dx,dy,dz,roll,fov,near){(this.eye[0]=ex);(this.eye[1]=ey);(this.eye[2]=ez);(this.dir[0]=dx);(this.dir[1]=dy);(this.dir[2]=dz);(this.fov=fov);M4.look(this.view,ex,ey,ez,dx,dy,dz,roll);M4.persp(this.proj,fov,(this.W/this.H),near,3600);M4.mul(this.vp,this.proj,this.view);M4.frustum(this.fr,this.vp);(this.zoom=((Math.tan(0.4)/Math.tan((fov/2)))));}

use(s){GL.glUseProgram(s.id);let l=this.world.l;s.m("uVP",this.vp);s.m("uSV",this.sv);s.v("uEye",this.eye);s.v("uSun",this.world.sunDir);s.v("uSunC",l.sun);s.v("uUp",l.up);s.v("uDn",l.dn);s.v("uFogC",l.fogC);s.v("uFogS",l.fogS);let fk=(1/((1+(((this.zoom-1))*0.22))));s.f$Sffff("uFog",(l.fog*fk),(l.mist*fk),l.mistY,l.mistF);s.f$Sf("uT",this.time);s.f$Sf("uSnow",l.snow);s.f$Sf("uExp",l.exp);s.f$Sf("uShOn",(this.shOk?1:0));s.v("uWind",this.wind);s.i("uNoise",0);s.i("uShT",1);}

project(x,y,z,out){let w=((((this.vp[3]*x)+(this.vp[7]*y))+(this.vp[11]*z))+this.vp[15]);if((w<0.1)){return false;}(out[0]=(((((((((this.vp[0]*x)+(this.vp[4]*y))+(this.vp[8]*z))+this.vp[12]))/w)*0.5)+0.5)));(out[1]=(0.5-(((((((this.vp[1]*x)+(this.vp[5]*y))+(this.vp[9]*z))+this.vp[13]))/w)*0.5)));(out[2]=w);return true;}

scene(an,hideStand){GL.glBindFramebuffer(36160,this.target);GL.glViewport(0,0,this.W,this.H);GL.glDepthMask(true);GL.glStencilMask(255);GL.glClearColor(0.5,0.6,0.7,1);GL.glClear(17664);GL.glEnable(2929);GL.glDepthFunc(515);GL.glEnable(2884);GL.glCullFace(1029);GL.glFrontFace(2305);GL.glDisable(3042);GL.glDisable(2960);GL.glActiveTexture(33985);GL.glBindTexture(3553,this.shTex);GL.glActiveTexture(33984);GL.glBindTexture(3553,this.noise);(this.drawn=0);let l=this.world.l;this.use(this.skin);for(let a of an.a){if(this.vis(a)){{a.matrix(this.world);this.skin.m("uM",a.M);GL.glUniform4fv(this.skin.u("uB"),60,a.skin,0);if((a.s.id===12)){this.skin.f$Sffff("uGlow",1.4,1,0.35,(0.55+(0.25*M4.sin((this.time*4)))));}else{this.skin.f$Sffff("uGlow",1.6,0.9,0.3,a.glow);}a.m.bind();GL.glDrawElements(4,a.m.ni,5123,0);(this.drawn=(this.drawn+(a.m.ni/3|0))|0);}
}}let zl=(1+(((this.zoom-1))*0.55));for(let j=0;(j<28);j++){for(let i=0;(i<28);i++){{let c=(Math.imul(j,28)+i|0);let x=((((i+0.5))*35.714287)-500);let z=((((j+0.5))*35.714287)-500);let y=(this.world.cellY[c]+6);(this.cdist[c]=(Math.max(0,(M4.sqrt(((((x-this.eye[0]))*((x-this.eye[0])))+(((z-this.eye[2]))*((z-this.eye[2])))))-18))/zl));(this.cvis[c]=M4.sphere(this.fr,x,y,z,32));}
}}let q=((this.quality===0)?0.5:((this.quality===1)?0.75:1));this.use(this.obj);for(let g of this.world.grps.a){if((!g.grass)){{this.obj.f$Sf("uSway",g.sway);this.group(g,q,hideStand);}
}}this.use(this.terr);let cn=8;for(let c=0;(c<Math.imul(cn,cn));c++){{let x=(((((c%cn)+0.5))*125)-500);let z=(((((c/cn|0)+0.5))*125)-500);if(M4.sphere(this.fr,x,this.world.height(x,z),z,105)){{this.chunk(c);(this.drawn=(this.drawn+(this.world.tn/3|0))|0);}
}}
}this.use(this.grass);GL.glDisable(2884);for(let g of this.world.grps.a){if(g.grass){{this.grass.f$Sf("uSway",g.sway);this.grass.f$Sf("uCut",this.cut);this.grass.f$Sff("uFade",(((g.maxD*q)*zl)*0.7),((g.maxD*q)*zl));this.group(g,q,false);}
}}GL.glEnable(2884);this.use(this.mtn);this.mtn.f$Sfff("uO",0,(-4),0);this.mtn.f$Sff("uMf",l.mtnFog,l.mtnMist);let b=this.mesh("p_berge");b.bind();GL.glDrawElements(4,b.ni,5123,0);(this.drawn=(this.drawn+(b.ni/3|0))|0);this.use(this.sky);let t=Math.tan((this.fov/2));let asp=(this.W/this.H);this.sky.f$Sfff("uR",((this.view[0]*t)*asp),((this.view[4]*t)*asp),((this.view[8]*t)*asp));this.sky.f$Sfff("uU",(this.view[1]*t),(this.view[5]*t),(this.view[9]*t));this.sky.f$Sfff("uF",this.dir[0],this.dir[1],this.dir[2]);this.sky.v("uTop",l.top);this.sky.f$Sf("uCloud",l.cloud);this.sky.f$Sf("uStar",l.star);for(let i=0;(i<7);i++){GL.glDisableVertexAttribArray(i);}GL.glDrawArrays(4,0,3);if(l.lake){{this.use(this.water);this.water.v("uTop",l.top);GL.glBindBuffer(34962,this.world.wvbo);GL.glVertexAttribPointer(0,3,5126,false,0,0);GL.glEnableVertexAttribArray(0);GL.glDisable(2884);GL.glDrawArrays(4,0,this.world.wn);GL.glEnable(2884);}
}GL.glEnable(3042);GL.glBlendFunc(770,771);GL.glDepthMask(false);GL.glEnable(2960);GL.glStencilFunc(514,0,255);GL.glStencilOp(7680,7680,7682);GL.glDisable(2884);this.use(this.skinSh);this.skinSh.f$Sf("uA",((l.star>0)?0.55:0.5));let n=new Float32Array(3);for(let a of an.a){if((this.vis(a)&&(a.st!==6))){{this.world.normal(a.x,a.z,n);let y=this.world.height(a.x,a.z);this.skinSh.f$Sffff("uPl",n[0],n[1],n[2],(((n[0]*a.x)+(n[1]*y))+(n[2]*a.z)));this.skinSh.m("uM",a.M);GL.glUniform4fv(this.skinSh.u("uB"),60,a.skin,0);a.m.bind();GL.glDrawElements(4,a.m.ni,5123,0);}
}}GL.glDisable(2960);GL.glEnable(2884);GL.glDepthMask(true);GL.glDisable(3042);}

vis(a){return ((!a.gone)&&M4.sphere(this.fr,a.x,a.cy(),a.z,((a.m.radius*a.scale)+0.3)));}

group(g,q,hideStand){let near=this.mesh(("p_"+g.mesh));let far=((g.lod===null)?null:this.mesh(("p_"+g.lod)));let nc=784;let kz=(g.mesh==="kanzel");for(let pass=0;(pass<(((far===null)?1:2)));pass++){{let m=((pass===0)?near:far);let bound=false;let run=(-1);let mx=(g.maxD*(((g.grass||(g.maxD<200))?q:1)));let ld=(g.lodD*q);for(let c=0;(c<=nc);c++){{let in_=(((((c<nc)&&(g.start[(c+1|0)]>g.start[c]))&&this.cvis[c])&&(this.cdist[c]<mx))&&(((far===null)||(!!((this.cdist[c]<ld))===!!((pass===0))))));if(((c<nc)&&(g.start[(c+1|0)]===g.start[c]))){(in_=(run>=0));}if((in_&&(run<0))){(run=c);}else{if(((!in_)&&(run>=0))){{let a=g.start[run];let b=g.start[c];(run=(-1));if((b<=a)){continue;}if((!bound)){{m.bind();(bound=true);}
}if((kz&&hideStand)){{for(let k=a;(k<b);k++){if(((k-g.start[0]|0)>=0)){{let dx=(g.buf.get(Math.imul(k,8))-this.eye[0]);let dz=(g.buf.get((Math.imul(k,8)+2|0))-this.eye[2]);if((((dx*dx)+(dz*dz))<25)){continue;}this.inst(g,k);GL.glDrawElementsInstanced(4,m.ni,5123,0,1);}
}}}
}else{{this.inst(g,a);GL.glDrawElementsInstanced(4,m.ni,5123,0,(b-a|0));(this.drawn=(this.drawn+Math.imul((m.ni/3|0),((b-a|0))))|0);}
}}
}}}
}}
}GL.glDisableVertexAttribArray(5);GL.glDisableVertexAttribArray(6);}

one(mesh,x,y,z,yaw,s){if((!M4.sphere(this.fr,x,(y+1),z,5))){return;}this.use(this.obj);this.obj.f$Sf("uSway",0);let m=this.mesh(("p_"+mesh));m.bind();GL.glDisableVertexAttribArray(5);GL.glDisableVertexAttribArray(6);GL.glVertexAttrib4f(5,x,y,z,s);GL.glVertexAttrib4f(6,1,1,1,yaw);GL.glDrawElements(4,m.ni,5123,0);}

gloss$SAf(mesh,M){GL.glActiveTexture(33984);GL.glBindTexture(3553,this.noise);GL.glEnable(2884);GL.glDisable(3042);GL.glDepthMask(true);this.use(this.gloss);if(this.stage){{this.gloss.f$Sfff("uSun",(-0.45),0.62,(-0.64));this.gloss.f$Sfff("uSunC",2.3,2.1,1.8);this.gloss.f$Sfff("uUp",0.75,0.8,0.88);this.gloss.f$Sfff("uDn",0.34,0.3,0.25);this.gloss.f$Sf("uExp",1);}
}this.gloss.m("uM",M);let m=this.mesh(("p_"+mesh));m.bind();GL.glDrawElements(4,m.ni,5123,0);}

begin(){GL.glBindFramebuffer(36160,this.target);GL.glViewport(0,0,this.W,this.H);GL.glDepthMask(true);GL.glClearColor(0,0,0,1);GL.glClear(16640);}

show(a,x,y,z,yaw,sil){GL.glActiveTexture(33985);GL.glBindTexture(3553,this.shTex);GL.glActiveTexture(33984);GL.glBindTexture(3553,this.noise);GL.glEnable(2884);GL.glDepthMask(true);GL.glDisable(3042);let o=this.shOk;(this.shOk=false);this.use(this.skin);(this.shOk=o);this.skin.f$Sfff("uSun",(-0.45),0.62,(-0.64));this.skin.f$Sfff("uSunC",2.1,1.9,1.6);this.skin.f$Sfff("uUp",0.55,0.58,0.62);this.skin.f$Sfff("uDn",0.32,0.28,0.22);this.skin.f$Sffff("uFog",0,0,0,0);this.skin.f$Sf("uExp",1);M4.model(this.tmp,x,y,z,yaw,0,0,1);this.skin.m("uM",this.tmp);GL.glUniform4fv(this.skin.u("uB"),60,a.skin,0);if((sil>0)){{this.skin.f$Sfff("uSunC",0,0,0);this.skin.f$Sfff("uUp",0.015,0.02,0.015);this.skin.f$Sfff("uDn",0.01,0.01,0.01);}
}this.skin.f$Sffff("uGlow",0,0,0,0);a.m.bind();GL.glDrawElements(4,a.m.ni,5123,0);}

clearDepth(){GL.glDepthMask(true);GL.glClear(256);}

depth(on){if(on){GL.glEnable(2929);}else{GL.glDisable(2929);}}

pBegin(){this.pbuf.position(0);(this.pn=0);}

p(x,y,z,sz,kind,r,g,b,a,rot){if((this.pn>=1190)){return;}this.pn++;let c=(M4.cos(rot)*sz);let s=(M4.sin(rot)*sz);let rx=this.view[0];let ry=this.view[4];let rz=this.view[8];let ux=this.view[1];let uy=this.view[5];let uz=this.view[9];for(let i=0;(i<6);i++){{let k=((i<3)?i:((i===3)?2:((i===4)?1:3)));let qx=(Math.imul(((k&1)),2)-1|0);let qy=(Math.imul(((k>>1)),2)-1|0);let u=((qx*c)-(qy*s));let v=((qx*s)+(qy*c));this.pbuf.put(((x+(rx*u))+(ux*v))).put(((y+(ry*u))+(uy*v))).put(((z+(rz*u))+(uz*v))).put(0).put(qx).put(qy).put(kind).put(0).put(r).put(g).put(b).put(a);}
}}

pEnd(add){if((this.pn===0)){return;}this.pbuf.position(0);this.use(this.part);GL.glBindBuffer(34962,this.partVbo);GL.glBufferData(34962,Math.imul(Math.imul(this.pn,6),48),this.pbuf,35040);for(let i=0;(i<7);i++){if((i<3)){{GL.glVertexAttribPointer(i,4,5126,false,48,Math.imul(i,16));GL.glEnableVertexAttribArray(i);}
}else{GL.glDisableVertexAttribArray(i);}}GL.glEnable(3042);GL.glBlendFunc(770,(add?1:771));GL.glDepthMask(false);GL.glDisable(2884);GL.glDrawArrays(4,0,Math.imul(this.pn,6));GL.glDepthMask(true);GL.glDisable(3042);GL.glEnable(2884);(this.pn=0);this.pbuf.position(0);}

}
class UI$T{
constructor(){this.id=0;this.x=0;this.y=0;this.sx=0;this.sy=0;this.px=0;this.py=0;this.down=false;this.up=false;this.used=false;this.on=false;this.own=0;this.moved=0;}
}
class UI{
constructor(r){this.W=1280;this.pxH=0;this.dt=0;this.time=0;this.r=null;this.sh=null;this.vbo=0;this.b=ByteBuffer.allocateDirect(468000).order(ByteOrder.nativeOrder());this.n=0;this.gl=new Array(3).fill(null);this.glyph=new HashMap();this.asc=new Float32Array(3);this.alpha=1;this.ts=new ArrayList();(this.r=r);let ls=$split($utf8(r.plat.load("font.txt")),"\n");let m=$split(ls[0]," ");for(let i=0;(i<3);i++){(this.asc[i]=$parseFloat(m[i]));}for(let i=1;(i<ls.length);i++){{let q=$split(ls[i].trim()," ");if((q.length<9)){continue;}let f=new Float32Array(7);for(let k=0;(k<7);k++){(f[k]=$parseFloat(q[(k+2|0)]));}this.glyph.put((Math.imul($parseInt(q[0]),100000)+$parseInt(q[1])|0),f);}
}}
init(){(this.sh=new Sh("","layout(location=0)in vec4 a;layout(location=1)in vec4 b;layout(location=2)in vec4 c;layout(location=3)in vec4 d;uniform vec2 uS;out vec2 Q;out vec4 B,C;flat out vec2 D;void main(){Q=a.zw;B=b;C=c;D=d.xy;gl_Position=vec4(a.x/uS.x*2.-1.,1.-a.y/uS.y*2.,0.,1.);}","in vec2 Q;in vec4 B,C;flat in vec2 D;uniform sampler2D uFont,uPic;void main(){vec4 c=C;if(D.x<.5){vec2 q=abs(Q)-B.xy+B.z;float d=min(max(q.x,q.y),0.)+length(max(q,0.))-B.z;float a=1.-smoothstep(-D.y,D.y*.35,d);if(B.w>0.)a*=smoothstep(-B.w-D.y,-B.w+D.y*.35,d);c.a*=a;}else if(D.x<1.5){float t=texture(uFont,Q).r;float w=max(fwidth(t),.012)*.75;float a=smoothstep(.5-w,.5+w,t);if(B.w>0.){float e=smoothstep(.5-B.w-w,.5-B.w+w,t);c=vec4(mix(B.xyz,c.rgb,a),c.a*e);}else c.a*=a;}else if(D.x<2.5){vec4 t=texture(uPic,Q);c=vec4(t.rgb*c.rgb,t.a*c.a);if(B.x>.5){vec2 q=fract(Q*1024./204.)*2.-1.;c.a*=smoothstep(1.,.96,length(q));}}else{float r=length(Q);vec2 z=B.xy;float e=B.z;float in_=smoothstep(1.,1.-e*3.,r);float a=1.-in_;float vig=smoothstep(.72,1.,r)*.55;vec3 k=vec3(0.);float rim=smoothstep(.030,.0,abs(r-1.012))*.35;k+=vec3(.30,.32,.36)*rim;c=vec4(k,max(a,vig)*C.a);}if(c.a<.003)discard;o=c;}"));let t=new Int32Array(1);GL.glGenBuffers(1,t,0);(this.vbo=t[0]);}

touch(act,id,x,y){let t=null;for(let q of this.ts.a){if(((q.id===id)&&q.on)){(t=q);}}if((act===0)){{if((t!==null)){(t.on=false);}(t=new UI$T());(t.id=id);(t.sx=(t.x=(t.px=x)));(t.sy=(t.y=(t.py=y)));(t.down=true);(t.on=true);this.ts.add(t);}
}else{if((t!==null)){{(t.moved+=(Math.abs((x-t.x))+Math.abs((y-t.y))));(t.x=x);(t.y=y);if((act===2)){{(t.up=true);(t.on=false);}
}}
}}}

endInput(){for(let i=(this.ts.size()-1|0);(i>=0);i--){{let t=this.ts.get(i);(t.down=false);(t.px=t.x);(t.py=t.y);if((t.up||(!t.on))){this.ts.remove(i);}}
}}

dropInput(){for(let t of this.ts.a){(t.own=(-1));}}

static in(px,py,x,y,w,h){return ((((px>=x)&&(py>=y))&&(px<(x+w)))&&(py<(y+h)));}

press(id,x,y,w,h){for(let t of this.ts.a){if(((t.down&&(t.own===0))&&UI.in(t.x,t.y,x,y,w,h))){{(t.own=id);return true;}
}}return false;}

held(id){for(let t of this.ts.a){if(((t.own===id)&&((t.on||t.up)))){return t;}}return null;}

click(id,x,y,w,h){this.press(id,x,y,w,h);for(let t of this.ts.a){if((((t.up&&(t.own===id))&&UI.in(t.x,t.y,(x-12),(y-12),(w+24),(h+24)))&&(t.moved<60))){{(t.own=(-1));return true;}
}}return false;}

begin(w,h){(this.W=((w/h)*720));(this.pxH=(h|0));(this.n=0);this.b.position(0);(this.alpha=1);}

v(x,y,u,vv,a,bb,c,d,col,mode,soft){this.b.putFloat(x).putFloat(y).putFloat(u).putFloat(vv).putFloat(a).putFloat(bb).putFloat(c).putFloat(d);let al=(((((col>>>24|0))*this.alpha))|0);this.b.put((((col>>16))<<24>>24)).put((((col>>8))<<24>>24)).put((col<<24>>24)).put((al<<24>>24)).putFloat(mode).putFloat(soft).putFloat(0).putFloat(0);}

quad(x,y,w,h,u0,v0,u1,v1,a,bb,c,d,c1,c2,mode,soft){if((this.n>8990)){this.flush();}(this.n=(this.n+6)|0);this.v(x,y,u0,v0,a,bb,c,d,c1,mode,soft);this.v(x,(y+h),u0,v1,a,bb,c,d,c2,mode,soft);this.v((x+w),y,u1,v0,a,bb,c,d,c1,mode,soft);this.v((x+w),y,u1,v0,a,bb,c,d,c1,mode,soft);this.v(x,(y+h),u0,v1,a,bb,c,d,c2,mode,soft);this.v((x+w),(y+h),u1,v1,a,bb,c,d,c2,mode,soft);}

rect(x,y,w,h,rad,c){this.box(x,y,w,h,rad,c,c,0,1);}

grad(x,y,w,h,rad,c,c2){this.box(x,y,w,h,rad,c,c2,0,1);}

ring(x,y,w,h,rad,st,c){this.box(x,y,w,h,rad,c,c,st,1);}

shadow(x,y,w,h,rad,soft,c){this.box(x,y,w,h,rad,c,c,0,soft);}

box(x,y,w,h,rad,c,c2,st,soft){let hw=(w/2);let hh=(h/2);let e=(soft+1);this.quad((x-e),(y-e),(w+(2*e)),(h+(2*e)),((-hw)-e),((-hh)-e),(hw+e),(hh+e),hw,hh,Math.min(rad,Math.min(hw,hh)),st,c,c2,0,soft);}

circle(cx,cy,rad,c){this.rect((cx-rad),(cy-rad),(rad*2),(rad*2),rad,c);}

circleRing(cx,cy,rad,st,c){this.ring((cx-rad),(cy-rad),(rad*2),(rad*2),rad,st,c);}

pic(i,x,y,s,tint){let k=0.19921875;let u=(((i%5))*k);let vv=(((i/5|0))*k);let e=9.765625E-4;this.quad(x,y,s,s,(u+e),(vv+e),((u+k)-e),((vv+k)-e),(((i>=20)&&(s>200))?0:1),0,0,0,tint,tint,2,0);}

scope(cx,cy,rad,feather){let a=(this.W/rad);let bb=(720/rad);this.quad((cx-this.W),(cy-720),(2*this.W),1440,(-a),(-bb),a,bb,feather,0,feather,0,(-1),(-1),3,0);}

g(f,ch){let q=this.glyph.get((Math.imul(f,100000)+ch|0));return ((q!==null)?q:this.glyph.get((Math.imul(f,100000)+63|0)));}

width(f,s,size){let w=0;for(let i=0;(i<s.length);i++){(w+=this.g(f,s.charCodeAt(i))[6]);}return ((w*size)/UI.BASE[f]);}

text$iSfffii(f,s,x,y,size,col,al){this.text$iSfffiifi(f,s,x,y,size,col,al,0,0);}

text$iSfffiifi(f,s,x,y,size,col,al,out,oc){let k=(size/UI.BASE[f]);if((al>0)){(x-=(this.width(f,s,size)*(((al===1)?0.5:1))));}for(let i=0;(i<s.length);i++){{let q=this.g(f,s.charCodeAt(i));if((q[2]>0)){this.quad((x+(q[4]*k)),(y+(q[5]*k)),(q[2]*k),(q[3]*k),(q[0]/1024),(q[1]/1024),(((q[0]+q[2]))/1024),(((q[1]+q[3]))/1024),((((oc>>16)&255))/255),((((oc>>8)&255))/255),(((oc&255))/255),out,col,col,1,0);}(x+=(q[6]*k));}
}}

icon(i,cx,cy,size,col){this.iconO(i,cx,cy,size,col,0,0);}

iconO(i,cx,cy,size,col,out,oc){let q=this.g(2,i);let k=(size/UI.BASE[2]);let w=(q[2]*k);let h=(q[3]*k);this.quad((cx-(w/2)),(cy-(h/2)),w,h,(q[0]/1024),(q[1]/1024),(((q[0]+q[2]))/1024),(((q[1]+q[3]))/1024),((((oc>>16)&255))/255),((((oc>>8)&255))/255),(((oc&255))/255),out,col,col,1,0);}

wrap$iSffffif(f,s,x,y,w,size,col,lh){return this.wrap$iSffffifi(f,s,x,y,w,size,col,lh,0);}

wrap$iSffffifi(f,s,x,y,w,size,col,lh,al){let y0=y;let line="";for(let par of $split(s,"\n")){{(line="");for(let wd of $split(par," ")){{let t=((line.length===0)?wd:((line+" ")+wd));if(((this.width(f,t,size)>w)&&(line.length>0))){{if((col!==0)){this.text$iSfffii(f,line,((al===1)?(x+(w/2)):x),y,size,col,al);}(y+=(size*lh));(line=wd);}
}else{(line=t);}}
}if((col!==0)){this.text$iSfffii(f,line,((al===1)?(x+(w/2)):x),y,size,col,al);}(y+=(size*lh));}
}return (y-y0);}

flush(){if((this.n===0)){return;}this.b.position(0);GL.glUseProgram(this.sh.id);this.sh.f$Sff("uS",this.W,720);this.sh.i("uFont",0);this.sh.i("uPic",1);GL.glActiveTexture(33985);GL.glBindTexture(3553,this.r.pic);GL.glActiveTexture(33984);GL.glBindTexture(3553,this.r.font);GL.glDisable(2929);GL.glDisable(2884);GL.glEnable(3042);GL.glBlendFuncSeparate(770,771,1,771);GL.glBindBuffer(34962,this.vbo);GL.glBufferData(34962,Math.imul(this.n,52),this.b,35040);GL.glVertexAttribPointer(0,4,5126,false,52,0);GL.glVertexAttribPointer(1,4,5126,false,52,16);GL.glVertexAttribPointer(2,4,5121,true,52,32);GL.glVertexAttribPointer(3,4,5126,false,52,36);for(let i=0;(i<7);i++){if((i<4)){GL.glEnableVertexAttribArray(i);}else{GL.glDisableVertexAttribArray(i);}}GL.glDrawArrays(4,0,this.n);GL.glDisable(3042);(this.n=0);this.b.position(0);}

panel(x,y,w,h){this.shadow(x,(y+5),w,h,20,16,1879048192);this.grad(x,y,w,h,18,(-231068899),(-232515054));this.ring((x+4),(y+4),(w-8),(h-8),14,1.6,(-1863733180));}

paper(x,y,w,h){this.shadow(x,(y+5),w,h,16,14,1879048192);this.grad(x,y,w,h,14,(-463146),(-1517646));this.ring((x+5),(y+5),(w-10),(h-10),10,1.5,1887459886);}

btn(id,x,y,w,h,s,ic,style){let dis=(style<0);let t=this.held(id);let dn=((((t!==null)&&t.on)&&UI.in(t.x,t.y,(x-12),(y-12),(w+24),(h+24)))&&(!dis));let o=(dn?4:0);let a;let c;let e;let tx;if((style===1)){{(a=(-802214));(c=(-2387160));(e=(-7710958));(tx=(-14016488));}
}else{if((style===2)){{(a=(-2533569));(c=(-5229276));(e=(-9823728));(tx=(-2844));}
}else{if(dis){{(a=(-9804454));(c=(-11120054));(e=(-13290964));(tx=(-5199206));}
}else{{(a=(-9729460));(c=(-11769034));(e=(-14008802));(tx=(-1818));}
}}}this.shadow(x,(y+7),w,h,16,8,1610612736);this.rect(x,(y+6),w,h,15,e);this.grad(x,(y+o),w,h,15,a,c);this.ring((x+2),((y+o)+2),(w-4),(h-4),13,1.5,1090519039);let sz=Math.min((h*0.46),34);let tw=this.width(1,s,sz);let iw=((ic>=0)?(sz*1.35):0);if(((tw+iw)>(w-20))){{(sz*=(((w-20))/((tw+iw))));(tw=this.width(1,s,sz));(iw=((ic>=0)?(sz*1.35):0));}
}let x0=(x+((((w-tw)-iw))/2));if((ic>=0)){this.icon(ic,((x0+(sz*0.5))+(((s.length===0)?(iw*0.13):0))),((y+(h/2))+o),(sz*1.15),tx);}this.text$iSfffii(1,s,(x0+iw),(((y+(h/2))-(sz*0.62))+o),sz,tx,0);let k=this.click(id,x,y,w,h);return (k&&(!dis));}

round(id,cx,cy,rad,ic,isz,on,col){let t=this.held(id);let dn=((t!==null)&&t.on);let q=(rad*((dn?0.93:1)));this.circle(cx,(cy+3),(q+2),1342177280);this.grad((cx-q),(cy-q),(2*q),(2*q),q,(on?(-521555900):(-1473629404)),(on?(-524255454):(-1475012078)));this.circleRing(cx,cy,(q-2),2.2,(on?(-6488):(-1325995054)));this.icon(ic,cx,cy,isz,(on?(-14016488):col));return this.press(id,((cx-rad)-6),((cy-rad)-6),((rad*2)+12),((rad*2)+12));}

}
class Hunt$Prop{
constructor(m,x,y,z,yaw,s,rad,cy,k){this.mesh=null;this.x=0;this.y=0;this.z=0;this.yaw=0;this.s=0;this.rad=0;this.cy=0;this.vy=0;this.vx=0;this.vz=0;this.t=0;this.kind=0;this.dead=false;this.fixed=false;(this.mesh=m);(this.x=x);(this.y=y);(this.z=z);(this.yaw=yaw);(this.s=s);(this.rad=rad);(this.cy=cy);(this.kind=k);}
}
class Hunt$P{
constructor(){this.x=0;this.y=0;this.z=0;this.vx=0;this.vy=0;this.vz=0;this.t=0;this.life=0;this.s=0;this.ds=0;this.r=0;this.g=0;this.b=0;this.a=0;this.grav=0;this.kind=0;}
}
class Hunt$B{
constructor(){this.x=0;this.y=0;this.z=0;this.vx=0;this.vy=0;this.vz=0;this.t=0;this.ox=0;this.oz=0;}
}
class Hunt$Msg{
constructor(s,c){this.s=null;this.c=0;this.t=0;(this.s=s);(this.c=c);}
}
class Hunt{
constructor(g,w,m,mode){this.g=null;this.r=null;this.ui=null;this.sv=null;this.w=null;this.ms=null;this.mode=0;this.R=new Random();this.an=new ArrayList();this.got=null;this.ammo=0;this.score=0;this.misses=0;this.unclean=0;this.kills=0;this.protectedHits=0;this.earned=0;this.combo=0;this.time=0;this.limit=0;this.over=false;this.won=false;this.overT=0;this.overTxt="";this.yaw=0;this.pitch=0;this.zoom=6;this.ads=0;this.breath=1;this.swayT=0;this.recoil=0;this.kick=0;this.cyc=9;this.fade=1;this.scoped=false;this.holding=false;this.firstCine=true;this.stand=0;this.wantStand=(-1);this.baseYaw=0;this.eye=new Float32Array(3);this.vx=0;this.vy=0;this.windA=0;this.windS=0;this.callCd=0;this.spawnT=3;this.hintT=14;this.ranged=0;this.rangeT=0;this.aim=null;this.aimT=0;this.shake=0;this.props=new ArrayList();this.sled=null;this.sledT=(45+(this.R.nextFloat()*50));this.team=new ArrayList();this.ps=new ArrayList();this.bs=new ArrayList();this.msgs=new ArrayList();this.talk=null;this.talkWho=0;this.talkT=0;this.card=null;this.cardPts=0;this.cardT=0;this.cardMedal=null;this.cine=null;this.cn=0;this.cT=0;this.cDur=0;this.cAfter=(-1);this.cA=null;this.cZone=0;this.cDist=0;this.cSide=new Float32Array(3);this.rings=new Int32Array(64);this.nr=0;this.dv=new Float32Array(3);this.cp=new Float32Array(3);this.cq=new Float32Array(3);this.tmpL=new ArrayList();this.pr=new Float32Array(3);(this.g=g);(this.r=g.r);(this.ui=g.ui);(this.sv=g.sv);(this.w=w);(this.ms=m);(this.mode=mode);(this.got=new Int32Array(((m===null)?0:m.ids.length)));(this.ammo=((m!==null)?m.ammo:((mode===2)?12:10)));if((((m!==null)&&(this.sv.diff===0))&&(m.ammo>1))){(this.ammo=(this.ammo+3)|0);}(this.limit=((m!==null)?(m.time*(((this.sv.diff===0)?1.4:1))):0));(this.stand=((m!==null)?m.stand:0));(this.windA=(this.R.nextFloat()*6.28));(this.windS=(w.l.wind*((0.4+(this.R.nextFloat()*1.1)))));if((mode===2)){(this.windS=(this.R.nextFloat()*4));}this.place$i(this.stand);this.scene();if((mode===2)){this.range();}else{{for(let i=0;(i<6);i++){this.spawn(true);}this.ambient();}
}if((m!==null)){this.say(20,((m.cnt.length>1)?"Waidmannsheil! Links oben siehst du, was noch fehlt.":"Waidmannsheil!"));}else{if((mode===1)){this.say(19,"Wuff! Freie Pirsch: Jeder Treffer bringt Patronen zurück. Blattschuss gibt zwei!");}else{this.say(20,"Zwölf Schuss! Fünf Scheiben und der laufende Keiler. Die 10 ist gelb.");}}}
place$i(s){(this.stand=s);let p=this.w.l.stands[s];(this.eye[0]=p[0]);(this.eye[2]=p[1]);(this.eye[1]=((this.w.height(p[0],p[1])+4.6)+1.3));(this.baseYaw=Math.atan2((0-p[0]),(72-p[1])));(this.yaw=this.baseYaw);(this.pitch=(-0.05));}

scene(){for(let i=0;(i<2);i++){{let q=this.place$fffz(45,170,0.5,false);if((q!==null)){this.props.add(new Hunt$Prop("zwerg",q[0],(this.w.height(q[0],q[1])-0.02),q[1],(Math.atan2((this.eye[0]-q[0]),(this.eye[2]-q[1]))+((this.R.nextFloat()-0.5))),1.15,0.2,0.36,0));}}
}if((this.w.l.snow>0)){{let q=this.place$fffz(50,120,0.3,false);if((q!==null)){{this.props.add(new Hunt$Prop("schneemann",q[0],(this.w.height(q[0],q[1])-0.1),q[1],Math.atan2((this.eye[0]-q[0]),(this.eye[2]-q[1])),1,0.55,1,1));}
}}
}if((!this.w.l.lake)){for(let i=0;(i<4);i++){{let x=(((-70)+(((Math.imul(i,2)+1|0))*3.3))+(1.5*M4.cos((-0.24))));let z=((26+(((Math.imul(i,2)+1|0))*0.8))+0.357);this.props.add(new Hunt$Prop("flasche",x,(this.w.height(((-70)+(((Math.imul(i,2)+1|0))*3.3)),(26+(((Math.imul(i,2)+1|0))*0.8)))+1.04),z,(this.R.nextFloat()*6),1.25,0.11,0.19,2));}
}}}

range(){let d=Float32Array.of(60,100,140,180,225);let a=Float32Array.of((-0.2),0.1,(-0.08),0.22,0.03);this.props.clear();for(let i=0;(i<5);i++){{let x=(this.eye[0]+(M4.sin((this.baseYaw+a[i]))*d[i]));let z=(this.eye[2]+(M4.cos((this.baseYaw+a[i]))*d[i]));let y=this.w.height(x,z);for(let k=0;((k<14)&&(this.w.ray(this.eye[0],this.eye[1],this.eye[2],x,(y+1),z,true)<1));k++){{(a[i]+=0.025);(x=(this.eye[0]+(M4.sin((this.baseYaw+a[i]))*d[i])));(z=(this.eye[2]+(M4.cos((this.baseYaw+a[i]))*d[i])));(y=this.w.height(x,z));}
}let p=new Hunt$Prop("scheibe",x,y,z,Math.atan2((this.eye[0]-x),(this.eye[2]-z)),1,0.5,1.25,4);(p.fixed=true);this.props.add(p);}
}let p=new Hunt$Prop("keilerscheibe",0,0,0,3.14159,1,0.5,0.8,5);(p.fixed=true);this.props.add(p);}

place$fffz(d0,d1,spread,wet){for(let i=0;(i<60);i++){{let d=(d0+(((d1-d0))*this.R.nextFloat()));let a=(this.baseYaw+((((this.R.nextFloat()-0.5))*2)*spread));let x=(this.eye[0]+(M4.sin(a)*d));let z=(this.eye[2]+(M4.cos(a)*d));if(((((this.w.forest(x,z)>0.3)||this.w.water(x,z))||(Math.abs(x)>230))||(z>250))){continue;}if((this.w.obstacle(x,z,1.5)!==null)){continue;}if((this.w.ray(this.eye[0],this.eye[1],this.eye[2],x,(this.w.height(x,z)+0.45),z,false)<1)){continue;}return Float32Array.of(x,z);}
}return null;}

make(id,x,z){let a=new Animal(Spec.S[id],this.r.mesh(("m_"+Spec.S[id].mesh)),x,z,(this.R.nextFloat()*6.28));(a.y=this.w.height(x,z));(a.t=(1+(this.R.nextFloat()*6)));(a.age=(this.R.nextFloat()*50));this.an.add(a);return a;}

ambient(){if(this.w.l.lake){{for(let i=0;(i<3);i++){{let q=this.place$fffz(70,190,0.6,false);if((q!==null)){this.make(17,q[0],q[1]);}}
}let a=this.make(18,0,60);(a.st=6);(a.alt=48);(a.orbit=(this.R.nextFloat()*6));}
}}

alive(id){let n=0;for(let a of this.an.a){if((((((a.s.id===id)&&a.alive())&&(!a.gone))&&(a.st!==3))&&(a.st!==4))){n++;}}return n;}

spawn(start){if((this.mode===2)){return;}let n=0;for(let a of this.an.a){if(((a.alive()&&a.s.legal)&&(!a.gone))){n++;}}let id=(-1);if((this.ms!==null)){for(let i=0;(i<this.ms.ids.length);i++){if(((this.got[i]<this.ms.cnt[i])&&(this.alive(this.ms.ids[i])<Math.min(((this.ms.cnt[i]-this.got[i]|0)+((((this.ms.ids[i]===12)||(this.ms.ids[i]===11))?0:1))|0),4)))){{(id=this.ms.ids[i]);if((this.R.nextFloat()<0.6)){break;}}
}}}if((id<0)){{if(((n>=7)||(((this.ms!==null)&&this.ms.drive)))){return;}let f=Hunt.FAUNA[this.g.lvlOf(this.w)];(id=f[this.R.nextInt(f.length)]);if((this.R.nextFloat()<0.035)){(id=16);}else{if((((this.mode===1)&&(this.R.nextFloat()<0.045))&&(this.alive(12)===0))){(id=12);}else{if((((this.mode===1)&&(this.R.nextFloat()<0.05))&&(!this.w.l.lake))){(id=11);}}}}
}let s=Spec.S[id];let mn=((((this.ms!==null)&&(this.ms.minDist>0))&&(this.R.nextFloat()<0.8))?(this.ms.minDist+12|0):((s.kgB<12)?45:75));let mx=Math.max((mn+50),((s.kgB<12)?130:235));let drive=((this.ms!==null)&&this.ms.drive);if(drive){{let side=(this.R.nextBoolean()?1:(-1));let d=(60+(this.R.nextFloat()*75));let a0=(this.baseYaw-(side*1));let a1=(this.baseYaw+(side*1));let x=(this.eye[0]+((M4.sin(a0)*d)*1.25));let z=(this.eye[2]+((M4.cos(a0)*d)*1.25));let a=this.make(id,x,z);(a.driven=true);(a.tx=(this.eye[0]+((M4.sin(a1)*d)*1.3)));(a.tz=(this.eye[2]+((M4.cos(a1)*d)*1.3)));(a.st=1);(a.yaw=Math.atan2((a.tx-x),(a.tz-z)));if((this.R.nextFloat()<0.35)){{let f=this.make(15,(x-(M4.sin(a.yaw)*3)),(z-(M4.cos(a.yaw)*3)));(f.driven=true);(f.tx=a.tx);(f.tz=a.tz);(f.st=1);(f.yaw=a.yaw);}
}return;}
}let q=this.place$fffz(mn,mx,0.62,false);if((q===null)){(q=this.place$fffz(45,200,0.9,false));}if((q===null)){return;}let x=q[0];let z=q[1];let walkIn=(!start);if(walkIn){{let bx=x;let bz=z;for(let i=0;(i<24);i++){{let a=(this.R.nextFloat()*6.28);for(let d=12;(d<90);(d+=8)){{let ex=(x+(M4.sin(a)*d));let ez=(z+(M4.cos(a)*d));if((this.w.water(ex,ez)||(M4.sqrt(((((ex-this.eye[0]))*((ex-this.eye[0])))+(((ez-this.eye[2]))*((ez-this.eye[2])))))<45))){break;}if(((this.w.forest(ex,ez)>0.55)||(this.w.ray(this.eye[0],this.eye[1],this.eye[2],ex,(this.w.height(ex,ez)+1),ez,true)<1))){{(bx=ex);(bz=ez);(i=99);break;}
}}
}}
}(x=bx);(z=bz);}
}let a=this.make(id,x,z);(a.tx=q[0]);(a.tz=q[1]);if(walkIn){{(a.st=1);(a.yaw=Math.atan2((a.tx-x),(a.tz-z)));}
}else{(a.st=((this.R.nextFloat()<0.7)?0:2));}let kid=(((id===3)&&(this.R.nextFloat()<0.6))?14:(((id===9)&&(this.R.nextFloat()<0.35))?15:(((id===8)&&(this.R.nextFloat()<0.6))?7:(((id===5)&&(this.R.nextFloat()<0.4))?5:(((id===10)&&(this.R.nextFloat()<0.5))?10:(-1))))));let kn=((kid===15)?(2+this.R.nextInt(2)|0):1);if((kid>=0)){for(let i=0;(i<kn);i++){{let ang=(this.R.nextFloat()*6.28);let rr=(1.5+(this.R.nextFloat()*4));let kx=(x+(M4.sin(ang)*rr));let kz=(z+(M4.cos(ang)*rr));if(this.w.water(kx,kz)){continue;}let k=this.make(kid,kx,kz);(k.leader=a);(k.st=a.st);(k.tx=(q[0]+(M4.sin(ang)*rr)));(k.tz=(q[1]+(M4.cos(ang)*rr)));(k.yaw=a.yaw);}
}}}

say(who,s){(this.talk=s);(this.talkWho=who);(this.talkT=(3.2+(s.length*0.055)));if((who===19)){this.snd$Sf("wuff",0.5);}}

snd$Sf(n,v){if(this.sv.snd){this.g.plat.sound(n,M4.clamp(v,0,1),1);}}

snd$Sff(n,v,rate){if(this.sv.snd){this.g.plat.sound(n,M4.clamp(v,0,1),rate);}}

msg(s,c){this.msgs.add(new Hunt$Msg(s,c));while((this.msgs.size()>3)){this.msgs.remove(0);}}

left(i){return (this.ms.cnt[i]-this.got[i]|0);}

update(real){let dt=real;let adt=dt;let cin=(this.cine!==null);if(cin){{(adt=((this.cAfter<0)?(dt*0.05):(dt*0.42)));}
}(this.time+=(cin?0:dt));(this.swayT+=dt);if((this.wantStand<0)){(this.fade=Math.max(0,(this.fade-(dt*2))));}(this.cyc+=(cin?0:dt));(this.r.time+=((cin&&(this.cAfter<0))?(dt*0.1):dt));(this.windA+=((M4.sin((this.time*0.11))*dt)*0.02));let gust=(this.windS*((1+(0.25*M4.sin((this.time*0.5))))));(this.r.wind[0]=((M4.sin(this.windA)*gust)*0.13));(this.r.wind[1]=((M4.cos(this.windA)*gust)*0.13));(this.shake=Math.max(0,(this.shake-(dt*3))));(this.recoil*=Math.exp(((-dt)*7)));(this.kick*=Math.exp(((-dt)*9)));if(((!cin)&&(!this.over))){{if(((this.limit>0)&&(this.time>this.limit))){this.end(false,"Die Zeit ist um!");}(this.spawnT-=dt);if((this.spawnT<0)){{(this.spawnT=(((this.ms!==null)&&this.ms.drive)?(3.5+(this.R.nextFloat()*3)):(4+(this.R.nextFloat()*5))));this.spawn(false);}
}(this.hintT-=dt);(this.callCd-=dt);}
}for(let i=(this.an.size()-1|0);(i>=0);i--){{let a=this.an.get(i);let tgt=(cin&&(a===this.cA));this.think(a,((tgt&&(this.cAfter<0))?0:adt));a.pose(((tgt&&(this.cAfter<0))?0:adt));if(a.gone){this.an.remove(i);}}
}this.props$f(adt);this.bullets((cin?0:dt));this.parts(adt);if(cin){this.cine$f(dt);}if(((this.wantStand>=0)&&(this.fade>=0.98))){{this.place$i(this.wantStand);(this.wantStand=(-1));(this.hintT=6);for(let i=0;(i<2);i++){this.spawn(true);}}
}if((this.wantStand>=0)){(this.fade=Math.min(1,(this.fade+(dt*5))));}for(let i=(this.msgs.size()-1|0);(i>=0);i--){if((((this.msgs.get(i).t+=dt))>2.4)){this.msgs.remove(i);}}(this.talkT-=dt);(this.cardT-=dt);if(this.over){(this.overT+=dt);}if(((((((!this.over)&&(!cin))&&this.bs.isEmpty())&&(this.ammo<=0))&&(this.cyc>1.2))&&(!this.pendingWound()))){{if((this.mode===2)){this.end(true,"Serie beendet");}else{if((this.mode===1)){this.end(true,"Patronen verschossen");}else{this.end(false,"Keine Patronen mehr!");}}}
}if((((this.hintT<0)&&(!this.over))&&(this.mode!==2))){{(this.hintT=22);let b=null;let bd=1000000000;for(let a of this.an.a){if(((a.alive()&&this.want(a))&&(!a.spotted))){{let d=this.d2(a.x,a.z);if((d<bd)){{(bd=d);(b=a);}
}}
}}if((b!==null)){{let da=M4.wrap((Math.atan2((b.x-this.eye[0]),(b.z-this.eye[2]))-this.yaw));let wo=((da>0.28)?"links":((da<(-0.28))?"rechts":"genau vor dir"));this.say(19,(((("Wuff! Da "+(((Math.abs(da)>0.28)?(wo+" drüben"):wo)))+" riecht's nach ")+b.s.name)+"!"));(b.bay=true);}
}}
}}

pendingWound(){for(let a of this.an.a){if((a.st===4)){return true;}}return false;}

d2(x,z){return ((((x-this.eye[0]))*((x-this.eye[0])))+(((z-this.eye[2]))*((z-this.eye[2]))));}

want(a){if((!a.s.legal)){return false;}if((this.ms===null)){return true;}for(let i=0;(i<this.ms.ids.length);i++){if(((this.ms.ids[i]===a.s.id)&&(this.got[i]<this.ms.cnt[i]))){return true;}}return false;}

flee(a,fx,fz){if(((((!a.alive())||(a.st===4))||a.driven)||(a.s.id===18))){return;}if(a.s.bird){{(a.st=6);(a.alt=0);(a.t=0);(a.yaw=(Math.atan2((a.x-fx),(a.z-fz))+((this.R.nextFloat()-0.5))));if((a.s.call!==null)){this.snd$Sf(a.s.call,0.5);}return;}
}let best=(-1000000000);for(let i=0;(i<14);i++){{let an_=(this.R.nextFloat()*6.28);let d=(50+(this.R.nextFloat()*90));let x=(a.x+(M4.sin(an_)*d));let z=(a.z+(M4.cos(an_)*d));let q=(((((this.w.forest(x,z)*60)+(M4.sqrt(((((x-fx))*((x-fx)))+(((z-fz))*((z-fz)))))*0.6))-(d*0.25))-((this.w.water(x,z)?200:0)))-(((M4.sqrt(((x*x)+(z*z)))>260)?200:0)));if((q>best)){{(best=q);(a.tx=x);(a.tz=z);}
}}
}if(((((a.st!==3)&&(a.s.call!==null))&&(this.R.nextFloat()<0.5))&&(!(a.s.call==="roehren")))){this.snd$Sf(a.s.call,0.45);}(a.st=3);(a.t=0);}

noise(x,z,loud,shot){let df=((this.sv.diff===0)?0.6:((this.sv.diff===2)?1.35:1));for(let a of this.an.a){{if((!a.alive())){continue;}let d=M4.sqrt(((((a.x-x))*((a.x-x)))+(((a.z-z))*((a.z-z)))));let k=(((loud*df)*a.s.shy)*((1.35-M4.clamp((d/230),0,1))));(a.scare+=(k*((0.7+(this.R.nextFloat()*0.6)))));if((a.scare>1)){this.flee(a,(shot?this.eye[0]:x),(shot?this.eye[2]:z));}else{if((((((k>0.12)&&(a.st!==3))&&(a.st!==4))&&(a.st!==6))&&(!a.driven))){{(a.st=2);(a.t=(2.5+(this.R.nextFloat()*4)));}
}}}
}}

think(a,dt){(a.age+=dt);(a.glow=0);if((a.st===5)){{(a.speed=0);(a.y=this.w.height(a.x,a.z));(a.t+=dt);return;}
}(a.scare=Math.max(0,(a.scare-(dt*0.035))));let want=0;let tx=a.tx;let tz=a.tz;(a.t-=dt);(a.callT-=dt);if((a.callT<0)){{(a.callT=(18+(this.R.nextFloat()*40)));if(((((a.s.call!==null)&&(a.st!==3))&&(!this.over))&&((((a.s.id===8)||(a.s.id===17))||(this.R.nextFloat()<0.35))))){{let d=M4.sqrt(this.d2(a.x,a.z));if((a.s.id===17)){this.snd$Sf((this.R.nextBoolean()?"muh":"glocke"),(0.55*((1.1-(d/300)))));}else{this.snd$Sf(a.s.call,(0.6*((1.15-(d/330)))));}if((a.s.id===8)){(a.bay=true);}}
}}
}if((a.s.id===18)){{(a.orbit+=(dt*0.1));let rr=78;let nx=(M4.sin(a.orbit)*rr);let nz=(70+(M4.cos(a.orbit)*rr));if((dt>0)){(a.yaw=Math.atan2((nx-a.x),(nz-a.z)));}(a.x=nx);(a.z=nz);(a.y=(42+(M4.sin((a.orbit*2))*6)));(a.speed=6);return;}
}switch(a.st){case 0:if((a.t<0)){{if((this.R.nextFloat()<0.45)){{(a.st=2);(a.t=(1.5+(this.R.nextFloat()*3.5)));}
}else{{(a.st=1);for(let i=0;(i<12);i++){{let an_=(this.R.nextFloat()*6.28);let d=(((a.small()?4:8))+(this.R.nextFloat()*((a.small()?14:26))));let bx=(((a.leader!==null)&&a.leader.alive())?a.leader.x:a.x);let bz=(((a.leader!==null)&&a.leader.alive())?a.leader.z:a.z);if((a.leader!==null)){(d=(2+(this.R.nextFloat()*5)));}let x=(bx+(M4.sin(an_)*d));let z=(bz+(M4.cos(an_)*d));if((((this.w.forest(x,z)<0.5)&&(!this.w.water(x,z)))&&(this.d2(x,z)>1444))){{(a.tx=x);(a.tz=z);break;}
}}
}}
}}
}break;case 2:if((a.t<0)){{(a.st=0);(a.t=(4+(this.R.nextFloat()*9)));}
}break;case 1:{let dx=(a.tx-a.x);let dz=(a.tz-a.z);let d=((dx*dx)+(dz*dz));(want=(a.driven?(a.s.run*((0.62+(0.1*M4.sin(a.age))))):(a.s.walk*((((a.leader!==null)&&(d>60))?2.2:1)))));if((d<((a.driven?36:1.4)))){{if(a.driven){(a.gone=true);}(a.st=0);(a.t=(5+(this.R.nextFloat()*10)));}
}if(((a.t<(-45))&&(!a.driven))){{(a.st=0);(a.t=4);}
}break;}
case 3:{(want=a.s.run);let dx=(a.tx-a.x);let dz=(a.tz-a.z);if((((dx*dx)+(dz*dz))<16)){{if(((this.w.forest(a.x,a.z)>0.5)||(this.w.ray(this.eye[0],this.eye[1],this.eye[2],a.x,(a.y+1),a.z,true)<1))){(a.gone=true);}else{this.flee2(a);}}
}if((a.t<(-14))){(a.gone=true);}break;}
case 4:(want=(a.s.run*M4.clamp((a.woundT/4),0.15,0.75)));(a.woundT-=dt);if((a.woundT<0)){{(a.st=5);(a.dieT=0);(a.t=0);this.dead(a,true);}
}break;case 6:{(a.alt+=(dt*(((a.alt<7)?5.5:1.5))));(a.speed=Math.min((a.s.run*1.5),(a.speed+(dt*14))));(a.x+=((M4.sin(a.yaw)*a.speed)*dt));(a.z+=((M4.cos(a.yaw)*a.speed)*dt));(a.y=(this.w.height(a.x,a.z)+a.alt));if((a.t<(-9))){(a.gone=true);}return;}
}if(((want>0)&&(dt>0))){{let dirA=Math.atan2((tx-a.x),(tz-a.z));let look=(((a.st===1)&&(!a.driven))?1.6:4.5);let o=this.w.obstacle((a.x+(M4.sin(a.yaw)*look)),(a.z+(M4.cos(a.yaw)*look)),(1.1+(a.s.rb*2)));if(((o!==null)&&(o[2]<3))){{let oa=M4.wrap((Math.atan2((o[0]-a.x),(o[1]-a.z))-a.yaw));if((Math.abs(oa)<1.3)){(dirA=(a.yaw+(((oa>0)?(-1.1):1.1))));}}
}if(this.w.water((a.x+(M4.sin(a.yaw)*4)),(a.z+(M4.cos(a.yaw)*4)))){(dirA=(a.yaw+1.6));}let turn=M4.wrap((dirA-a.yaw));let mxT=(dt*(((a.speed>(a.s.walk*2))?2.6:1.8)));(a.yaw+=M4.clamp(turn,(-mxT),mxT));if((((Math.abs(turn)>1.2)&&(a.st===1))&&(!a.driven))){(want*=0.35);}}
}(a.speed+=(((want-a.speed))*Math.min(1,(dt*(((want>a.speed)?2.4:5))))));if(((a.speed<0.03)&&(want===0))){(a.speed=0);}(a.x+=((M4.sin(a.yaw)*a.speed)*dt));(a.z+=((M4.cos(a.yaw)*a.speed)*dt));(a.y=this.w.height(a.x,a.z));}

flee2(a){(a.st=1);this.flee(a,this.eye[0],this.eye[2]);}

fov(){let hip=0.8;let sc=(0.66/this.zoom);return M4.mix(hip,sc,M4.smooth(0.35,1,this.ads));}

dir(aimSway){let amp=((((((((this.sv.diff===0)?0.45:((this.sv.diff===2)?1.45:1)))*Hunt.RSWAY[this.sv.rifle])*((this.sv.has(8)?0.6:1)))*((this.holding?0.1:((this.breath<0.35)?1.7:1))))*0.0022)*this.ads);let t=this.swayT;let sx=(amp*(((M4.sin((t*1.13))+(0.55*M4.sin(((t*2.37)+1))))+(0.18*M4.sin((t*6.1))))));let sy=(amp*((((M4.sin(((t*0.93)+2))*0.9)+(0.55*M4.sin((t*1.91))))+(0.2*M4.sin(((t*5.3)+1))))));if((!aimSway)){(sx=(sy=0));}let a=(this.yaw+sx);let b=((this.pitch+sy)+this.kick);(this.dv[0]=(M4.sin(a)*M4.cos(b)));(this.dv[1]=M4.sin(b));(this.dv[2]=(M4.cos(a)*M4.cos(b)));return this.dv;}

ready(){return ((((((this.cyc>Hunt.RTIME[this.sv.rifle])&&(this.ammo>0))&&(!this.over))&&(this.cine===null))&&(this.wantStand<0))&&(this.bs.size()<2));}

zeroAng(){let v=Hunt.V0[this.sv.rifle];let z=150;return ((this.sv.diff===0)?0:((4.905*z)/((v*v))));}

grav(){return ((this.sv.diff===0)?0:9.81);}

drift(){return ((this.sv.diff===0)?0:0.38);}

fire(){if((!this.ready())){{if(((this.ammo<=0)&&(!this.over))){this.snd$Sf("klick",0.6);}return;}
}this.ammo--;(this.cyc=0);this.sv.shots++;let sd=this.sv.has(1);this.snd$Sff((sd?"schuss_leise":((this.sv.rifle>=2)?"schuss_gross":"schuss")),1,(0.97+(this.R.nextFloat()*0.06)));if(this.sv.vib){this.g.plat.vibrate((sd?25:45));}let d=this.dir(true);let v=Hunt.V0[this.sv.rifle];let za=this.zeroAng();let hy=(d[1]+za);let l=M4.sqrt((((d[0]*d[0])+(hy*hy))+(d[2]*d[2])));let b=new Hunt$B();(b.x=this.eye[0]);(b.y=this.eye[1]);(b.z=this.eye[2]);if((!this.scoped)){{(v=Hunt.V0[this.sv.rifle]);}
}(b.vx=((d[0]/l)*v));(b.vy=((hy/l)*v));(b.vz=((d[2]/l)*v));(b.ox=b.x);(b.oz=b.z);(this.recoil=1);(this.kick+=(0.012+(0.006*this.ads)));(this.shake=1);let drama=this.predict(b);if((!drama)){this.bs.add(b);}if((!this.scoped)){for(let i=0;(i<9);i++){this.smoke(((this.eye[0]+(d[0]*1.6))+(((this.R.nextFloat()-0.5))*0.1)),(this.eye[1]-0.14),(this.eye[2]+(d[2]*1.6)),((d[0]*2.2)*this.R.nextFloat()),0.3,((d[2]*2.2)*this.R.nextFloat()),0.12,0.5,0.8,0.35);}}this.noise(this.eye[0],this.eye[2],(sd?0.3:0.72),true);}

predict(b){let x=b.x;let y=b.y;let z=b.z;let vx=b.vx;let vy=b.vy;let vz=b.vz;let dt=0.008;let wx=((M4.sin(this.windA)*this.windS)*this.drift());let wz=((M4.cos(this.windA)*this.windS)*this.drift());let path=new Float32Array(900);let n=0;let dist=0;for(let i=0;(i<120);i++){{(path[Math.imul(n,3)]=x);(path[(Math.imul(n,3)+1|0)]=y);(path[(Math.imul(n,3)+2|0)]=z);n++;let nx=(x+(vx*dt));let ny=(y+(vy*dt));let nz=(z+(vz*dt));let dx=(nx-x);let dy=(ny-y);let dz=(nz-z);let l=M4.sqrt((((dx*dx)+(dy*dy))+(dz*dz)));let t=(i*dt);let best=null;let zone=0;let bt=1000000000;for(let a of this.an.a){{if((!a.alive())){continue;}let sx=((M4.sin(a.yaw)*a.speed)*t);let sz=((M4.cos(a.yaw)*a.speed)*t);a.matrix(this.w);(a.M[12]+=sx);(a.M[14]+=sz);(a.x+=sx);(a.z+=sz);let q=a.hit(x,y,z,(dx/l),(dy/l),(dz/l),l);(a.x-=sx);(a.z-=sz);if(((q>0)&&(a.hitT<bt))){{(bt=a.hitT);(best=a);(zone=q);}
}}
}let wr=this.w.ray(x,y,z,nx,ny,nz,true);if(((wr<1)&&((wr*l)<bt))){return false;}for(let p of this.props.a){if(((!p.dead)&&(Hunt.seg(p,x,y,z,(dx/l),(dy/l),(dz/l),l)>=0))){return false;}}if((this.sled!==null)){return false;}if((best!==null)){{(dist+=bt);let k=(bt/l);(path[Math.imul(n,3)]=(x+(dx*k)));(path[(Math.imul(n,3)+1|0)]=(y+(dy*k)));(path[(Math.imul(n,3)+2|0)]=(z+(dz*k)));n++;let kill=((zone!==4)&&(zone!==5));let last=(((this.ms!==null)&&this.want(best))&&(this.remaining()===1));if(((((!kill)||(dist<35))||(!best.s.legal))||(!(((((this.firstCine||last)||(dist>190))||(best.s.id===12))||(this.R.nextFloat()<0.3)))))){return false;}(this.firstCine=false);(best.x+=((M4.sin(best.yaw)*best.speed)*t));(best.z+=((M4.cos(best.yaw)*best.speed)*t));(best.y=((best.st===6)?best.y:this.w.height(best.x,best.z)));(this.cine=path);(this.cn=n);(this.cT=0);(this.cAfter=(-1));(this.cDist=dist);(this.cDur=M4.clamp((dist/95),1.25,2.7));(this.cA=best);(this.cZone=zone);this.snd$Sff("sausen",0.8,0.7);return true;}
}(x=nx);(y=ny);(z=nz);(dist+=l);(vy-=(this.grav()*dt));(vx+=(wx*dt));(vz+=(wz*dt));if((dist>700)){return false;}}
}return false;}

remaining(){let n=0;for(let i=0;(i<this.got.length);i++){(n=(n+(this.ms.cnt[i]-this.got[i]|0))|0);}return n;}

bullets(dt){for(let i=(this.bs.size()-1|0);(i>=0);i--){{let b=this.bs.get(i);let left=dt;let end=false;while(((left>0)&&(!end))){{let s=Math.min(left,0.008);(left-=s);(end=this.step(b,s));}
}if((end||(b.t>1.2))){{if((!end)){this.miss();}this.bs.remove(i);}
}}
}}

static seg(p,x,y,z,dx,dy,dz,l){let ex=(p.x-x);let ey=((p.y+(p.cy*p.s))-y);let ez=(p.z-z);let t=(((ex*dx)+(ey*dy))+(ez*dz));if(((t<0)||(t>l))){return (-1);}let q=M4.sqrt(Math.max(0,((((ex*ex)+(ey*ey))+(ez*ez))-(t*t))));return ((q<(p.rad*p.s))?q:(-1));}

step(b,s){let nx=(b.x+(b.vx*s));let ny=(b.y+(b.vy*s));let nz=(b.z+(b.vz*s));let dx=(nx-b.x);let dy=(ny-b.y);let dz=(nz-b.z);let l=M4.sqrt((((dx*dx)+(dy*dy))+(dz*dz)));(b.t+=s);let best=null;let zone=0;let bt=1000000000;for(let a of this.an.a){{if((!a.alive())){continue;}a.matrix(this.w);let q=a.hit(b.x,b.y,b.z,(dx/l),(dy/l),(dz/l),l);if(((q>0)&&(a.hitT<bt))){{(bt=a.hitT);(best=a);(zone=q);}
}}
}let wr=this.w.ray(b.x,b.y,b.z,nx,ny,nz,true);if(((best!==null)&&(bt<(wr*l)))){{let k=(bt/l);this.hit(best,zone,M4.sqrt(this.d2(best.x,best.z)),(b.x+(dx*k)),(b.y+(dy*k)),(b.z+(dz*k)));return true;}
}for(let p of this.props.a){if((!p.dead)){{let q=Hunt.seg(p,b.x,b.y,b.z,(dx/l),(dy/l),(dz/l),l);if((q>=0)){{this.propHit(p,(q/((p.rad*p.s))),b);return true;}
}}
}}if(((this.sled!==null)&&(Hunt.seg(this.sled,b.x,b.y,b.z,(dx/l),(dy/l),(dz/l),l)>=0))){{this.sledHit();return true;}
}if((wr<1)){{let x=(b.x+(dx*wr));let y=(b.y+(dy*wr));let z=(b.z+(dz*wr));let wat=(this.w.l.lake&&(y<(-2.8)));let o=this.w.obstacle(x,z,0.6);if((o!==null)){this.snd$Sff("treffer",0.3,1.6);}else{this.snd$Sf("erde",0.5);}for(let i=0;(i<16);i++){{let p=this.smoke(x,(y+0.05),z,(((this.R.nextFloat()-0.5))*2.4),(1.5+(this.R.nextFloat()*3)),(((this.R.nextFloat()-0.5))*2.4),0.1,0.5,(wat?0.8:((this.w.l.snow>0)?0.85:0.2)),0.8);if(((!wat)&&(this.w.l.snow===0))){{(p.g=0.15);(p.b=0.1);}
}(p.grav=6);}
}this.noise(x,z,0.55,false);this.miss();return true;}
}(b.x=nx);(b.y=ny);(b.z=nz);(b.vy-=(this.grav()*s));(b.vx+=(((M4.sin(this.windA)*this.windS)*this.drift())*s));(b.vz+=(((M4.cos(this.windA)*this.windS)*this.drift())*s));return false;}

miss(){this.misses++;(this.combo=0);if((this.mode===2)){{(this.rings[(this.nr++%64)]=0);this.msg("Fahrkarte!",(-3915730));return;}
}this.msg("Daneben!",(-1517128));if(((this.R.nextFloat()<0.6)&&(!this.over))){this.say(19,Hunt.MISS[this.R.nextInt(Hunt.MISS.length)]);}}

smoke(x,y,z,vx,vy,vz,s,ds,c,a){let p=new Hunt$P();(p.x=x);(p.y=y);(p.z=z);(p.vx=vx);(p.vy=vy);(p.vz=vz);(p.s=s);(p.ds=ds);(p.r=(p.g=(p.b=c)));(p.a=a);(p.life=(0.7+(this.R.nextFloat()*0.7)));(p.kind=1);if((this.ps.size()<260)){this.ps.add(p);}return p;}

spark(x,y,z,n,r_,g_,b_,sp){for(let i=0;(i<n);i++){{let p=this.smoke(x,y,z,(((this.R.nextFloat()-0.5))*sp),((this.R.nextFloat()*sp)*0.8),(((this.R.nextFloat()-0.5))*sp),(0.025+(this.R.nextFloat()*0.04)),0,1,1);(p.r=(r_*((0.6+(0.5*this.R.nextFloat())))));(p.g=(g_*((0.6+(0.5*this.R.nextFloat())))));(p.b=(b_*((0.6+(0.5*this.R.nextFloat())))));(p.grav=8);(p.kind=3);}
}}

hit(a,zone,dist,x,y,z){this.snd$Sf("treffer",0.9);this.sv.hits++;(a.hitDist=dist);(a.hitZone=zone);let md=((a.s.id===12)?1:0.45);for(let i=0;(i<10);i++){{let p=this.smoke(x,y,z,(((this.R.nextFloat()-0.5))*1.6),(this.R.nextFloat()*1.2),(((this.R.nextFloat()-0.5))*1.6),0.05,0.35,md,0.55);(p.g*=0.85);(p.b*=0.68);}
}if((a.s.id===12)){this.spark(x,y,z,40,1.6,1.2,0.4,6);}let clean=(((zone===1)||(zone===2))||(zone===3));let strong=((zone===4)&&(this.R.nextFloat()<((Hunt.POWER[this.sv.rifle]*28)/((a.weight+8)))));this.noise(a.x,a.z,0.25,false);if((((clean||strong)||a.s.bird)||(a.s.kgB<7))){{(a.st=5);(a.dieT=0);(a.t=0);let q=Float32Array.of((x-a.x),(z-a.z));(a.dieSide=(((((q[0]*M4.cos(a.yaw))-(q[1]*M4.sin(a.yaw))))>0)?1:(-1)));if(a.s.bird){(a.y=this.w.height(a.x,a.z));}this.dead(a,false);}
}else{{(a.st=4);(a.woundT=(((((zone===5)?9:5))/Hunt.POWER[this.sv.rifle])+(this.R.nextFloat()*2)));(a.leader=null);let s=a.scare;(a.st=3);(a.st=0);this.flee(a,this.eye[0],this.eye[2]);(a.scare=s);(a.st=4);this.msg("Getroffen, aber es flüchtet!",(-15254));this.say(19,"Ich nehm die Fährte auf! Wuff!");}
}}

dead(a,tracked){if(a.counted){return;}(a.counted=true);let s=a.s;if((!s.legal)){{this.forbidden(a);return;}
}let zf=((a.hitZone===1)?1.5:((a.hitZone===3)?1.25:((a.hitZone===2)?1.2:((a.hitZone===4)?0.7:0.5))));let df=(1+(Math.max(0,(a.hitDist-80))/200));let sf=((this.sv.diff===0)?0.8:((this.sv.diff===2)?1.5:1));(this.combo=((a.hitZone<=3)?(this.combo+1|0):0));let pts=Math.round(((((s.pts*zf)*df)*sf)*((1+(Math.min(5,Math.max(0,(this.combo-1|0)))*0.1)))));let clean=(a.hitZone<=3);if((!clean)){this.unclean++;}this.kills++;(this.cardMedal=null);if((s.trophy!==null)){{let m=((a.trophy>0.9)?3:((a.trophy>0.72)?2:((a.trophy>0.48)?1:0)));if((m>0)){{(this.cardMedal=(((((m===3)?"Gold":((m===2)?"Silber":"Bronze")))+"medaille für ")+s.trophy));(pts=(pts+Math.imul(m,40))|0);}
}if((m>this.sv.medal[s.id])){(this.sv.medal[s.id]=m);}}
}(this.score=(this.score+pts)|0);(this.earned=(this.earned+(pts/2|0))|0);this.sv.kills[s.id]++;(this.sv.dist[s.id]=Math.max(this.sv.dist[s.id],Math.round(a.hitDist)));(this.sv.weight[s.id]=Math.max(this.sv.weight[s.id],Math.round((a.weight*10))));(this.card=a);(this.cardPts=pts);(this.cardT=5.5);this.snd$Sf("geld",0.5);if((a.hitZone===1)){this.msg("Blattschuss!",(-1462204));}else{this.msg((tracked?"Waldi hat's gefunden!":(Hunt.ZN[a.hitZone]+"!")),(-3376));}if(((this.combo>1)&&(this.combo<9))){this.msg((this.combo+"er-Serie!"),(-20422));}if((s.id===12)){{this.snd$Sf("stern",1);this.say(20,"Der WOLPERTINGER! Ich hab's gewusst! Schnell, ein Foto, bevor ihn wieder keiner glaubt!");}
}else{if((this.R.nextFloat()<0.55)){this.say(19,(tracked?"Gefunden! Beim nächsten Mal bitte aufs Blatt, meine Haxerl sind kurz.":Hunt.GOOD[this.R.nextInt(Hunt.GOOD.length)]));}}if((this.mode===1)){{let plus=((a.hitZone===1)?2:1);(this.ammo=Math.min(20,(this.ammo+plus|0)));}
}if((this.ms!==null)){for(let i=0;(i<this.ms.ids.length);i++){if(((this.ms.ids[i]===s.id)&&(this.got[i]<this.ms.cnt[i]))){{if(((this.ms.minDist>0)&&(a.hitDist<this.ms.minDist))){{this.msg((("Zu nah! Mindestens "+this.ms.minDist)+" m"),(-26006));break;}
}if((this.ms.blatt&&(a.hitZone!==1))){{this.msg("Zählt nur mit Blattschuss!",(-26006));break;}
}this.got[i]++;if((this.remaining()===0)){this.end(true,"Auftrag erfüllt!");}break;}
}}}}

forbidden(a){this.protectedHits++;(this.combo=0);(this.score=(this.score+a.s.pts)|0);(this.earned=(this.earned+(a.s.pts/2|0))|0);this.snd$Sf("aus",0.8);this.msg(("SCHONZEIT! "+(a.s.name)),(-3915730));if((a.s.id===17)){{this.snd$Sf("muh",1);this.say(21,"HERRSCHAFTSZEITEN! Das war die Liesl! Die gibt 30 Liter am Tag! Die GAB 30 Liter!");}
}else{if((a.s.id===18)){this.say(20,"Der Adler ist unser WAPPENTIER! Bist du narrisch?!");}else{if((a.s.id===16)){this.say(20,"Der Luchs ist streng geschützt! Das wird teuer, sehr teuer.");}else{this.say(20,((((a.s.der().substring(0,1).toUpperCase()+a.s.der().substring(1))+" ")+a.s.name)+" ist tabu! Erst ansprechen, dann schießen!"));}}}if(((this.mode===0)&&(this.protectedHits>=2))){this.end(false,"Jagdschein vorerst weg!");}else{if((this.mode===1)){{(this.ammo=Math.max(0,(this.ammo-3|0)));}
}}}

propHit(p,q,b){let d=M4.sqrt(this.d2(p.x,p.z));if(((p.kind===4)||(p.kind===5))){{let ring;let hx=0;{let tx=(p.x-b.ox);let tz=(p.z-b.oz);}
(ring=((p.kind===4)?Math.max(1,(10-(((q*10))|0)|0)):Math.max(5,(10-(((((q*5)/0.5)*0.55))|0)|0))));(this.rings[(this.nr++%64)]=ring);let mul=(1+(d/200));let pts=Math.round(((ring*mul)*(((p.kind===5)?2:1))));(this.score=(this.score+pts)|0);(this.earned=(this.earned+((pts/3|0)+1|0))|0);this.snd$Sff("metall",0.5,(0.8+(ring*0.05)));this.msg(((ring===10)?"ZEHN! Mitten drin!":(((("Ring "+ring)+"  (")+Math.round(d))+" m)")),((ring>=9)?(-1462204):(-3376)));this.sv.hits++;(p.t=1);if((ring===10)){this.spark(p.x,(p.y+p.cy),p.z,24,1.5,1.1,0.3,4);}return;}
}(p.dead=true);this.sv.hits++;if((p.kind===0)){{this.snd$Sf("kichern",0.9);this.snd$Sf("glas",0.5);this.spark(p.x,(p.y+0.4),p.z,30,1,0.15,0.1,5);this.spark(p.x,(p.y+0.2),p.z,20,0.2,0.35,0.9,4);this.sv.gnomes++;(this.earned=(this.earned+30)|0);(this.score=(this.score+50)|0);this.msg("Gartenzwerg erlegt! +30 S",(-20320));this.say(20,"Der Gartenzwerg ist KEIN heimisches Wild! Aber schön getroffen.");}
}else{if((p.kind===2)){{this.snd$Sf("glas",0.8);this.spark(p.x,(p.y+0.2),p.z,34,0.25,0.9,0.3,5);(this.earned=(this.earned+10)|0);(this.score=(this.score+20)|0);this.msg("Prost! +10 S",(-4656992));}
}else{if((p.kind===1)){{this.snd$Sf("erde",0.8);for(let i=0;(i<40);i++){{let s=this.smoke(p.x,(p.y+(this.R.nextFloat()*1.6)),p.z,(((this.R.nextFloat()-0.5))*5),(this.R.nextFloat()*4),(((this.R.nextFloat()-0.5))*5),0.16,0.3,0.85,0.9);(s.grav=6);}
}(this.earned=(this.earned+20)|0);(this.score=(this.score+30)|0);this.msg("Der war schon kalt! +20 S",(-3282689));this.say(19,"Wuff! Ich krieg die Karotte!");}
}else{if((p.kind===3)){{this.snd$Sf("stern",0.9);this.spark(p.x,(p.y+0.3),p.z,36,1.5,0.9,0.3,5);(this.earned=(this.earned+60)|0);(this.score=(this.score+60)|0);this.msg("Geschenk ausgepackt! +60 S",(-1462204));}
}}}}}

sledHit(){if((this.sled.t>0)){return;}(this.sled.t=1);this.sv.sleigh++;this.snd$Sf("schellen",0.9);this.snd$Sf("stern",0.7);this.msg("Frohe Weihnachten!",(-1462204));this.say(20,"Das war NICHT Rotwild! Aber schau, es regnet Packerl!");for(let i=0;(i<6);i++){{let p=new Hunt$Prop("geschenk",(this.sled.x+(((this.R.nextFloat()-0.5))*3)),this.sled.y,(this.sled.z+(((this.R.nextFloat()-0.5))*3)),(this.R.nextFloat()*6),1.3,0.32,0.2,3);(p.vx=(((this.R.nextFloat()-0.5))*6));(p.vz=((-4)-(this.R.nextFloat()*7)));(p.vy=2);this.props.add(p);}
}}

props$f(dt){for(let i=(this.props.size()-1|0);(i>=0);i--){{let p=this.props.get(i);if(p.dead){{this.props.remove(i);continue;}
}if((p.kind===5)){{let t=(this.time%9);let k=((t<3.6)?(t/3.6):((t<4.5)?1:((t<8.1)?(1-(((t-4.5))/3.6)):0)));let a=(this.baseYaw+(((k-0.5))*0.62));let d=78;(p.x=(this.eye[0]+(M4.sin(a)*d)));(p.z=(this.eye[2]+(M4.cos(a)*d)));(p.y=(this.w.height(p.x,p.z)+0.15));(p.yaw=(this.baseYaw+3.14159));(p.cy=0.8);}
}if((p.kind===3)){{(p.vy=Math.max((-5),(p.vy-(6*dt))));let gy=this.w.height((p.x+(p.vx*dt)),(p.z+(p.vz*dt)));if((p.y>gy)){{(p.x+=(p.vx*dt));(p.z+=(p.vz*dt));(p.y=Math.max(gy,(p.y+(p.vy*dt))));(p.yaw+=(dt*2));}
}}
}if((p.kind!==3)){(p.t=Math.max(0,(p.t-(dt*2))));}}
}if(((this.w.l.snow>0)&&(this.mode!==2))){{(this.sledT-=dt);if((((this.sled===null)&&(this.sledT<0))&&(!this.over))){{(this.sled=new Hunt$Prop("schlitten",(-210),48,78,1.57,2.5,1.3,0.7,6));this.snd$Sf("schellen",0.5);this.team.clear();for(let i=0;(i<4);i++){{let a=new Animal(Spec.S[8],this.r.mesh("m_hirsch"),0,0,1.57);(a.scale=1.15);(a.st=3);this.team.add(a);}
}}
}if((this.sled!==null)){{let o=this.sled.x;(this.sled.x+=(15*dt));(this.sled.y=(40+(M4.sin((this.sled.x*0.03))*5)));for(let i=0;(i<4);i++){{let a=this.team.get(i);(a.x=((this.sled.x+6)+(((i/2|0))*4.2)));(a.z=(this.sled.z+((((i%2)===0)?1.1:(-1.1)))));(a.y=((40+(M4.sin((a.x*0.03))*5))-0.3));(a.speed=11);(a.age+=dt);a.pose(dt);}
}if(((((o/60))|0)!==(((this.sled.x/60))|0))){this.snd$Sf("schellen",0.4);}if((this.R.nextFloat()<(dt*40))){{let p=this.smoke((this.sled.x-1.5),(this.sled.y+0.4),this.sled.z,(-2),0,0,0.34,0,1,1);(p.r=1.4);(p.g=1.1);(p.b=0.5);(p.kind=2);(p.life=2);}
}if((this.sled.x>240)){{(this.sled=null);(this.sledT=(100+(this.R.nextFloat()*60)));}
}}
}}
}}

parts(dt){for(let i=(this.ps.size()-1|0);(i>=0);i--){{let p=this.ps.get(i);(p.t+=dt);if((p.t>p.life)){{this.ps.remove(i);continue;}
}(p.vy-=(p.grav*dt));let k=Math.exp(((-dt)*1.6));(p.vx*=k);(p.vz*=k);if((p.grav===0)){(p.vy*=k);}(p.x+=(p.vx*dt));(p.y+=(p.vy*dt));(p.z+=(p.vz*dt));(p.s+=(p.ds*dt));}
}}

end(win,t){if(this.over){return;}(this.over=true);(this.won=win);(this.overT=0);(this.overTxt=t);this.snd$Sf((win?"halali":"aus"),0.9);}

cine$f(dt){if((this.cAfter<0)){{(this.cT+=dt);if((this.cT>=this.cDur)){{let k=Math.imul(((this.cn-1|0)),3);let x=this.cine[k];let y=this.cine[(k+1|0)];let z=this.cine[(k+2|0)];let dx=(x-this.eye[0]);let dz=(z-this.eye[2]);let l=M4.sqrt(((dx*dx)+(dz*dz)));(dx/=l);(dz/=l);let sd=(this.R.nextBoolean()?1:(-1));(this.cSide[0]=(((-dx)*0.55)+((dz*sd)*0.9)));(this.cSide[2]=(((-dz)*0.55)-((dx*sd)*0.9)));(this.cAfter=0);this.hit(this.cA,this.cZone,this.cDist,x,y,z);}
}}
}else{{(this.cAfter+=dt);if((this.cAfter>2.7)){{(this.cine=null);(this.cA=null);(this.scoped=false);(this.ads=0);(this.fade=0.8);}
}}
}}

pathAt(u,o){(u=(M4.clamp(u,0,1)*((this.cn-1|0))));let i=Math.min((this.cn-2|0),(u|0));let f=(u-i);for(let k=0;(k<3);k++){(o[k]=M4.mix(this.cine[(Math.imul(i,3)+k|0)],this.cine[((Math.imul(i,3)+3|0)+k|0)],f));}}

draw(){let d;if((this.cine!==null)){{if((this.cAfter<0)){{let u=(this.cT/this.cDur);let s=((u<0.8)?(u*1.12):(0.896+(((u-0.8))*0.52)));this.pathAt(s,this.cp);this.pathAt(Math.max(0,(s-0.015)),this.cq);if((s<0.02)){this.pathAt(0.03,this.cq);}let dx=(this.cp[0]-this.cq[0]);let dy=(this.cp[1]-this.cq[1]);let dz=(this.cp[2]-this.cq[2]);if((s<0.02)){{(dx=(-dx));(dy=(-dy));(dz=(-dz));}
}let l=(1/M4.sqrt(((((dx*dx)+(dy*dy))+(dz*dz))+1.0E-9)));(dx*=l);(dy*=l);(dz*=l);let back=(0.62+(0.1*M4.sin((this.cT*2))));let sx=(dz*0.16);let sz=((-dx)*0.16);let ex=((this.cp[0]-(dx*back))+sx);let ey=((this.cp[1]-(dy*back))+0.15);let ez=((this.cp[2]-(dz*back))+sz);(ey=Math.max(ey,(this.w.height(ex,ez)+0.3)));let lx=((this.cp[0]+(dx*3))-ex);let ly=((this.cp[1]+(dy*3))-ey);let lz=((this.cp[2]+(dz*3))-ez);let q=(1/M4.sqrt((((lx*lx)+(ly*ly))+(lz*lz))));this.r.camera(ex,ey,ez,(lx*q),(ly*q),(lz*q),(0.03*M4.sin(this.cT)),0.72,0.06);this.r.scene(this.all(),true);this.drawProps();let M=new Float32Array(16);M4.model(M,this.cp[0],this.cp[1],this.cp[2],Math.atan2(dx,dz),(-Math.asin(dy)),(this.cT*22),0.11);this.r.gloss$SAf("patrone",M);this.r.pBegin();for(let i=1;(i<26);i++){{let k=(i*0.09);this.r.p(((this.cp[0]-(dx*k))+((M4.sin(((i*1.3)+(this.cT*9)))*0.008)*i)),((this.cp[1]-(dy*k))+((M4.cos(((i*1.7)+(this.cT*9)))*0.006)*i)),(this.cp[2]-(dz*k)),(0.012+(i*0.0035)),1,0.9,0.93,1,(0.3*((1-(i/26)))),i);}
}this.r.pEnd(false);}
}else{{let s=(Math.max((this.cA.cy()-this.cA.y),0.22)*1);let D=(Math.max(1.9,(s*4.2))*((1-(this.cAfter*0.05))));let a=(this.cAfter*0.1);let sx=((this.cSide[0]*M4.cos(a))+(this.cSide[2]*M4.sin(a)));let sz=((this.cSide[2]*M4.cos(a))-(this.cSide[0]*M4.sin(a)));let ex=(this.cA.x+(sx*D));let ez=(this.cA.z+(sz*D));let ey=Math.max((this.cA.y+(s*1.5)),(this.w.height(ex,ez)+(s*0.9)));let lx=(this.cA.x-ex);let ly=((this.cA.y+(s*0.62))-ey);let lz=(this.cA.z-ez);let q=(1/M4.sqrt((((lx*lx)+(ly*ly))+(lz*lz))));this.r.camera(ex,ey,ez,(lx*q),(ly*q),(lz*q),0,0.74,0.08);(this.r.cut=(D*1.12));this.r.scene(this.all(),true);(this.r.cut=0);this.drawProps();}
}this.drawParts();return;}
}(d=this.dir(true));let sk=((this.shake*this.shake)*0.004);let f=this.fov();this.r.camera(this.eye[0],this.eye[1],this.eye[2],d[0],d[1],d[2],((sk*M4.sin((this.r.time*60)))*((1-(this.ads*0.8)))),f,(this.scoped?0.5:0.05));this.r.scene(this.all(),(this.scoped&&(this.ads>0.6)));this.drawProps();this.drawParts();this.ambientParts$();if((this.ads<0.75)){this.gun();}}

all(){if((this.sled===null)){return this.an;}this.tmpL.clear();this.tmpL.addAll(this.an);this.tmpL.addAll(this.team);return this.tmpL;}

drawProps(){for(let p of this.props.a){this.r.one(p.mesh,p.x,p.y,p.z,(p.yaw+(((p.kind===4)?((M4.sin((p.t*12))*p.t)*0.1):0))),p.s);}if((this.sled!==null)){this.r.one("schlitten",this.sled.x,this.sled.y,this.sled.z,1.57,this.sled.s);}}

drawParts(){this.r.pBegin();for(let p of this.ps.a){if((p.kind<2)){this.r.p(p.x,p.y,p.z,p.s,p.kind,p.r,p.g,p.b,(p.a*((1-(p.t/p.life)))),p.t);}}this.r.pEnd(false);this.r.pBegin();for(let p of this.ps.a){if((p.kind>=2)){this.r.p(p.x,p.y,p.z,p.s,p.kind,p.r,p.g,p.b,(1-(p.t/p.life)),(p.t*9));}}if((((this.cyc<0.06)&&(this.cine===null))&&(this.ads<0.5))){{let d=this.dv;this.r.p(((this.eye[0]+(d[0]*1.3))+(d[2]*(-0.12))),((this.eye[1]-0.13)+(d[1]*1.3)),((this.eye[2]+(d[2]*1.3))+(d[0]*0.12)),0.22,2,3,2.2,1,1,(this.cyc*40));}
}this.r.pEnd(true);}

ambientParts$(){Hunt.ambientParts$ooAfzf(this.r,this.w,this.eye,this.scoped,this.r.time);}

static ambientParts$ooAfzf(r,w,eye,scoped,t){if((w.l.part===0)){return;}r.pBegin();let sn=(w.l.part===2);let n=(sn?(((r.quality===0)?260:620)):34);let B=(sn?15:24);let cx=(eye[0]+(r.dir[0]*((scoped?26:8))));let cy=(eye[1]+(r.dir[1]*((scoped?26:8))));let cz=(eye[2]+(r.dir[2]*((scoped?26:8))));if(scoped){(B*=0.5);}for(let i=0;(i<n);i++){{let a=M4.rnd(i,1,5);let b=M4.rnd(i,2,5);let c=M4.rnd(i,3,5);let v=(sn?(1+(a*0.7)):(0.55+(a*0.4)));let x=(((a*B)+((r.wind[0]*t)*2.2))+(M4.sin(((t*((0.6+b)))+i))*0.5));let y=((b*B)-(v*t));let z=(((c*B)+((r.wind[1]*t)*2.2))+(M4.cos(((t*((0.5+a)))+i))*0.5));(x=(cx+Hunt.wr((x-cx),B)));(y=(cy+Hunt.wr((y-cy),B)));(z=(cz+Hunt.wr((z-cz),B)));let dx=(x-eye[0]);let dy=(y-eye[1]);let dz=(z-eye[2]);let dd=(((dx*dx)+(dy*dy))+(dz*dz));if((dd<2.2)){continue;}if(sn){r.p(x,y,z,(0.016+(0.016*c)),0,0.85,0.9,1.1,(0.85*Math.min(1,(dd*0.12))),0);}else{r.p(x,y,z,(0.05+(0.025*c)),3,(0.95*((0.6+(0.5*b)))),(0.5*((0.5+(c*0.6)))),0.12,0.95,((t*((1+(a*2))))+i));}}
}r.pEnd(false);}

static wr(x,b){(x=((x/b)+0.5));return ((((x-Math.floor(x))-0.5))*b);}

static rifle(r,sv,id,M,bolt){r.gloss$SAf(("gewehr"+id),M);r.gloss$SAf((((sv.scope>0)&&(sv.rifle===id))?"zf1":"zf0"),M);let K=new Float32Array(16);let L=new Float32Array(16);M4.id(L);if((bolt>0)){{let up=(M4.smooth(0,0.22,bolt)-M4.smooth(0.78,1,bolt));let bk=(M4.smooth(0.2,0.45,bolt)-M4.smooth(0.55,0.8,bolt));M4.model(L,0,0.026,((-0.075)*bk),0,0,(up*1),1);let T=new Float32Array(16);let Q=new Float32Array(16);M4.id(T);(T[13]=(-0.026));M4.mul(Q,L,T);(L=Q);}
}M4.mul(K,M,L);r.gloss$SAf((((id===3)||(id===1))?"kammer1":"kammer0"),K);if((sv.has(1)&&(sv.rifle===id))){{M4.id(L);let len=Float32Array.of(0.6,0.56,0.66,0.68);(L[14]=(0.1+len[id]));M4.mul(K,M,L);r.gloss$SAf("daempfer",K);}
}}

gun(){this.r.clearDepth();let a=M4.smooth(0,0.7,this.ads);let bolt=M4.clamp((((this.cyc-0.3))/((Hunt.RTIME[this.sv.rifle]-0.35))),0,1);if(((this.cyc>Hunt.RTIME[this.sv.rifle])||(bolt>=1))){(bolt=0);}let sx=(this.sv.lefty?(-1):1);let x=M4.mix((0.15*sx),0,a);let y=((M4.mix((-0.198),(-0.096),a)+(M4.sin((this.swayT*1.4))*0.0016))-(this.recoil*0.008));let z=(M4.mix((-0.36),(-0.2),a)+(this.recoil*0.055));let V=new Float32Array(16);let L=new Float32Array(16);let M=new Float32Array(16);let v=this.r.view;(V[0]=v[0]);(V[1]=v[4]);(V[2]=v[8]);(V[4]=v[1]);(V[5]=v[5]);(V[6]=v[9]);(V[8]=v[2]);(V[9]=v[6]);(V[10]=v[10]);(V[12]=this.eye[0]);(V[13]=this.eye[1]);(V[14]=this.eye[2]);(V[15]=1);M4.model(L,(x+M4.clamp(this.vx,(-0.03),0.03)),(y+M4.clamp(this.vy,(-0.02),0.02)),z,(3.1415927+((((1-a))*0.035)*sx)),(((-((1-a)))*0.012)+(this.recoil*0.07)),((((bolt>0)?(M4.sin((bolt*3.14))*0.1):0))*sx),1);M4.mul(M,V,L);Hunt.rifle(this.r,this.sv,this.sv.rifle,M,bolt);}

input(dt){if((this.cine!==null)){{for(let t of this.ui.ts.a){if((t.down&&(this.cAfter>0.7))){{(this.cAfter=9);(t.own=(-1));}
}}if((this.cAfter>=9)){this.cine$f(0);}return;}
}let k=((((this.fov()/720)*1.55)*this.sv.sens)*((this.scoped?0.85:1)));let ox=this.yaw;let oy=this.pitch;for(let t of this.ui.ts.a){{if(((((t.own===9000)||(t.own===101)))&&t.on)){{(this.yaw-=(((t.x-t.px))*k));(this.pitch-=(((t.y-t.py))*k));}
}}
}(this.yaw=(this.baseYaw+M4.clamp(M4.wrap((this.yaw-this.baseYaw)),(-1.32),1.32)));(this.pitch=M4.clamp(this.pitch,(-0.62),0.55));(this.vx+=(((((-((this.yaw-ox)))*0.5)-this.vx))*Math.min(1,(dt*10))));(this.vy+=((((((this.pitch-oy))*0.5)-this.vy))*Math.min(1,(dt*10))));(this.ads+=(((((this.scoped?1:0))-this.ads))*Math.min(1,(dt*11))));if((this.scoped&&(this.ads>0.985))){(this.ads=1);}if(((!this.scoped)&&(this.ads<0.01))){(this.ads=0);}let h=this.ui.held(103);let was=this.holding;(this.holding=((((h!==null)&&h.on)&&(this.breath>0))&&this.scoped));if(((h!==null)&&(this.breath<=0))){{(h.own=(-1));this.snd$Sff("luft",0.7,0.8);}
}if((this.holding&&(!was))){this.snd$Sf("luft",0.5);}if(this.holding){{let o=this.breath;(this.breath-=(dt/5.5));if(((((o*7))|0)!==(((this.breath*7))|0))){this.snd$Sf("herz",0.7);}}
}else{(this.breath=Math.min(1,(this.breath+(dt/4))));}(this.rangeT-=dt);if((this.rangeT<0)){{(this.rangeT=0.1);let d=this.dir(true);(this.aim=null);let bd=1000000000;for(let a of this.an.a){{if((!a.alive())){continue;}let dx=(a.x-this.eye[0]);let dy=(a.cy()-this.eye[1]);let dz=(a.z-this.eye[2]);let l=M4.sqrt((((dx*dx)+(dy*dy))+(dz*dz)));let t=((((dx*d[0])+(dy*d[1]))+(dz*d[2])));let q=M4.sqrt(Math.max(0,((l*l)-(t*t))));if(((((t>0)&&(q<((Math.max((a.s.rb*3.2),0.3)*a.scale)+(l*0.002))))&&(l<bd))&&(this.w.ray(this.eye[0],this.eye[1],this.eye[2],a.x,a.cy(),a.z,false)>=1))){{(bd=l);(this.aim=a);}
}}
}if((this.aim!==null)){(this.ranged=bd);}else{{let q=this.w.ray(this.eye[0],this.eye[1],this.eye[2],(this.eye[0]+(d[0]*500)),(this.eye[1]+(d[1]*500)),(this.eye[2]+(d[2]*500)),false);(this.ranged=((q<1)?(q*500):0));}
}}
}if(((this.aim!==null)&&this.scoped)){{(this.aim.spotT+=dt);if(((this.aim.spotT>0.35)&&(!this.aim.spotted))){{(this.aim.spotted=true);}
}}
}}

callGame(){(this.callCd=14);this.snd$Sff("horn",0.55,1.25);this.msg("Lockruf...",(-3376));let n=0;for(let a of this.an.a){if((((((a.alive()&&a.s.legal)&&(a.st!==3))&&(a.st!==4))&&(!a.driven))&&(!a.s.bird))){{(a.st=2);(a.t=(3+(this.R.nextFloat()*2)));(a.bay=true);(a.scare=0);n++;}
}}if((n<6)){{this.spawn(false);this.spawn(false);}
}}

hud(dt){let W=this.ui.W;let H=720;let iL=this.g.plat.insetL;let iR=this.g.plat.insetR;let L=this.sv.lefty;if((this.fade>0)){{let a=(((M4.clamp(this.fade,0,1)*255))|0);this.ui.rect((-5),(-5),(W+10),(H+10),0,(a<<24));}
}if((this.cine!==null)){{let a=62;this.ui.rect((-5),(-5),(W+10),a,0,(-16777216));this.ui.rect((-5),((H-a)+5),(W+10),a,0,(-16777216));if((this.cAfter>=0)){{let p=M4.smooth(0,0.22,this.cAfter);(this.ui.alpha=p);let s=(92-(24*p));this.ui.text$iSfffiifi(1,(Hunt.ZN[this.cZone]+"!"),(W/2),92,s,((this.cZone===1)?(-1462204):(-594990)),1,0.16,2758664);this.ui.text$iSfffiifi(0,(Math.round(this.cDist)+" Meter"),(W/2),172,34,(-594990),1,0.14,2758664);if((this.cAfter>0.7)){this.ui.text$iSfffii(0,"Tippen zum Überspringen",(W/2),(H-44),20,(-1862865966),1);}(this.ui.alpha=1);}
}return false;}
}if((this.ads>0.5)){this.scopeUi(W,H);}else{if(((!this.over)&&(this.ads<0.1))){{this.ui.circle((W/2),(H/2),4,1879048192);this.ui.circle((W/2),(H/2),2.6,(-788529153));}
}}let cw=380;let cx=(W/2);if(((this.ads<0.5)||true)){{this.ui.grad((cx-(cw/2)),14,cw,40,12,(-1877730798),1880365586);let N=["N","NO","O","SO","S","SW","W","NW"];for(let i=0;(i<24);i++){{let a=((i*3.1415927)/12);let q=(M4.wrap((this.yaw-a))*(-1));(q=(-M4.wrap((a-this.yaw))));let x=(cx+(q*200));if((Math.abs((x-cx))>((cw/2)-14))){continue;}if(((i%3)===0)){this.ui.text$iSfffii(0,N[(((8-(i/3|0)|0))%8)],x,19,22,((i===0)?(-30118):(-594990)),1);}else{this.ui.rect((x-1),27,2,12,0,(-1862865966));}}
}this.ui.rect((cx-1.5),50,3,8,1,(-1462204));for(let a of this.an.a){if(((a.alive()&&((a.spotted||a.bay)))&&((this.want(a)||(!a.s.legal))))){{let q=(-M4.wrap((Math.atan2((a.x-this.eye[0]),(a.z-this.eye[2]))-this.yaw)));let x=(cx+M4.clamp((q*200),(((-cw)/2)+12),((cw/2)-12)));this.ui.icon(16,x,62,20,(a.s.legal?(-1462204):(-38320)));}
}}}
}let wx=((cx+(cw/2))+44);this.ui.circle(wx,34,24,(-1877730798));this.drawArrow(wx,34,17,(this.windA-this.yaw),(-4201473));this.ui.text$iSfffiifi(0,$format(Locale.GERMAN,"%.1f m/s",[this.windS]),(wx+32),21,22,(-2297857),0,0.12,1054736);let gx=(20+iL);let gy=16;if((this.ms!==null)){{this.ui.grad(gx,gy,250,((26+Math.imul(56,this.ms.ids.length)|0)+((((this.ms.minDist>0)||this.ms.blatt)?26:0))|0),14,(-1339942382),(-1877730798));for(let i=0;(i<this.ms.ids.length);i++){{let y=((gy+10)+Math.imul(i,56));let s=Spec.S[this.ms.ids[i]];this.ui.circle((gx+34),(y+27),25,(-7363718));this.ui.pic(s.id,(gx+10),(y+3),48,(-1));let ok=(this.left(i)<=0);this.ui.text$iSfffii(0,((this.ms.cnt[i]>1)?s.plural:s.name),(gx+68),(y+4),21,(ok?(-5712758):(-594990)),0);this.ui.text$iSfffii(1,((this.got[i]+" / ")+this.ms.cnt[i]),(gx+68),(y+26),25,(ok?(-5712758):(-1462204)),0);if(ok){this.ui.icon(12,(gx+222),(y+27),34,(-6631312));}}
}if(((this.ms.minDist>0)||this.ms.blatt)){this.ui.text$iSfffii(0,(this.ms.blatt?"nur Blattschuss zählt":(("ab "+this.ms.minDist)+" m Entfernung")),(gx+14),((gy+14)+Math.imul(56,this.ms.ids.length)),20,(-15254),0);}}
}else{{this.ui.grad(gx,gy,210,84,14,(-1339942382),(-1877730798));this.ui.text$iSfffii(0,((this.mode===2)?"Punkte":("Strecke: "+this.kills)),(gx+16),(gy+8),21,(-594990),0);this.ui.text$iSfffii(1,(""+this.score),(gx+16),(gy+32),38,(-1462204),0);let b=((this.mode===2)?this.sv.range:this.sv.best[this.g.lvlOf(this.w)]);this.ui.text$iSfffii(0,("Rekord "+b),(gx+196),(gy+48),18,(-1325995054),2);}
}if((this.limit>0)){{let t=Math.max(0,(this.limit-this.time));let hot=(t<30);let tx=(gx+62);let ty=(((gy+34)+Math.imul(56,this.ms.ids.length))+((((this.ms.minDist>0)||this.ms.blatt)?26:0)));this.ui.grad((tx-62),ty,124,44,14,(hot?(-795858406):(-1339942382)),(hot?(-797959664):(-1877730798)));this.ui.text$iSfffii(1,$format(Locale.GERMAN,"%d:%02d",[((t|0)/60|0),((t|0)%60)]),tx,(ty+4),32,(-594990),1);}
}let rx=(L?((20+iL)+0):((W-20)-iR));let ax=(L?gx:rx);let ay=(L?330:96);this.ui.grad((L?ax:(ax-190)),(ay-6),190,44,12,(-1609295342),(-2146166254));this.ui.icon(35,(L?(ax+24):(ax-166)),(ay+16),32,(-1462204));this.ui.text$iSfffii(1,(""+this.ammo),(L?(ax+46):(ax-144)),(ay-2),32,((this.ammo<=1)?(-34214):(-594990)),0);let cy=M4.clamp((this.cyc/Hunt.RTIME[this.sv.rifle]),0,1);this.ui.rect((L?(ax+90):(ax-100)),(ay+12),86,8,4,1610612736);this.ui.rect((L?(ax+90):(ax-100)),(ay+12),(86*cy),8,4,((cy<1)?(-2520518):(-6631312)));let pause=this.ui.round(110,((W-48)-iR),48,30,24,34,false,(-594990));if((!this.over)){{let s=(L?(-1):1);let bx=(L?iL:(W-iR));if(this.ui.round(101,(bx-(s*118)),(H-122),74,0,82,this.ready(),(this.ready()?(-14016488):(-2131301422)))){this.fire();}if(this.ui.round(102,(bx-(s*268)),(H-78),50,(this.scoped?13:1),54,false,(-594990))){{(this.scoped=(!this.scoped));this.snd$Sff("ui",0.4,1.2);if(this.ui.press(0,0,0,0,0)){{}
}}
}if(this.scoped){{let ox=(L?((W-iR)-104):(104+iL));let py=(H-112);this.ui.round(103,ox,py,58,2,62,this.holding,(-594990));let seg=28;for(let i=0;(i<seg);i++){if((i<(this.breath*seg))){{let a=((Math.imul(i,2)*3.1415927)/seg);this.ui.circle((ox+(M4.sin(a)*69)),(py-(M4.cos(a)*69)),3.4,((this.breath<0.3)?(-38320):(-6299393)));}
}}this.ui.text$iSfffii(0,"Luft anhalten",ox,(H-42),18,(-1057559598),1);let zx=(L?((W-iR)-46):(46+iL));let z0=250;let zh=210;let mx=Hunt.ZMAX[this.sv.scope];this.ui.rect((zx-5),z0,10,zh,5,(-1877730798));let q=(((this.zoom-3))/((mx-3)));this.ui.rect((zx-5),(z0+(zh*((1-q)))),10,(zh*q),5,(-1058426812));this.ui.circle(zx,(z0+(zh*((1-q)))),17,(-594990));this.ui.icon(36,zx,(z0-28),34,(-594990));this.ui.icon(37,zx,((z0+zh)+28),34,(-594990));this.ui.press(104,(zx-45),(z0-50),90,(zh+100));let t=this.ui.held(104);if((t!==null)){(this.zoom=(3+(((mx-3))*M4.clamp((1-(((t.y-z0))/zh)),0,1))));}}
}else{{if((this.mode!==2)){{let ox=(L?((W-iR)-74):(74+iL));if((this.ui.round(105,ox,(H-78),46,23,48,false,(-594990))&&(this.wantStand<0))){{(this.wantStand=(((this.stand+1|0))%3));this.snd$Sf("rascheln",0.8);}
}this.ui.text$iSfffii(0,("Stand "+((this.stand+1|0))),ox,(H-28),17,(-1057559598),1);if(this.sv.has(4)){{let o2=(ox+((L?(-110):110)));let ok=(this.callCd<=0);if((this.ui.round(106,o2,(H-78),46,3,48,false,(ok?(-594990):1626794962))&&ok)){this.callGame();}this.ui.text$iSfffii(0,(ok?"Lockruf":(Math.round(this.callCd)+" s")),o2,(H-28),17,(-1057559598),1);}
}}
}}
}}
}if((this.ads<0.5)){for(let a of this.an.a){if(((a.alive()&&a.spotted)&&this.r.project(a.x,((a.y+(((a.cy()-a.y))*2.1))+0.3),a.z,this.pr))){{let x=(this.pr[0]*W);let y=(((this.pr[1]*H)-16)-(6*M4.sin((this.r.time*3))));let c=((!a.s.legal)?(-38320):(this.want(a)?(-1462204):(-1325995054)));this.ui.iconO(((!a.s.legal)?49:52),x,y,0,c,0,0);this.ui.icon((a.s.legal?16:49),x,(y-8),26,c);this.ui.text$iSfffiifi(0,(Math.round(M4.sqrt(this.d2(a.x,a.z)))+" m"),x,(y-44),18,c,1,0.14,1317394);}
}}}if(((this.mode===2)&&(this.ads<0.5))){for(let p of this.props.a){if(this.r.project(p.x,(p.y+2.1),p.z,this.pr)){{this.ui.icon(18,(this.pr[0]*W),((this.pr[1]*H)-14),24,((p.kind===5)?(-20422):(-594990)));this.ui.text$iSfffiifi(0,((p.kind===5)?"Keiler":(Math.round(M4.sqrt(this.d2(p.x,p.z)))+" m")),(this.pr[0]*W),((this.pr[1]*H)-52),19,(-594990),1,0.14,1317394);}
}}}if(((this.cardT>0)&&(this.card!==null))){this.card$ff(W,H);}for(let i=0;(i<this.msgs.size());i++){{let m=this.msgs.get(i);let p=(M4.smooth(0,0.15,m.t)*M4.smooth(2.4,2,m.t));(this.ui.alpha=p);this.ui.text$iSfffiifi(1,m.s,(W/2),((150+Math.imul(i,58)|0)-(((1-M4.smooth(0,0.15,m.t)))*20)),48,m.c,1,0.16,2102282);(this.ui.alpha=1);}
}if(((this.talkT>0)&&(this.talk!==null))){this.g.bubble(this.talkWho,this.talk,this.talkT,(H-176));}else{if((((this.ms===Miss.ALL[0])&&(!this.sv.tut))&&(!this.over))){{let t=((!this.scoped)?(((this.time<9)?"Wische über den Bildschirm, um dich umzuschauen":"Tippe auf das Fernrohr, um zu zielen")):((this.kills===0)?"Finde einen Hasen. Halte die Luft an, dann wird das Fadenkreuz ruhig. Feuer!":"Sauber! Noch einer. Am meisten zählt der Blattschuss hinter der Schulter."));let tw=(this.ui.width(0,t,24)+50);this.ui.grad((cx-(tw/2)),(H-262),tw,50,16,(-801494243),(-802940398));this.ui.text$iSfffii(0,t,cx,(H-253),24,(-594990),1);}
}}if((this.over&&(this.overT>0.3))){{let p=M4.smooth(0.3,0.7,this.overT);(this.ui.alpha=p);this.ui.shadow(((W/2)-330),((H/2)-70),660,120,30,60,(-1610612736));this.ui.text$iSfffiifi(1,this.overTxt,(W/2),((H/2)-52),66,(this.won?(-1462204):(-30102)),1,0.16,2102282);(this.ui.alpha=1);}
}return pause;}

drawArrow(x,y,s,a,c){let dx=(-M4.sin(a));let dy=(-M4.cos(a));for(let i=(-4);(i<=4);i++){this.ui.circle((x+(((dx*i)*s)/5)),(y+(((dy*i)*s)/5)),2.2,c);}for(let i=0;(i<5);i++){{let k=(1-(i*0.13));let q=(i*0.15);this.ui.circle((x+((((dx*k)+(dy*q)))*s)),(y+((((dy*k)-(dx*q)))*s)),2.4,c);this.ui.circle((x+((((dx*k)-(dy*q)))*s)),(y+((((dy*k)+(dx*q)))*s)),2.4,c);}
}}

scopeUi(W,H){let a=M4.smooth(0.55,0.95,this.ads);let cx=(W/2);let cy=(H/2);let rad=338;(this.ui.alpha=a);this.ui.scope(cx,cy,rad,0.02);let k=(-267383284);let k2=(-535818740);let ppr=(H/this.fov());this.ui.rect(((cx-rad)+6),(cy-3),(rad*0.58),6,0,k);this.ui.rect(((cx+(rad*0.42))-6),(cy-3),(rad*0.58),6,0,k);this.ui.rect((cx-3),((cy+(rad*0.42))-6),6,(rad*0.58),0,k);this.ui.rect((cx-rad),(cy-0.8),(rad*2),1.6,0,k2);this.ui.rect((cx-0.8),(cy-rad),1.6,(rad*2),0,k2);let mil=(ppr*0.001);if(((mil*1)>9)){for(let i=(-8);(i<=8);i++){if((i!==0)){{let q=(i*mil);if((Math.abs(q)<(rad*0.4))){{let t=(((i%5)===0)?9:5);this.ui.rect(((cx+q)-0.8),(cy-t),1.6,(t*2),0,k2);this.ui.rect((cx-t),((cy+q)-0.8),(t*2),1.6,0,k2);}
}}
}}}this.ui.circle(cx,cy,2.6,(-50656));if(((this.sv.has(2)&&(this.ranged>20))&&(this.sv.diff>0))){{let v=Hunt.V0[this.sv.rifle];let t=(this.ranged/v);let drop=(((4.905*t)*t)-(this.zeroAng()*this.ranged));let wl=((((0.5*this.windS)*this.drift())*t)*t);let side=((-M4.sin((this.windA-this.yaw)))*wl);let px=(cx+((side/this.ranged)*ppr));let py=(cy+((drop/this.ranged)*ppr));this.ui.circleRing(px,py,8,2,(-42448));this.ui.circle(px,py,2.4,(-42448));}
}this.ui.text$iSfffiifi(0,((this.ranged>0)?(Math.round(this.ranged)+" m"):"--- m"),(cx+150),(cy+150),26,(-24518),0,0.12,1051140);this.ui.text$iSfffiifi(0,$format(Locale.GERMAN,"%.0fx",[this.zoom]),(cx-150),(cy+150),26,(-24518),2,0.12,1051140);if(((this.aim!==null)&&(this.aim.spotT>0.35))){{let s=(this.aim.s.legal?(this.aim.s.name+((this.want(this.aim)?"":" (nicht im Auftrag)"))):("SCHONZEIT: "+this.aim.s.name));this.ui.text$iSfffiifi(1,s,cx,(cy-272),32,(this.aim.s.legal?(-594990):(-38320)),1,0.15,1314826);if(this.aim.s.legal){this.ui.text$iSfffiifi(0,((("ca. "+this.aim.years)+(((this.aim.years===1)?" Jahr":" Jahre")))+(((this.aim.s.trophy!==null)?((this.aim.trophy>0.72)?", kapital!":((this.aim.trophy>0.48)?", gut":"")):""))),cx,(cy-236),22,(-520688686),1,0.12,1314826);}}
}(this.ui.alpha=1);}

card$ff(W,H){let x=((W/2)+0);let w0=430;let p=(M4.smooth(5.5,5.1,this.cardT)*M4.smooth(0,0.4,this.cardT));let L=this.sv.lefty;let px=(L?((20+this.g.plat.insetL)-(((1-p))*460)):((((W-20)-this.g.plat.insetR)-w0)+(((1-p))*460)));let py=152;if(this.over){return;}this.ui.paper(px,py,w0,152);this.ui.circle((px+74),(py+76),58,(-6442877));this.ui.pic(this.card.s.id,(px+16),(py+18),116,(-1));this.ui.text$iSfffii(1,this.card.s.name,(px+146),(py+12),32,(-14016488),0);this.ui.text$iSfffii(0,$format(Locale.GERMAN,((this.card.weight<20)?"%.1f kg, %d J.":"%.0f kg, %d J."),[this.card.weight,this.card.years]),(px+146),(py+50),21,(-9808838),0);this.ui.text$iSfffii(0,(((Hunt.ZN[this.card.hitZone]+", ")+Math.round(this.card.hitDist))+" m"),(px+146),(py+75),21,(-9808838),0);this.ui.text$iSfffii(1,("+"+this.cardPts),((px+w0)-20),(py+104),34,(-4889315),2);if((this.cardMedal!==null)){{let s=19;while((this.ui.width(0,this.cardMedal,s)>190)){(s-=1);}this.ui.text$iSfffii(0,this.cardMedal,(px+146),(py+112),s,(-4889315),0);}
}}

}
class Game{
constructor(p){this.plat=null;this.r=null;this.ui=null;this.sv=null;this.state=0;this.sel=0;this.tab=0;this.bookSel=8;this.shopSel=0;this.t=0;this.st=0;this.scroll=0;this.scrollV=0;this.world=null;this.hunt=null;this.pLvl=0;this.pMode=0;this.pMiss=null;this.loadStep=0;this.loop="";this.deco=new ArrayList();this.camA=0;this.askReset=false;this.tip=0;this.newStars=0;this.oldRank=0;this.newBest=false;this.show=null;this.showId=(-1);this.toast=null;this.toastT=0;this.M=new Float32Array(16);this.qualityChanged=false;this.slowT=0;this.slowN=0;this.payBase=0;(this.plat=p);(this.r=new Rend(p));(this.ui=new UI(this.r));(this.sv=new Save(p));(this.r.quality=this.sv.quality);}
glInit(){this.r.init();this.ui.init();this.deco.clear();(this.showId=(-1));if((this.world!==null)){{this.r.reupload();if((this.hunt!==null)){for(let a of this.hunt.an.a){this.r.mesh(("m_"+a.s.mesh));}}this.decorate();}
}}

resize(w,h){(this.r.W=w);(this.r.H=h);}

lvlOf(w){for(let i=0;(i<4);i++){if((Lvl.ALL[i]===w.l)){return i;}}return 0;}

go(s){(this.state=s);(this.st=0);(this.scroll=0);(this.scrollV=0);(this.askReset=false);this.ui.dropInput();}

music(n){if((!this.sv.snd)){(n=null);}if(((n===null)?(this.loop!==null):(!(n===this.loop)))){{(this.loop=n);this.plat.loop(n,(((n!==null)&&(n==="musik"))?0.45:0.75));}
}}

pauseGame(){if((((this.state===5)&&(this.hunt!==null))&&(!this.hunt.over))){{this.go(6);}
}this.sv.write();}

back(){switch(this.state){case 0:case 1:return false;case 4:return true;case 5:if(this.hunt.over){return true;}this.go(6);return true;case 6:this.go(5);return true;case 3:this.go(2);return true;default:(this.hunt=null);this.go(1);return true;}}

start(lvl,mode,m){(this.pLvl=lvl);(this.pMode=mode);(this.pMiss=m);(this.tip=new Random().nextInt(Game.TIPS.length));(this.loadStep=0);this.go(4);}

world$i(l){if(((this.world===null)||(this.world.l!==Lvl.ALL[l]))){{(this.world=null);let w=new World(Lvl.ALL[l]);this.r.setWorld(w);(this.world=w);}
}}

decorate(){this.deco.clear();if((this.world===null)){return;}let ids=[Int32Array.of(4,3,14),Int32Array.of(6,17,5),Int32Array.of(8,7,7),Int32Array.of(8,7,13)];let l=this.lvlOf(this.world);let px=Float32Array.of((-14.5),(-19),(-10.8));let pz=Float32Array.of((-33),(-27),(-29));let ya=Float32Array.of(2.5,1.2,3.6);for(let i=0;(i<3);i++){{let s=Spec.S[ids[l][i]];let a=new Animal(s,this.r.mesh(("m_"+s.mesh)),px[i],pz[i],ya[i]);(a.st=((i===1)?0:2));(a.t=5);this.deco.add(a);}
}}

frame(dt){(this.t+=dt);(this.st+=dt);(this.ui.dt=dt);(this.toastT-=dt);this.r.begin();this.ui.begin(this.r.W,this.r.H);if(((this.toast!==null)&&(this.toastT<0))){(this.toast=null);}if((this.state===0)){{this.splash(((this.st>0.1)?"Der Dackel sucht die Brille ...":""));this.ui.flush();if((this.st>0.15)){{let m=Calendar.getInstance().get(2);this.world$i((((m===11)||(m<2))?3:((m<5)?0:((m<8)?1:2))));this.decorate();this.go(1);}
}this.ui.endInput();return;}
}if((this.state===4)){{this.music(null);this.splash(Game.TIPS[this.tip]);this.ui.flush();this.loadStep++;if((this.loadStep===3)){{(this.hunt=null);this.world$i(this.pLvl);(this.hunt=new Hunt(this,this.world,this.pMiss,this.pMode));(this.r.time=0);}
}if(((this.loadStep>3)&&(this.st>1.6))){{for(let i=0;(i<20);i++){for(let a of this.hunt.an.a){a.pose(0.05);}}this.go(5);}
}this.ui.endInput();return;}
}if((((this.state===5)||(this.state===6))||(this.state===7))){{this.music(((this.state===7)?null:this.world.l.amb));let h=this.hunt;if((this.state===5)){{if((!h.over)){h.input(dt);}h.update(dt);if(((h.over&&(h.overT>2.6))&&(h.cine===null))){this.finish();}}
}h.draw();if((this.state===5)){{if(h.hud(dt)){this.go(6);}}
}else{if((this.state===6)){this.pause();}else{this.result();}}for(let q of this.ui.ts.a){if((((this.state===5)&&q.down)&&(q.own===0))){(q.own=9000);}}this.ui.flush();this.ui.endInput();return;}
}this.music("musik");(this.r.time+=dt);this.menuScene(dt);switch(this.state){case 1:this.menu();break;case 2:this.career();break;case 3:this.brief();break;case 8:this.shop(dt);break;case 9:this.book(dt);break;case 10:this.settings();break;case 11:this.free();break;case 12:this.help();break;}if((this.toast!==null)){{let w=(this.ui.width(0,this.toast,26)+60);this.ui.grad(((this.ui.W/2)-(w/2)),620,w,54,18,(-262521304),(-264623331));this.ui.text$iSfffii(0,this.toast,(this.ui.W/2),630,26,(-594990),1);}
}this.ui.flush();this.ui.endInput();}

menuScene(dt){(this.camA+=(dt*0.07));let w0=this.r.wind;(w0[0]=((0.35*M4.sin((this.t*0.3)))+0.2));(w0[1]=0.2);for(let a of this.deco.a){{(a.age+=dt);(a.t-=dt);if((a.t<0)){{(a.t=(4+(Math.random()*7)));if((a.s.id!==17)){(a.st=((a.st===0)?2:0));}}
}(a.y=this.world.height(a.x,a.z));a.pose(dt);}
}let s=(M4.sin(this.camA)*1.4);let ex=((-9.5)+s);let ez=((-41.5)-(M4.cos((this.camA*0.7))*0.7));let ey=(this.world.height(ex,ez)+1.75);let dx=(((-13.1)+(s*0.35))-ex);let dz=((-10)-ez);let dy=((this.world.height((-14.5),(-33))+2.4)-ey);let l=(1/M4.sqrt((((dx*dx)+(dy*dy))+(dz*dz))));this.r.camera(ex,ey,ez,(dx*l),(dy*l),(dz*l),0,0.78,0.2);this.r.scene(this.deco,true);Hunt.ambientParts$ooAfzf(this.r,this.world,this.r.eye,false,this.r.time);if((this.state!==1)){this.ui.rect((-5),(-5),(this.ui.W+10),730,0,(-1945366004));}}

splash(s){let W=this.ui.W;this.ui.grad((-5),(-5),(W+10),730,0,(-14273249),(-15788530));this.ui.circleRing((W/2),300,128,3,1625927748);this.ui.circle((W/2),300,120,(-7363718));this.ui.pic(19,((W/2)-112),192,224,(-1));this.ui.text$iSfffii(1,"Waidmannsheil",(W/2),452,62,(-1462204),1);this.ui.wrap$iSffffifi(0,s,((W/2)-400),545,800,26,(-594990),1.3,1);for(let i=0;(i<3);i++){this.ui.circle((((W/2)-30)+Math.imul(i,30)),660,(5+(3*Math.max(0,M4.sin(((this.t*5)-i))))),(-1058426812));}}

l(){return (28+this.plat.insetL);}

rr(){return ((this.ui.W-28)-this.plat.insetR);}

click(){if(this.sv.snd){this.plat.sound("ui",0.5,1);}}

b(id,x,y,w,h,s,ic,style){let k=this.ui.btn(id,x,y,w,h,s,ic,style);if(k){this.click();}return k;}

coins(x,y){let s=(this.sv.coins+" S");let w=(this.ui.width(1,s,30)+74);this.ui.grad((x-w),y,w,48,24,(-534504942),(-533058787));this.ui.icon(26,((x-w)+30),(y+24),36,(-6631312));this.ui.text$iSfffii(1,s,(x-18),(y+5),30,(-1462204),2);}

head(s){let k=this.b(1,this.l(),20,74,60,"",10,0);this.ui.text$iSfffiifi(1,s,(this.l()+98),22,46,(-594990),0,0.13,1708554);this.coins(this.rr(),26);return k;}

menu(){let W=this.ui.W;let x=(this.l()+14);this.ui.grad((-5),(-5),(560+this.plat.insetL),730,0,0,0);this.ui.shadow((x-120),(-60),560,840,10,150,(-2146956282));this.ui.text$iSfffiifi(1,"Waidmannsheil",x,26,74,(-1462204),0,0.15,1839624);this.ui.text$iSfffiifi(0,"Jagd in den Alpen",(x+6),116,28,(-594990),0,0.13,1839624);if(this.b(10,x,172,370,92,"Aufträge",61,1)){this.go(2);}if(this.b(11,x,280,370,74,"Freie Pirsch",19,0)){this.go(11);}if(this.b(12,x,368,370,74,"Schießstand",17,0)){this.start(0,2,null);}if(this.b(13,x,456,370,74,"Waffenkammer",31,0)){this.go(8);}if(this.b(14,x,544,370,74,"Trophäenbuch",8,0)){this.go(9);}if(this.b(15,x,632,178,60,"Optionen",7,0)){this.go(10);}if(this.b(16,(x+192),632,178,60,"Hilfe",42,0)){this.go(12);}this.coins(this.rr(),24);let k=this.sv.rank();let px=(this.rr()-330);let py=596;this.ui.grad(px,py,330,96,16,(-533058787),(-534504942));this.ui.icon(27,(px+42),(py+48),58,(-1462204));this.ui.text$iSfffii(1,Save.RANK[k],(px+82),(py+12),27,(-594990),0);let q=((k===7)?1:(((this.sv.points-Save.RP[k]|0))/((Save.RP[(k+1|0)]-Save.RP[k]|0))));this.ui.rect((px+84),(py+52),226,10,5,1610612736);this.ui.rect((px+84),(py+52),Math.max(10,(226*q)),10,5,(-1462204));this.ui.text$iSfffii(0,((k===7)?(this.sv.points+" Punkte"):(((this.sv.points+" / ")+Save.RP[(k+1|0)])+" Punkte")),(px+84),(py+66),18,(-1325995054),0);this.ui.icon(4,(this.rr()-60),104,34,(-1462204));this.ui.text$iSfffiifi(1,(""+this.sv.totalStars()),(this.rr()-38),86,28,(-594990),0,0.12,1708554);}

scroller(y0,y1,max){for(let q of this.ui.ts.a){if((((q.on&&(!q.down))&&(q.sy>y0))&&(q.sy<y1))){{let d=(q.py-q.y);(this.scroll+=d);(this.scrollV=(d/Math.max(0.005,this.ui.dt)));if((((q.moved>16)&&(q.own>0))&&(q.own<9000))){(q.own=(-1));}}
}}let any=false;for(let q of this.ui.ts.a){(any=!!(any|q.on));}if((!any)){{(this.scroll+=(this.scrollV*this.ui.dt));(this.scrollV*=Math.exp(((-this.ui.dt)*4)));}
}if((this.scroll<0)){{(this.scroll=0);(this.scrollV=0);}
}if((this.scroll>max)){{(this.scroll=Math.max(0,max));(this.scrollV=0);}
}}

career(){let x0=this.l();let x1=this.rr();let w=((((x1-x0)-20))/2);let rowH=128;this.scroller(96,720,(((10*rowH)+24)-612));for(let i=0;(i<Miss.ALL.length);i++){{let m=Miss.ALL[i];let x=(x0+(((i%2))*((w+20))));let y=((108+(((i/2|0))*rowH))-this.scroll);if(((y>720)||(y<(-40)))){continue;}let open=this.sv.open(i);let done=(this.sv.stars[i]!==0);if((!open)){{this.ui.grad(x,y,w,114,14,(-800965324),(-802280924));this.ui.icon(6,(x+58),(y+57),50,(-7699340));this.ui.text$iSfffii(1,((((i+1|0))+". ")+m.title),(x+112),(y+18),this.fit(1,((((i+1|0))+". ")+m.title),28,(w-126)),(-5989238),0);this.ui.text$iSfffii(0,"Erst die vorherigen Aufträge erledigen",(x+112),(y+62),this.fit(0,"Erst die vorherigen Aufträge erledigen",20,(w-126)),(-7699340),0);continue;}
}this.ui.paper(x,y,w,114);let lc=Int32Array.of((-5207478),(-8411452),(-4887990),(-8614736));this.ui.circle((x+58),(y+57),46,lc[m.lvl]);this.ui.pic(m.ids[0],(x+12),(y+11),92,(-1));let tt=((((i+1|0))+". ")+m.title);let sz=28;while((this.ui.width(1,tt,sz)>(w-128))){sz--;}this.ui.text$iSfffii(1,tt,(x+112),(y+10),sz,(-14016488),0);this.ui.text$iSfffii(0,Lvl.ALL[m.lvl].name,(x+112),(y+46),20,(-9808838),0);for(let k=0;(k<3);k++){this.ui.icon(4,((x+126)+Math.imul(k,34)),(y+88),34,((((this.sv.stars[i]&(1<<k)))!==0)?(-2387160):943729168));}this.ui.text$iSfffii(1,(m.pay+" S"),((x+w)-20),(y+70),27,(-11568582),2);if((!done)){{let tw=(this.ui.width(0,"NEU",17)+18);this.ui.rect((((x+w)-tw)-14),(y+44),tw,24,12,(-3915730));this.ui.text$iSfffii(0,"NEU",(((x+w)-(tw/2))-14),(y+45),17,(-1),1);}
}if(((y>40)&&this.ui.click((200+i|0),x,Math.max(96,y),w,114))){{this.click();(this.sel=i);this.go(3);}
}}
}this.ui.shadow(0,(-40),this.ui.W,118,0,16,(-1072687088));if(this.head("Aufträge vom Oberförster")){this.go(1);}}

goals(m){let s=new StringBuilder();for(let i=0;(i<m.ids.length);i++){{let q=Spec.S[m.ids[i]];s.append(((i>0)?",  ":"")).append(m.cnt[i]).append("x ").append(((m.cnt[i]>1)?q.plural:q.name));}
}return s.toString();}

brief(){let m=Miss.ALL[this.sel];let W=this.ui.W;if(this.head(("Auftrag "+((this.sel+1|0))))){{this.go(2);return;}
}let x=Math.max((this.l()+200),((W/2)-400));let w=Math.min((this.rr()-x),880);this.ui.pic(m.who,(this.l()-20),250,440,(-1));(x=(this.l()+Math.min(380,(W*0.29))));(w=(this.rr()-x));this.ui.paper(x,104,w,440);this.ui.text$iSfffii(1,m.title,(x+34),120,44,(-14016488),0);this.ui.text$iSfffii(0,((Lvl.ALL[m.lvl].name+", ")+Lvl.ALL[m.lvl].sub),(x+34),176,22,(-7706054),0);let h=this.ui.wrap$iSffffif(0,m.text,(x+34),214,(w-68),25,(-12964834),1.28);let y=Math.max(((214+h)+8),380);this.ui.rect((x+34),y,(w-68),2,0,1080049696);this.ui.icon(18,(x+52),(y+34),34,(-3915730));this.ui.text$iSfffii(1,this.goals(m),(x+82),(y+16),this.fit(1,this.goals(m),27,(w-110)),(-14016488),0);let am=(m.ammo+((((this.sv.diff===0)&&(m.ammo>1))?3:0))|0);let e=((((am+(((am===1)?" Patrone":" Patronen")))+(((m.time>0)?(("  ·  "+Math.round((m.time*(((this.sv.diff===0)?1.4:1)))))+" Sekunden"):"")))+(((m.minDist>0)?(("  ·  mindestens "+m.minDist)+" m"):"")))+((m.blatt?"  ·  nur Blattschuss":"")));this.ui.icon(35,(x+52),(y+74),32,(-7706054));this.ui.text$iSfffii(0,e,(x+82),(y+60),this.fit(0,e,23,(w-110)),(-9808838),0);this.ui.grad(x,562,(w-340),132,14,(-533058787),(-534504942));let sn=["Auftrag erfüllen","Ohne Fehlschuss","Nur saubere Treffer"];for(let i=0;(i<3);i++){{this.ui.icon(4,(x+32),(586+Math.imul(i,40)|0),32,((((this.sv.stars[this.sel]&(1<<i)))!==0)?(-1462204):1358359506));this.ui.text$iSfffii(0,sn[i],(x+58),(571+Math.imul(i,40)|0),this.fit(0,sn[i],23,((w-340)-70)),(-594990),0);}
}if((w>760)){this.ui.text$iSfffii(1,(m.pay+" S"),((x+w)-364),604,34,(-1462204),2);}else{this.ui.text$iSfffii(1,(m.pay+" S"),((x+w)-30),128,32,(-11568582),2);}if(this.b(20,((x+w)-316),572,316,104,"Los geht's!",0,1)){this.start(m.lvl,0,m);}}

free(){if(this.head("Freie Pirsch")){{this.go(1);return;}
}let x0=this.l();let w=((((this.rr()-x0)-60))/4);this.ui.text$iSfffii(0,"10 Patronen. Treffer bringen neue. Wie weit kommst du?",(x0+98),78,23,(-789124142),0);let ic=Int32Array.of(47,46,43,45);let c1=Int32Array.of((-2055606),(-8407328),(-2065846),(-10848072));let c2=Int32Array.of((-8758748),(-12620230),(-9818566),(-14800302));let f=[Int32Array.of(4,0,2,1),Int32Array.of(6,5,10,11),Int32Array.of(8,9,7,2),Int32Array.of(8,13,9,2)];for(let i=0;(i<4);i++){{let x=(x0+(i*((w+20))));let y=128;let v=Lvl.ALL[i];this.ui.shadow(x,(y+6),w,540,20,14,(-2147483648));this.ui.grad(x,y,w,540,18,c1[i],c2[i]);this.ui.ring((x+5),(y+5),(w-10),530,14,2,1895821520);this.ui.icon(ic[i],(x+(w/2)),(y+76),104,(-520093697));let sz=34;while((this.ui.width(1,v.name,sz)>(w-30))){sz--;}this.ui.text$iSfffiifi(1,v.name,(x+(w/2)),(y+142),sz,(-1),1,0.12,2102280);this.ui.wrap$iSffffifi(0,v.sub,(x+16),(y+188),(w-32),21,(-251658241),1.15,1);let p=Math.min(96,((w/2)-14));for(let k=0;(k<4);k++){this.ui.pic(f[i][k],(((x+(w/2))-p)+(((k%2))*p)),((y+236)+((((k/2|0))*p)*0.92)),p,(-1));}this.ui.text$iSfffii(0,("Rekord: "+this.sv.best[i]),(x+(w/2)),(y+430),23,(-594990),1);if(this.b((30+i|0),(x+18),(y+462),(w-36),60,"Pirschen",(-1),1)){this.start(i,1,null);}}
}}

shop(dt){if(this.head("Waffenkammer")){{this.go(1);return;}
}let x0=this.l();let lw=400;let tb=["Gewehre","Optik","Zubehör"];for(let i=0;(i<3);i++){if(this.b((40+i|0),(x0+Math.imul(i,136)),100,128,52,tb[i],(-1),((this.tab===i)?1:0))){{(this.tab=i);(this.shopSel=0);}
}}let n=((this.tab===0)?4:((this.tab===1)?3:4));let iic=Int32Array.of(15,38,3,54);let flag=Int32Array.of(1,2,4,8);for(let i=0;(i<n);i++){{let y=(176+Math.imul(i,128)|0);let own=((this.tab===0)?(((this.sv.rifles&(1<<i)))!==0):((this.tab===1)?(this.sv.scope>=i):this.sv.has(flag[i])));let use=((this.tab===0)?(this.sv.rifle===i):((this.tab===1)?(this.sv.scope===i):own));this.ui.paper(x0,y,lw,114);if((this.shopSel===i)){this.ui.ring((x0-2),(y-2),(lw+4),118,16,5,(-1462204));}this.ui.icon(((this.tab===0)?0:((this.tab===1)?1:iic[i])),(x0+50),(y+57),56,(-10861786));let nm=((this.tab===0)?Hunt.RN[i]:((this.tab===1)?Game.SNM[i]:Game.INM[i]));this.ui.text$iSfffii(1,nm,(x0+96),(y+18),28,(-14016488),0);if(own){{this.ui.icon(12,(x0+110),(y+78),26,(-11568582));this.ui.text$iSfffii(0,(use?"ausgerüstet":"gehört dir"),(x0+130),(y+64),21,(-11568582),0);}
}else{this.ui.text$iSfffii(1,((((this.tab===0)?Game.RP[i]:((this.tab===1)?Game.SP[i]:Game.IP[i])))+" S"),(x0+96),(y+58),27,((this.sv.coins>=(((this.tab===0)?Game.RP[i]:((this.tab===1)?Game.SP[i]:Game.IP[i]))))?(-11568582):(-5226450)),0);}if(this.ui.click((50+i|0),x0,y,lw,114)){{this.click();(this.shopSel=i);}
}}
}let x=((x0+lw)+30);let w=(this.rr()-x);this.ui.panel(x,100,w,590);let i=this.shopSel;let nm=((this.tab===0)?Hunt.RN[i]:((this.tab===1)?Game.SNM[i]:Game.INM[i]));this.ui.text$iSfffii(1,nm,(x+30),116,42,(-1462204),0);this.ui.wrap$iSffffif(0,((this.tab===0)?Game.RT[i]:((this.tab===1)?Game.ST[i]:Game.IT[i])),(x+30),172,(w-60),23,(-594990),1.25);if((this.tab===0)){{let a=["Geschoss","Ruhe","Tempo","Wucht"];let v=Float32Array.of((((Hunt.V0[i]-650))/360),(1.12-(Hunt.RSWAY[i]*0.8)),(1.55-(Hunt.RTIME[i]*0.9)),(Hunt.POWER[i]/2.5));for(let k=0;(k<4);k++){{let yy=(478+Math.imul(((k/2|0)),40)|0);let xx=((x+30)+(((k%2))*(((w/2)-20))));this.ui.text$iSfffii(0,a[k],xx,yy,21,(-594990),0);this.ui.rect((xx+104),(yy+9),((w/2)-160),12,6,1610612736);this.ui.rect((xx+104),(yy+9),((((w/2)-160))*M4.clamp(v[k],0.08,1)),12,6,(-1462204));}
}}
}else{if((this.tab===1)){this.ui.text$iSfffii(0,(("Vergrößerung bis "+(Hunt.ZMAX[i]|0))+"-fach"),(x+30),490,26,(-594990),0);}}let own=((this.tab===0)?(((this.sv.rifles&(1<<i)))!==0):((this.tab===1)?(this.sv.scope>=i):this.sv.has(flag[i])));let use=((this.tab===0)?(this.sv.rifle===i):((this.tab===1)?(this.sv.scope===i):own));let pr=((this.tab===0)?Game.RP[i]:((this.tab===1)?Game.SP[i]:Game.IP[i]));if(use){this.ui.text$iSfffii(1,((this.tab===2)?"Gehört dir":"Ausgerüstet"),((x+w)-40),612,34,(-5712758),2);}else{if(own){{if(((this.tab===0)&&this.b(60,((x+w)-330),596,300,70,"Ausrüsten",12,0))){{(this.sv.rifle=i);this.sv.write();}
}}
}else{if(((this.tab===1)&&(i>(this.sv.scope+1|0)))){this.ui.text$iSfffii(0,"Erst das vorherige Glas kaufen",((x+w)-40),616,24,(-4147036),2);}else{if(this.b(61,((x+w)-330),596,300,70,(("Kaufen "+pr)+" S"),31,((this.sv.coins>=pr)?1:(-1)))){{(this.sv.coins=(this.sv.coins-pr)|0);if((this.tab===0)){{(this.sv.rifles=(this.sv.rifles|(1<<i))|0);(this.sv.rifle=i);}
}else{if((this.tab===1)){(this.sv.scope=i);}else{(this.sv.items=(this.sv.items|flag[i])|0);}}if(this.sv.snd){this.plat.sound("geld",0.9,1);}this.sv.write();}
}else{if((this.sv.coins<pr)){this.ui.text$iSfffii(0,(("Noch "+((pr-this.sv.coins|0)))+" S"),((x+w)-350),616,23,(-25990),2);}}}}}this.ui.flush();if((this.tab<2)){this.stage3d((x+(w/2)),370,((this.tab===0)?i:((-1)-i|0)));}}

stage3d(px,py,what){(this.r.stage=true);this.r.clearDepth();this.r.depth(true);this.r.camera(0,300,0,0,0,1,0,0.5,0.05);let d=((((what>=0)?2.35:0.95))*Math.max(1,(720/(((this.rr()-this.l())-430)))));let k=(((2*d)*Math.tan(0.25))/720);let x=((-((px-(this.ui.W/2))))*k);let y=(300-(((py-360))*k));if((what>=0)){{M4.model(this.M,x,y,d,((-1.35)+(M4.sin((this.t*0.7))*0.5)),0.05,0,1);let L=new Float32Array(16);let Q=new Float32Array(16);M4.id(L);(L[14]=(-0.12));(L[13]=(-0.02));M4.mul(Q,this.M,L);Hunt.rifle(this.r,this.sv,what,Q,0);}
}else{{M4.model(this.M,x,y,d,((-1.2)+(this.t*0.5)),0.12,0,((what===(-3))?1.12:1));let L=new Float32Array(16);let Q=new Float32Array(16);M4.id(L);(L[13]=(-0.095));M4.mul(Q,this.M,L);this.r.gloss$SAf(((what===(-1))?"zf0":"zf1"),Q);}
}(this.r.stage=false);this.r.depth(false);}

book(dt){if(this.head("Trophäenbuch")){{this.go(1);return;}
}let x0=this.l();let c=118;for(let i=0;(i<Game.BOOKIDS.length);i++){{let id=Game.BOOKIDS[i];let x=(x0+(((i%4))*((c+10))));let y=(104+(((i/4|0))*((c+26))));let k=(this.sv.kills[id]>0);this.ui.paper(x,y,c,(c+14));if((this.bookSel===id)){this.ui.ring((x-2),(y-2),(c+4),(c+18),14,5,(-1462204));}this.ui.pic(id,(x+9),(y+6),100,(k?(-1):(-1876944880)));if(k){{this.ui.text$iSfffii(1,(this.sv.kills[id]+"x"),((x+c)-10),((y+c)-18),23,(-14016488),2);if((this.sv.medal[id]>0)){this.ui.icon(27,(x+20),((y+c)-4),30,((this.sv.medal[id]===3)?(-2513632):((this.sv.medal[id]===2)?(-7696232):(-5938646))));}}
}if(this.ui.click((70+i|0),x,y,c,(c+14))){{this.click();(this.bookSel=id);}
}}
}let x=((x0+(4*((c+10))))+18);let w=(this.rr()-x);this.ui.panel(x,100,w,590);let s=Spec.S[this.bookSel];let k=(this.sv.kills[this.bookSel]>0);this.ui.text$iSfffii(1,(((this.bookSel===12)&&(!k))?"???":s.name),(x+30),114,44,(-1462204),0);let z=(k?(((((("Erlegt: "+this.sv.kills[this.bookSel])+"   Weitester Schuss: ")+this.sv.dist[this.bookSel])+" m   Schwerstes Stück: ")+(((this.sv.weight[this.bookSel]>=200)?(""+Math.round((this.sv.weight[this.bookSel]/10))):$format(Locale.GERMAN,"%.1f",[(this.sv.weight[this.bookSel]/10)]))))+" kg"):"Noch nicht erlegt");let sz=22;while((this.ui.width(0,z,sz)>(w-60))){sz--;}this.ui.text$iSfffii(0,z,(x+30),168,sz,(-10096),0);this.ui.wrap$iSffffif(0,Game.BT[this.bookSel],(x+30),560,(w-60),23,(-594990),1.25);this.ui.text$iSfffii(0,("Gartenzwerge: "+this.sv.gnomes),(x+30),648,21,(-20320),0);this.ui.flush();if((this.showId!==this.bookSel)){{(this.showId=this.bookSel);(this.show=new Animal(s,this.r.mesh(("m_"+s.mesh)),0,5,0));(this.show.st=2);(this.show.t=2);}
}(this.show.age+=dt);(this.show.t-=dt);if((this.show.t<0)){{(this.show.t=3.5);(this.show.st=((this.show.st===2)?0:(((this.show.st===0)&&(!s.bird))?1:2)));}
}(this.show.speed+=((((((this.show.st===1)?s.walk:0))-this.show.speed))*Math.min(1,(dt*4))));this.show.pose(dt);this.r.clearDepth();this.r.depth(true);let top=this.show.m.maxY;let sc=((top*1.18)+0.06);let d=(((sc*720)/330)/((2*Math.tan(0.25))));let kk=(((2*d)*Math.tan(0.25))/720);this.r.camera(0,300,0,0,0,1,0,0.5,0.05);this.r.show(this.show,((-(((x+(w/2))-(this.ui.W/2))))*kk),(300-(184*kk)),d,(this.t*0.6),(k?0:0.97));this.r.depth(false);}

fit(f,s,sz,w){let q=this.ui.width(f,s,sz);return ((q>w)?((sz*w)/q):sz);}

row(y,s){this.ui.text$iSfffii(1,s,(this.l()+60),y,30,(-594990),0);}

settings(){if(this.head("Optionen")){{this.sv.write();this.go(1);return;}
}let x=this.l();let w=(this.rr()-x);this.ui.panel(x,100,w,590);let c=(x+Math.min(430,(w*0.33)));let bw=Math.min(196,((((this.rr()-c)-24))/3));this.row(126,"Schwierigkeit");let d=["Gemütlich","Normal","Waidmann"];for(let i=0;(i<3);i++){if(this.b((80+i|0),(c+(i*bw)),118,(bw-12),56,d[i],(-1),((this.sv.diff===i)?1:0))){(this.sv.diff=i);}}let dt=["Kein Geschossabfall, kein Wind, ruhige Hand, mehr Patronen.","Geschossabfall und Wind zählen. Visier auf 150 Meter eingeschossen.","Scheues Wild, zittrige Hände, anderthalbfache Punkte."];this.ui.text$iSfffii(0,dt[this.sv.diff],c,184,this.fit(0,dt[this.sv.diff],20,((this.rr()-c)-20)),(-1057559598),0);this.row(232,"Empfindlichkeit");let zx=c;let zw=Math.min(560,((this.rr()-c)-60));let q=(((this.sv.sens-0.3))/2.2);this.ui.rect(zx,246,zw,12,6,(-2147483648));this.ui.rect(zx,246,(zw*q),12,6,(-1462204));this.ui.circle((zx+(zw*q)),252,20,(-594990));this.ui.press(84,(zx-30),215,(zw+60),74);let h=this.ui.held(84);if((h!==null)){(this.sv.sens=(0.3+(2.2*M4.clamp((((h.x-zx))/zw),0,1))));}this.row(316,"Grafik");let g=["Sparsam","Mittel","Schön"];for(let i=0;(i<3);i++){if(this.b((86+i|0),(c+(i*bw)),306,(bw-12),56,g[i],(-1),((this.sv.quality===i)?1:0))){{(this.sv.quality=i);(this.r.quality=i);(this.qualityChanged=true);}
}}this.row(398,"Ton und Vibration");if(this.b(90,c,388,184,56,(this.sv.snd?"Ton an":"Ton aus"),(this.sv.snd?14:15),(this.sv.snd?1:0))){(this.sv.snd=(!this.sv.snd));}if(this.b(91,(c+196),388,250,56,(this.sv.vib?"Vibration an":"Vibration aus"),62,(this.sv.vib?1:0))){(this.sv.vib=(!this.sv.vib));}this.row(480,"Bedienung");if(this.b(92,c,470,300,56,(this.sv.lefty?"Linkshänder":"Rechtshänder"),(-1),0)){(this.sv.lefty=(!this.sv.lefty));}this.row(562,"Spielstand");if((!this.askReset)){{if(this.b(93,c,552,300,56,"Zurücksetzen",48,0)){(this.askReset=true);}}
}else{{this.ui.text$iSfffii(0,"Wirklich alles löschen?",c,566,24,(-25990),0);let o=((c+this.ui.width(0,"Wirklich alles löschen?",24))+24);if(this.b(94,o,552,150,56,"Löschen",(-1),2)){{this.sv.reset();(this.askReset=false);(this.toast="Neuer Jäger, neues Glück!");(this.toastT=2.5);}
}if(this.b(95,(o+164),552,110,56,"Nein",(-1),0)){(this.askReset=false);}}
}this.ui.text$iSfffii(0,"Schriften: Bree Serif, Nunito Sans (SIL Open Font License). Symbole: Material Design Icons (Apache 2.0). Alles andere selbst gebaut.",(x+34),642,Math.min(17,((17*((w-60)))/1080)),(-1862865966),0);}

autoQuality(raw){if(((((this.state!==5)||(this.hunt===null))||(this.hunt.time<2))||(raw>0.5))){return;}(this.slowT+=raw);if((++this.slowN>=80)){{if((((this.slowT/this.slowN)>0.04)&&(this.r.quality>0))){{this.r.quality--;(this.qualityChanged=true);}
}(this.slowT=(this.slowN=0));}
}}

help(){if(this.head("So geht's")){{this.go(1);return;}
}let x0=this.l();let w=((((this.rr()-x0)-20))/2);let ic=Int32Array.of(57,1,2,0,18,28,23,16);let a=["Umschauen","Zielen","Luft anhalten","Schießen","Blattschuss","Wind und Fall","Stand wechseln","Ansprechen"];let bb=["Mit dem Finger über den Bildschirm wischen. Du kannst auch auf dem Abzug wischen.","Fernrohr-Knopf tippen. Links am Regler stellst du die Vergrößerung ein.","Lungen-Knopf gedrückt halten. Das Fadenkreuz wird ruhig, solange die Luft reicht.","Fadenkreuz-Knopf tippen. Nach jedem Schuss wird repetiert.","Knapp hinter die Schulter, untere Hälfte. Bringt die meisten Punkte.","Eingeschossen auf 150 m. Weiter weg etwas höher halten, Wind ausgleichen.","Drei Hochsitze je Revier. Der Leiter-Knopf bringt dich zum nächsten.","Durchs Glas anschauen: Name und Entfernung erscheinen. Rot heißt Schonzeit!"];for(let i=0;(i<8);i++){{let x=(x0+(((i%2))*((w+20))));let y=(104+Math.imul(((i/2|0)),148)|0);this.ui.paper(x,y,w,134);this.ui.circle((x+58),(y+67),42,(-11769034));this.ui.icon(ic[i],(x+58),(y+67),52,(-594990));this.ui.text$iSfffii(1,a[i],(x+118),(y+12),28,(-14016488),0);this.ui.wrap$iSffffif(0,bb[i],(x+118),(y+50),(w-136),20,(-10861008),1.2);}
}}

pause(){let W=this.ui.W;let x=((W/2)-250);this.ui.rect((-5),(-5),(W+10),730,0,(-1878520824));this.ui.panel(x,110,500,500);this.ui.text$iSfffii(1,"Brotzeit!",(W/2),128,54,(-1462204),1);this.ui.text$iSfffii(0,((this.pMiss!==null)?this.pMiss.title:((this.pMode===1)?"Freie Pirsch":"Schießstand")),(W/2),196,24,(-594990),1);if(this.b(100,(x+60),244,380,76,"Weiter",9,1)){{this.go(5);return;}
}if(this.b(103,(x+60),334,380,66,"Neu starten",48,0)){{this.start(this.pLvl,this.pMode,this.pMiss);return;}
}if(this.b(104,(x+60),414,380,66,(this.sv.snd?"Ton an":"Ton aus"),(this.sv.snd?14:15),0)){(this.sv.snd=(!this.sv.snd));}if(this.b(105,(x+60),494,380,66,"Aufgeben",32,2)){{(this.sv.coins=Math.max(0,(this.sv.coins+Math.max(0,this.hunt.earned)|0)));(this.hunt=null);this.sv.write();this.decorate();this.go(1);}
}}

finish(){let h=this.hunt;(this.oldRank=this.sv.rank());(this.newStars=0);(this.newBest=false);(this.payBase=0);if((h.mode===0)){{if(h.won){{let i=0;for(let k=0;(k<Miss.ALL.length);k++){if((Miss.ALL[k]===this.pMiss)){(i=k);}}(this.newStars=((1|(((h.misses===0)?2:0)))|((((h.unclean===0)&&(h.protectedHits===0))?4:0))));let first=(this.sv.stars[i]===0);let add=$bitCount((this.newStars&(~this.sv.stars[i])));(this.sv.stars[i]=(this.sv.stars[i]|this.newStars)|0);(this.payBase=(first?this.pMiss.pay:(this.pMiss.pay/4|0)));(this.payBase=(this.payBase+Math.imul(add,40))|0);if((i===0)){(this.sv.tut=true);}}
}}
}else{if((h.mode===1)){{if((h.score>this.sv.best[this.pLvl])){{(this.newBest=true);(this.sv.best[this.pLvl]=h.score);}
}}
}else{{if((h.score>this.sv.range)){{(this.newBest=true);(this.sv.range=h.score);}
}(this.payBase=20);}
}}(this.sv.coins=Math.max(0,((this.sv.coins+this.payBase|0)+h.earned|0)));(this.sv.points=(this.sv.points+Math.max(0,h.score))|0);this.sv.write();this.go(7);}

result(){let h=this.hunt;let W=this.ui.W;let x=((W/2)-440);let w=880;this.ui.rect((-5),(-5),(W+10),730,0,(((((M4.smooth(0,0.4,this.st)*160))|0)<<24)|527368));(this.ui.alpha=M4.smooth(0,0.35,this.st));this.ui.paper(x,60,w,500);let car=(h.mode===0);this.ui.text$iSfffii(1,(car?(h.won?"Waidmannsheil!":"Waidmannspech!"):"Strecke gelegt!"),(W/2),76,58,(h.won?(-4889315):(-5752280)),1);this.ui.pic((h.won?(((this.pMiss!==null)?this.pMiss.who:20)):19),(x+16),236,260,(-1));let tx=(x+290);let tw=(w-330);let txt=(car?(h.won?this.pMiss.done:((h.overTxt+" ")+(((h.protectedHits>1)?"So geht das nicht! Schau durchs Glas, bevor du abdrückst.":"Macht nix, auch der Kaiser hat danebengeschossen. Probier's gleich nochmal!")))):((h.mode===1)?((h.kills+" Stück Wild auf der Strecke.")+((this.newBest?" Neuer Revierrekord!":""))):(this.newBest?"Neuer Rekord am Schießstand! Der Ferdl ist nervös.":"Sauber geschossen. Eine Serie geht noch!")));if(car){for(let i=0;(i<3);i++){{let p=M4.smooth((0.5+(i*0.35)),(0.75+(i*0.35)),this.st);let on=(((this.newStars&(1<<i)))!==0);this.ui.icon(4,(((W/2)-84)+Math.imul(i,84)),186,82,809511440);if((on&&(p>0))){{this.ui.icon(4,(((W/2)-84)+Math.imul(i,84)),186,(82*((2-p))),((((((p*255))|0)<<24))|14390056));if(((((this.st-this.ui.dt)<(0.5+(i*0.35)))&&(this.st>=(0.5+(i*0.35))))&&this.sv.snd)){this.plat.sound("stern",0.5,(1+(i*0.12)));}}
}}
}}else{this.ui.text$iSfffii(1,(h.score+" Punkte"),(W/2),152,50,(-14016488),1);}let hh=this.ui.wrap$iSffffif(0,(("„"+txt)+"“"),tx,240,tw,25,(-12964834),1.28);let y=Math.max(352,((240+hh)+14));let a=["Punkte","Fehlschüsse",(car?"Lohn vom Oberförster":"Startgeld"),"Wildbret und Extras"];let v=[(""+h.score),(""+h.misses),(this.payBase+" S"),(h.earned+" S")];for(let i=0;(i<4);i++){{if((((!car)&&(h.mode===1))&&(i===2))){continue;}this.ui.text$iSfffii(0,a[i],tx,y,23,(-9808838),0);this.ui.text$iSfffii(1,v[i],((x+w)-40),(y-3),26,((i<2)?(-14016488):(-11568582)),2);(y+=35);}
}let rk=this.sv.rank();if((rk>this.oldRank)){{this.ui.rect((x+40),506,(w-80),40,20,(-1462204));this.ui.text$iSfffii(1,(("Befördert zum "+Save.RANK[rk])+"!"),(W/2),506,28,(-14016488),1);}
}(this.ui.alpha=1);if((this.st<0.4)){return;}let nx=(((car&&h.won)&&(this.sel<(Miss.ALL.length-1|0)))&&this.sv.open((this.sel+1|0)));let bw=280;let bx=((W/2)-((nx?((1.5*bw)+20):(bw+10))));if(this.b(110,bx,588,bw,78,"Menü",32,0)){{(this.hunt=null);this.decorate();this.go(1);return;}
}if(this.b(111,((bx+bw)+20),588,bw,78,"Nochmal",48,(nx?0:1))){{this.start(this.pLvl,this.pMode,this.pMiss);return;}
}if((nx&&this.b(112,((bx+(2*bw))+40),588,bw,78,"Nächster",11,1))){{this.sel++;(this.hunt=null);this.decorate();this.go(3);}
}}

bubble(who,s,left,y){let a=M4.clamp((left/0.3),0,1);let sz=23;let W=this.ui.W;let w=Math.min(Math.min(540,(W-700)),(this.ui.width(0,s,sz)+10));let h=this.ui.wrap$iSffffif(0,s,0,0,w,sz,0,1.22);let bw=(w+130);let bh=Math.max(92,(h+26));let x=(((W/2)-(bw/2))+((this.sv.lefty?40:(-40))));let y0=(700-bh);(this.ui.alpha=a);this.ui.paper(x,y0,bw,bh);this.ui.circle((x+52),(y0+(bh/2)),41,(-7363718));this.ui.pic(who,(x+8),((y0+(bh/2))-46),88,(-1));this.ui.wrap$iSffffif(0,s,(x+108),(y0+(((bh-h))/2)),(w+4),sz,(-14016488),1.22);(this.ui.alpha=1);}

}
function $statics(){
Sh.DUMP=null;
Lvl.ALL=new Array(4).fill(null);
{let l=(Lvl.ALL[0]=new Lvl());(l.name="Hubertuswiese");(l.sub="Herbstmorgen, Bodennebel");(l.amb="amb_wald");(l.seed=11);(l.az=(-62));(l.el=17);(l.sun=Lvl.c(2.75,1.95,1.12));(l.up=Lvl.c(0.4,0.47,0.6));(l.dn=Lvl.c(0.25,0.22,0.15));(l.fogC=Lvl.c(0.5,0.6,0.72));(l.fogS=Lvl.c(1.25,0.84,0.44));(l.top=Lvl.c(0.13,0.31,0.66));(l.fog=6.2E-4);(l.mist=0.003);(l.mistY=(-2));(l.mistF=0.24);(l.cloud=0.52);(l.exp=1.12);(l.mtnFog=3.0E-4);(l.mtnMist=0.62);(l.hill=5);(l.tilt=17);(l.rise=26);(l.gA=Lvl.c(0.47,0.52,0.25));(l.gB=Lvl.c(0.68,0.6,0.32));(l.soil=Lvl.c(0.42,0.33,0.22));(l.grass=1);(l.flowers=0.35);(l.rocks=0.25);(l.forest=1);(l.trees=Float32Array.of(0.26,0.17,0.1,0.07,0.2,0.14,0.06));(l.leaf=[Lvl.c(0.86,0.55,0.16),Lvl.c(0.74,0.38,0.15),Lvl.c(0.9,0.72,0.22),Lvl.c(0.6,0.58,0.22),Lvl.c(0.62,0.27,0.13)]);(l.wind=2);(l.part=1);(l.stands=[Float32Array.of(0,(-72)),Float32Array.of((-122),25),Float32Array.of(112,62)]);(l=(Lvl.ALL[1]=new Lvl()));(l.name="Gamsalm");(l.sub="Hochgebirge, strahlender Tag");(l.amb="amb_alm");(l.seed=29);(l.az=48);(l.el=46);(l.sun=Lvl.c(2.55,2.35,2));(l.up=Lvl.c(0.46,0.58,0.82));(l.dn=Lvl.c(0.27,0.28,0.2));(l.fogC=Lvl.c(0.56,0.7,0.88));(l.fogS=Lvl.c(0.85,0.85,0.8));(l.top=Lvl.c(0.08,0.24,0.66));(l.fog=5.5E-4);(l.mist=0);(l.mistF=0.1);(l.cloud=0.46);(l.exp=0.92);(l.mtnFog=2.8E-4);(l.mtnMist=0.22);(l.hill=10);(l.tilt=34);(l.rise=40);(l.lake=true);(l.gA=Lvl.c(0.33,0.47,0.2));(l.gB=Lvl.c(0.47,0.52,0.27));(l.soil=Lvl.c(0.5,0.47,0.38));(l.grass=0.8);(l.flowers=1.3);(l.rocks=1.6);(l.forest=0.42);(l.trees=Float32Array.of(0.28,0.18,0.22,0.32,0,0,0));(l.leaf=[Lvl.c(0.5,0.62,0.24)]);(l.wind=4);(l.part=0);(l.stands=[Float32Array.of(0,(-72)),Float32Array.of((-122),35),Float32Array.of(108,90)]);(l=(Lvl.ALL[2]=new Lvl()));(l.name="Hirschgraben");(l.sub="Abendrot zur Brunftzeit");(l.amb="amb_abend");(l.seed=47);(l.az=58);(l.el=17);(l.sun=Lvl.c(3.6,1.75,0.72));(l.up=Lvl.c(0.34,0.37,0.6));(l.dn=Lvl.c(0.22,0.18,0.16));(l.fogC=Lvl.c(0.4,0.38,0.52));(l.fogS=Lvl.c(1.55,0.72,0.26));(l.top=Lvl.c(0.1,0.17,0.46));(l.fog=5.5E-4);(l.mist=0.0016);(l.mistY=(-2));(l.mistF=0.22);(l.cloud=0.58);(l.exp=1.18);(l.mtnFog=3.4E-4);(l.mtnMist=0.55);(l.hill=6);(l.tilt=20);(l.rise=30);(l.gA=Lvl.c(0.62,0.55,0.28));(l.gB=Lvl.c(0.7,0.46,0.28));(l.soil=Lvl.c(0.4,0.29,0.21));(l.grass=1.1);(l.flowers=0.15);(l.rocks=0.4);(l.forest=0.92);(l.trees=Float32Array.of(0.24,0.2,0.1,0.16,0.1,0.06,0.14));(l.leaf=[Lvl.c(0.9,0.6,0.16),Lvl.c(0.88,0.7,0.2),Lvl.c(0.76,0.3,0.1)]);(l.wind=2.5);(l.part=1);(l.stands=[Float32Array.of(0,(-72)),Float32Array.of((-118),40),Float32Array.of(116,40)]);(l=(Lvl.ALL[3]=new Lvl()));(l.name="Winterrevier");(l.sub="Mondnacht im Neuschnee");(l.amb="amb_winter");(l.seed=83);(l.az=(-28));(l.el=27);(l.sun=Lvl.c(0.98,1.1,1.4));(l.up=Lvl.c(0.18,0.24,0.4));(l.dn=Lvl.c(0.13,0.16,0.26));(l.fogC=Lvl.c(0.1,0.15,0.28));(l.fogS=Lvl.c(0.26,0.34,0.5));(l.top=Lvl.c(0.016,0.03,0.095));(l.fog=8.0E-4);(l.mist=0.001);(l.mistY=0);(l.mistF=0.12);(l.cloud=0.42);(l.star=1);(l.snow=1);(l.exp=1.12);(l.mtnFog=4.2E-4);(l.mtnMist=0.55);(l.hill=5);(l.tilt=18);(l.rise=28);(l.gA=Lvl.c(0.62,0.6,0.46));(l.gB=Lvl.c(0.55,0.5,0.4));(l.soil=Lvl.c(0.45,0.4,0.34));(l.grass=0.22);(l.flowers=0);(l.rocks=0.4);(l.forest=1);(l.trees=Float32Array.of(0.38,0.28,0.22,0.02,0,0,0.1));(l.leaf=[Lvl.c(0.5,0.4,0.3)]);(l.wind=3);(l.part=2);(l.stands=[Float32Array.of(0,(-72)),Float32Array.of((-120),25),Float32Array.of(112,62)]);}

Spec.S=[new Spec(0,"hase","Feldhase","Feldhasen","d",true,60,3,6,0.1,0.055,0.05,0.7,9,0.9,null,null),new Spec(1,"fasan","Fasan","Fasane","d",true,70,1.1,1.6,0.1,0.04,0.035,0.5,9,1.1,"fasan",null),new Spec(2,"fuchs","Fuchs","Füchse","d",true,90,5,9,0.095,0.07,0.06,1.1,10,1.2,"wuff1",null),new Spec(3,"reh_geiss","Rehgeiß","Rehgeißen","e",true,80,14,21,0.15,0.08,0.06,0.9,11,1,"schrecken",null),new Spec(4,"reh_bock","Rehbock","Rehböcke","d",true,130,16,25,0.155,0.085,0.065,0.9,11,1,"schrecken","Krone"),new Spec(5,"gams","Gams","Gams","e",true,170,25,45,0.175,0.1,0.07,0.9,10,1.1,"pfiff","Krucken"),new Spec(6,"steinbock","Steinbock","Steinböcke","d",true,260,60,110,0.225,0.13,0.09,0.8,8,0.8,"pfiff","Gehörn"),new Spec(7,"hirsch_tier","Rottier","Rottiere","s",true,140,60,95,0.235,0.11,0.1,1.1,13,1,"schrecken",null),new Spec(8,"hirsch","Rothirsch","Rothirsche","d",true,300,140,230,0.28,0.17,0.12,1.1,13,0.9,"roehren","Geweih"),new Spec(9,"keiler","Keiler","Keiler","d",true,200,70,160,0.27,0.2,0.15,1.1,11,0.7,"grunzen","Waffen"),new Spec(10,"murmeltier","Murmeltier","Murmeltiere","s",true,75,3,6,0.105,0.065,0.055,0.5,5,1.3,"pfiff",null),new Spec(11,"auerhahn","Auerhahn","Auerhähne","d",true,220,4,5.5,0.15,0.06,0.045,0.5,9,1.2,"fasan","Stoß"),new Spec(12,"wolpertinger","Wolpertinger","Wolpertinger","d",true,1000,3.3,6.6,0.11,0.055,0.055,0.8,9,0.6,"kichern","Alles dran"),new Spec(13,"schneehase","Schneehase","Schneehasen","d",true,90,2,4,0.1,0.055,0.05,0.7,10,1,null,null),new Spec(14,"reh_kitz","Rehkitz","Rehkitze","s",false,(-250),4,9,0.1,0.055,0.05,0.9,9,1,"schrecken",null),new Spec(15,"frischling","Frischling","Frischlinge","d",false,(-250),4,9,0.095,0.07,0.055,1,8,0.8,"grunzen",null),new Spec(16,"luchs","Luchs","Luchse","d",false,(-500),18,26,0.14,0.1,0.09,0.9,12,1.1,null,null),new Spec(17,"kuh","Kuh vom Sepp","Kühe vom Sepp","e",false,(-800),550,700,0.42,0.24,0.17,0.5,4,0.25,"muh",null),new Spec(18,"adler","Steinadler","Steinadler","d",false,(-500),3,6,0.16,0.07,0.06,6,10,0.1,null,null),new Spec(19,"dackel","Dackel","Dackel","d",false,(-9999),8,9,0.08,0.05,0.05,1.4,5,0,"wuff",null)];
Miss.ALL=[Miss.m(0,"Aller Anfang ist Hase",120,8,Miss.a(Int32Array.of(0,2)),"Waidmannsheil! Ich bin der Oberförster Ferdl. Bevor ich dir einen Hirsch anvertraue, zeigst mir, dass du einen Hasen triffst. Zwei Stück, bitte. Die Oma will Hasenbraten.","Die Oma ist begeistert. Der Hase weniger."),Miss.m(0,"Der Rosenkavalier",160,5,Miss.a(Int32Array.of(4,1)),"Ein Rehbock frisst meiner Frau seit Wochen die Rosen vom Balkon. Einen Bock brauch ich, keine Geiß und schon gar kein Kitz! Also: erst ansprechen, dann schießen.","Die Rosen sind gerettet. Und der Haussegen auch."),Miss.m(0,"Reineke räumt auf",180,6,Miss.a(Int32Array.of(2,2)),"Meine drei besten Hennen sind weg: Berta, Gerti und die Frau Doktor. Der Fuchs war's, ich hab Zeugen. Zwei Füchse treiben sich auf der Wiese herum.","Im Hendlstall wird heute gefeiert."),Miss.m(1,"Pfeifkonzert",200,8,Miss.a(Int32Array.of(10,3)),"Willkommen auf der Alm! Die Murmeltiere haben die Skipiste untergraben. Der Liftbetreiber steckt bis zur Hüfte in einem Loch. Drei Stück, und Finger weg von den Kühen vom Sepp!","Der Liftbetreiber ist wieder frei. Er schickt einen Schnaps."),Miss.m(0,"Sonntagsbraten",220,8,Miss.a(Int32Array.of(1,2,0,2)),"Der Kirchenwirt braucht was für die Sonntagskarte. Zwei Fasane und zwei Hasen. Die Fasane fliegen auf, sobald es kracht. Überleg dir gut, wen du zuerst nimmst.","Der Wirt hat dich als Vorspeise UND Hauptspeise gelobt."),Miss.m(2,"Der Platzhirsch",300,4,Miss.a(Int32Array.of(8,1)),"Brunftzeit im Hirschgraben. Der alte Platzhirsch röhrt so laut, dass der Bürgermeister nicht schlafen kann. Ein sauberer Schuss, dann hat das Dorf wieder Ruhe.","Der Bürgermeister schläft. Im Gemeinderat, aber immerhin."),Miss.m(1,"Gamsbart gesucht",320,5,Miss.a(Int32Array.of(5,1)),"Mein Gamsbart am Hut schaut aus wie ein alter Rasierpinsel. Ich brauch Nachschub. Aber sportlich, mindestens 150 Meter Entfernung!","Ein Gamsbart wie aus dem Bilderbuch!").dist(150),Miss.m(2,"Sauerei im Maisfeld",360,9,Miss.a(Int32Array.of(9,3)),"Die Sauen haben dem Bauern Sepp den Mais umgegraben. Er ist außer sich und will sofort Ergebnisse. Drei Keiler, du hast vier Minuten!","Der Sepp lädt zum Spanferkel. Der Mais kommt als Beilage.").secs(240).who$i(21),Miss.m(0,"Saubere Arbeit",380,7,Miss.a(Int32Array.of(4,1,2,1,0,1)),"Prüfung! Ein Bock, ein Fuchs, ein Hase, und jeder mit einem sauberen Blattschuss. Gleich hinter die Schulter, da sitzt die Kammer. Alles andere zählt nicht.","Bestanden! Ich hab nur ein bisserl geweint.").blatt$(),Miss.m(3,"Weiße Weihnacht",400,8,Miss.a(Int32Array.of(13,3)),"Schneehasen im Schnee! Wer hat sich das ausgedacht? Drei Stück für den Festtagsbraten. Schau auf die schwarzen Ohrspitzen. Und falls du Glöckerl hörst: das ist NICHT Rotwild.","Festessen gesichert. Das Christkind war beeindruckt."),Miss.m(1,"König der Felsen",450,4,Miss.a(Int32Array.of(6,1)),"Der Steinbock hat dem Pfarrer beim Wandern die Jause gestohlen. Mitsamt dem Rucksack. Eine Schande! Bring ihn zur Strecke und wenn möglich auch die Wurstsemmel.","Die Wurstsemmel ist leider nicht mehr aufgetaucht."),Miss.m(2,"Drückjagd",480,12,Miss.a(Int32Array.of(9,3)),"Heute wird gedrückt! Die Treiber machen Lärm, die Sauen kommen flott. Vorhalten, ruhig bleiben, mitziehen. Drei Keiler in drei Minuten!","Laufende Sauen! Da ziehen sogar die Treiber den Hut.").secs(180).drive$(),Miss.m(3,"Nachtschicht",500,8,Miss.a(Int32Array.of(9,2,2,1)),"Mondschein, minus zwölf Grad, der Tee ist gefroren. Beste Bedingungen! Zwei Keiler und ein Fuchs. Und Obacht auf die Frischlinge, die sind tabu.","Komm rein, der Kachelofen ist warm."),Miss.m(1,"Der weite Schuss",600,5,Miss.a(Int32Array.of(5,1,6,1)),"Heute zeigst, was das Gewehr kann. Eine Gams und ein Steinbock, beide jenseits von 200 Metern. Denk an den Geschossabfall und schau auf den Wind.","Der Schuss wird am Stammtisch jedes Jahr um 50 Meter länger.").dist(200),Miss.m(2,"Rotwild-Quartett",650,8,Miss.a(Int32Array.of(7,3,8,1)),"Der Abschussplan ist unerbittlich: drei Rottiere und ein Hirsch. Die Tiere passen aufeinander auf. Wenn eines sichert, sichern alle.","Abschussplan erfüllt. Jetzt fehlt nur noch der Papierkram."),Miss.m(0,"Der Auerhahn balzt",650,3,Miss.a(Int32Array.of(11,1)),"Ein Auerhahn hält sich für den Chef vom Revier und hat gestern einen Radfahrer verprügelt. Du hast drei Patronen. Er sieht alles, er hört alles, er verzeiht nichts.","Der Radfahrer fährt wieder. Mit Helm."),Miss.m(3,"Stille Nacht",800,1,Miss.a(Int32Array.of(8,1)),"Eine Nacht. Ein Hirsch. Eine einzige Patrone. Die andere Schachtel hat der Waldi vergraben. Lass dir Zeit, halt die Luft an, und dann: sitzen muss er.","EIN Schuss! Waldi gräbt vor lauter Respekt die Schachtel wieder aus."),Miss.m(3,"Drückjagd im Schnee",850,12,Miss.a(Int32Array.of(9,4)),"Die große Winterdrückjagd! Vier Keiler auf der Flucht, zweieinhalb Minuten. Der Glühwein kommt erst DANACH, das gilt auch für die Treiber.","Die Treiber haben leider schon vorher angefangen.").secs(150).drive$(),Miss.m(1,"Großes Bergprogramm",1000,9,Miss.a(Int32Array.of(5,2,6,1,10,2)),"Der Landesjägermeister schaut heute mit dem Fernglas zu. Zwei Gams, ein Steinbock, zwei Murmeltiere. Und bitte keine Kuh, der Sepp zählt nach!","Der Landesjägermeister hat applaudiert und dabei sein Fernglas fallen lassen."),Miss.m(0,"Das Fabelwesen",2000,5,Miss.a(Int32Array.of(12,1)),"Setz dich hin. Trink was. Ich hab ihn GESEHEN: Hasenkörper, Geweih, Flügel. Den Wolpertinger! Keiner glaubt mir. Bring ihn, und du wirst zur Legende.","Ich hab's immer gewusst! Du bist offiziell der Jagdkönig!")];
Save.RANK=["Treiber","Jungjäger","Pirschgänger","Revierjäger","Oberjäger","Oberförster","Landesjägermeister","Jagdkönig"];
Save.RP=Int32Array.of(0,600,2000,5000,10000,18000,30000,50000);
Animal.R=new Random();
Animal.NRM=new Float32Array(3);
Animal.P0=new Float32Array(3);
Animal.P1=new Float32Array(3);
Animal.TT=new Float32Array(1);
UI.BASE=Float32Array.of(37.44,48,52.800003);
Hunt.RN=["Förster 98","Gamsjaga","Hubertus Magnum","Kaiserstutzen"];
Hunt.V0=Float32Array.of(780,860,930,1010);
Hunt.RSWAY=Float32Array.of(1,0.82,0.74,0.5);
Hunt.RTIME=Float32Array.of(1.45,1.15,1.3,0.95);
Hunt.POWER=Float32Array.of(1,1.25,2.1,2.4);
Hunt.ZMAX=Float32Array.of(8,13,22);
Hunt.FAUNA=[Int32Array.of(0,4,3,3,1,2,0),Int32Array.of(5,10,6,5,10),Int32Array.of(8,7,7,9,2),Int32Array.of(9,13,8,7,2)];
Hunt.MISS=["Wuff? Der Baum dort hat's auch nicht leicht.","Knapp vorbei ist auch daneben, sagt mein Herrli.","War das ein Warnschuss?","Ich hab weggeschaut. Offiziell.","Der Wind war's. Sicher der Wind.","Ein Loch in der Wiese. Praktisch für mich!","Das Reh lacht. Ich hör das."];
Hunt.ZN=["","Blattschuss","Hauptschuss","Trägerschuss","Weidwund","Laufschuss"];
Hunt.GOOD=["Wuff! Der hat gesessen!","Weltklasse, Herrli!","Waidmannsheil! Krieg ich ein Wurstradl?","Der war gut. Fast so gut wie Leberkäse.","So schießt sonst nur der Ferdl. Früher.","Bravo! Ich hol schon mal den Schnaps."];
Game.BOOKIDS=Int32Array.of(0,13,1,10,2,3,4,5,6,7,8,9,11,12);
Game.TIPS=["Der Wind trägt deine Kugel. Der Pfeil oben zeigt, wohin.","Blattschuss: knapp hinter die Schulter, untere Körperhälfte. Das bringt anderthalbfache Punkte.","Luft anhalten beruhigt das Fadenkreuz. Aber nicht zu lang, sonst zitterst du erst recht.","Kitze, Frischlinge, Luchs und Adler haben immer Schonzeit.","Die Kühe gehören dem Sepp. Der Sepp hat eine Mistgabel.","Jägerlatein: Der Hirsch war SO groß. Nein, größer.","Ein Schalldämpfer verschreckt deutlich weniger Wild.","In jedem Revier verstecken sich Gartenzwerge. Wer die wohl hinstellt?","Bei der freien Pirsch gibt ein Blattschuss zwei Patronen zurück.","Laufendes Wild: Auf 100 Meter gut eine Körperlänge vorhalten.","Manche schwören, sie hätten in der freien Pirsch einen Wolpertinger gesehen. Nüchtern!"];
Game.RP=Int32Array.of(0,900,2400,6000);
Game.SP=Int32Array.of(0,700,2200);
Game.IP=Int32Array.of(800,600,400,700);
Game.SNM=["Dorfglas 8x","Bergblick 13x","Adlerauge 22x"];
Game.INM=["Schalldämpfer","Ballistik-Absehen","Lockruf-Horn","Zielstock"];
Game.RT=["Das Dienstgewehr vom Opa. Schießt gerade, meistens.","Leicht, flott, führig. Ideal für steile Berghänge und kurze Geduld.","Dickes Kaliber für dickes Wild. Auch die Schulter merkt sich jeden Schuss.","Goldgraviert und präzise. Der Oberförster darf ihn nur anschauen."];
Game.ST=["Hat schon der Opa durchgeschaut. Mit beiden Augen.","Man sieht die Gams blinzeln.","Man sieht, was die Gams gefrühstückt hat."];
Game.IT=["Halbiert den Lärm. Das Wild bleibt länger, die Nachbarn auch.","Ein roter Punkt im Glas zeigt, wo die Kugel wirklich hingeht. Berechnet Fall und Wind.","Tröten, und das Wild kommt schauen, wer so falsch spielt.","Das Fadenkreuz schwankt um 40 Prozent weniger. Hilft auch beim Heimgehen."];
Game.BT=["Lange Ohren, schnelle Beine, schlechtes Gedächtnis. Vergisst in drei Sekunden, dass du da bist. Verlass dich nicht darauf.","Zieht sich an wie zum Opernball und schreit wie eine rostige Türe.","Schlauer als die meisten Treiber. Kennt jeden Hendlstall beim Vornamen.","Die Dame des Reviers. Führt oft ein Kitz, also genau hinschauen.","Liebt Rosen, Knospen und Privatgärten. Die Krone schiebt er jedes Jahr neu.","Klettert dort, wo du schon beim Hinschauen Knieweh kriegst. Der Bart kommt auf den Hut.","Steht auf Felsen herum und schaut wichtig. Hörner bis zu einem Meter lang.","Der Chef vom Rudel ist nicht der Hirsch, sondern sie. Er weiß das auch.","König der Wälder. Röhrt im Herbst so laut, dass die Dorfkapelle neidisch ist.","Panzer mit Borsten. Gräbt in einer Nacht mehr um als der Sepp in einer Woche.","Pfeift, frisst, schläft. Sechs Monate Winterschlaf. Sind wir nicht alle ein bisserl Murmeltier?","Hält den ganzen Wald für sein Wohnzimmer. Legt sich in der Balz auch mit Autos an.","Hasenkörper, Geweih, Flügel, schlechte Laune. Gibt es nicht. Eigentlich.","Weiß in Weiß. Nur die schwarzen Ohrspitzen verraten ihn."];
}
