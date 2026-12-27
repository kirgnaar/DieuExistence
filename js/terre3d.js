// Terre en WebGL2 : relief, océans, nuages procéduraux, atmosphère. Textures : exemples de three-globe (images NASA)
window.terre3d=(()=>{const cv=document.createElement('canvas');cv.style.pointerEvents='none';document.body.prepend(cv);
const gl=cv.getContext('webgl2');if(!gl)return()=>false;
const FS=`#version 300 es
precision highp float;uniform vec2 res,c;uniform float R,t,lat,lon;uniform sampler2D col,dat;out vec4 o;
float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5453);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*noise(p);p*=2.1;a*=.5;}return s;}
void main(){vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y),p=(px-c)/R;p.y=-p.y;float r=length(p);vec3 L=normalize(vec3(-.55,.42,.72));
if(r>1.){vec2 k=floor(px/2.);float star=step(.996,h(vec3(k,1.)))*h(vec3(k,2.));
vec3 s=vec3(.02,.03,.09)+vec3(.3,.2,.55)*pow(fbm(vec3(px*.003,1.)),3.)+vec3(star);
float day=clamp(dot(p/r,L.xy)+.6,0.,1.);o=vec4(s+vec3(.25,.55,1.)*exp(-(r-1.)*16.)*day,1.);return;}
float z=sqrt(1.-r*r);vec3 n=vec3(p,z);
float la=asin(clamp(z*sin(lat)+p.y*cos(lat),-1.,1.)),lo=lon+atan(p.x,z*cos(lat)-p.y*sin(lat));
vec2 uv=vec2(fract(lo/6.283185+.5),.5-la/3.141593),e=vec2(1./2048.,1./1024.);
vec3 east=normalize(cross(vec3(0.,cos(lat),sin(lat)),n)),north=cross(n,east),d=texture(dat,uv).rgb;
float water=smoothstep(.3,.7,d.g),hx=texture(dat,uv+vec2(e.x,0)).r-texture(dat,uv-vec2(e.x,0)).r,hy=texture(dat,uv-vec2(0,e.y)).r-texture(dat,uv+vec2(0,e.y)).r;
vec3 nb=normalize(mix(n-4.*(hx*east+hy*north),n,water));
float sun=dot(n,L),dif=max(dot(nb,L),0.);
vec3 g=vec3(cos(la)*cos(lo+t*.004),sin(la),cos(la)*sin(lo+t*.004));
float cl=smoothstep(.52,.8,fbm(g*4.+1.6*fbm(g*7.)));
vec3 k=texture(col,uv).rgb*(.16+1.2*dif);
k+=vec3(1.,.9,.7)*water*pow(max(reflect(-L,n).z,0.),50.)*.5;
k=mix(k,vec3(.12+.95*max(sun,0.)),cl*.7);
k+=vec3(1.,.72,.38)*d.b*(1.-smoothstep(-.1,.25,sun))*(1.-cl)*1.4;
k+=vec3(.3,.6,1.)*pow(1.-z,2.2)*smoothstep(-.3,.6,sun)+vec3(.35,.12,.02)*exp(-sun*sun*50.)*(1.-z);
o=vec4(k/(1.+k*.2)*1.15,1.);}`;
const pr=gl.createProgram();for(const[type,src]of[[gl.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3:-1,gl_VertexID==2?3:-1,0,1);}'],[gl.FRAGMENT_SHADER,FS]]){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(s));return()=>false}gl.attachShader(pr,s)}
gl.linkProgram(pr);gl.useProgram(pr);const U=n=>gl.getUniformLocation(pr,n);let ready=0,q=Math.min(devicePixelRatio||1,1.5),last=0;
['img/terre.jpg','img/relief.jpg'].forEach((url,i)=>{const im=new Image();im.onload=()=>{try{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(!gl.getError())ready++}catch(e){}};im.src=url});
return(view,cx,cy,R,t)=>{if(ready<2)return false;const now=performance.now();if(last&&now-last>55)q=Math.max(.8,q-.02);last=now;
const w=Math.round(innerWidth*q),h=Math.round(innerHeight*q);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
gl.uniform1i(U('col'),0);gl.uniform1i(U('dat'),1);gl.uniform2f(U('res'),w,h);gl.uniform2f(U('c'),cx*q,cy*q);gl.uniform1f(U('R'),R*q);gl.uniform1f(U('t'),t/1000);gl.uniform1f(U('lat'),view.lat*Math.PI/180);gl.uniform1f(U('lon'),view.lon*Math.PI/180);
gl.drawArrays(gl.TRIANGLES,0,3);return true}})();
