(() => {
  'use strict'
  const assetBase=new URL('Parts/',document.currentScript.src).href
  const catalog={"mesh":[{"file":"shell0.js","bytes":312229,"rawSize":874068,"sha256":"ba505ecdde378c0bac1055db4d33fc165d400bb2110007fd43c045e59572a5a9","vertices":31942,"indices":[49218,1992,2520],"maxError":1.5254387883301135e-05,"fit":[[2.19173,2.18108],[2.18409,2.15754],[2.1842,2.12626],[2.18348,2.08737],[2.18407,2.04101],[2.1818,1.98996],[2.1717,1.93178],[2.1538,1.8667],[2.12817,1.79497],[2.09491,1.71684],[2.05414,1.63262],[2.006,1.58754],[1.95068,1.55118],[1.88836,1.50937],[1.81929,1.46232],[1.74372,1.41032],[1.66247,1.35379],[1.57542,1.29346],[1.48278,1.25372],[1.3849,1.2491],[1.28217,1.24755],[1.17501,1.25199],[1.06388,1.2689],[1.01131,1.33034],[0.99666,1.38849],[0.97872,1.44235],[0.95788,1.49139],[0.93673,1.5353],[0.92049,1.57383],[0.92557,1.60681],[0.94466,1.68427],[0.96642,1.76484],[0.98619,1.83913],[1.00286,1.90688],[1.01614,1.96781],[1.10824,2.0217],[1.21786,2.06992],[1.32333,2.11179],[1.42419,2.1461],[1.52004,2.1727],[1.61051,2.19152],[1.69526,2.20247],[1.77435,2.20551],[1.84738,2.20064],[1.91381,2.18787],[1.97339,2.18348],[2.0259,2.1842],[2.07114,2.18409],[2.10896,2.18424]]},{"file":"shell1.js","bytes":415865,"rawSize":1166088,"sha256":"a803ec180bccc64e4134c6e0bb46e2fb8c5b991a82d8bbf0ff4aec258792f76d","vertices":42068,"indices":[54096,10224,13908],"maxError":1.5254387883301135e-05,"fit":[[2.15675,2.14844],[2.13784,2.12576],[2.11125,2.09546],[2.07708,2.05764],[2.04131,2.01249],[2.01348,1.96272],[1.99458,1.90594],[1.97523,1.84234],[1.94879,1.77217],[1.91537,1.71344],[1.87507,1.68274],[1.82805,1.64607],[1.78193,1.60356],[1.72954,1.55544],[1.67096,1.50192],[1.60673,1.44334],[1.53708,1.38015],[1.46195,1.33371],[1.38163,1.31841],[1.29643,1.30192],[1.20668,1.29822],[1.11275,1.3117],[1.01504,1.32805],[0.91403,1.35407],[0.85398,1.41888],[0.80328,1.47935],[0.75091,1.53492],[0.69932,1.5852],[0.66037,1.62995],[0.67229,1.66895],[0.71928,1.70203],[0.77172,1.74268],[0.82358,1.81538],[0.87336,1.8816],[0.95431,1.94111],[1.05408,1.99367],[1.15035,2.04066],[1.24267,2.0814],[1.33066,2.11469],[1.41397,2.14039],[1.49228,2.15842],[1.56528,2.1687],[1.63269,2.1712],[1.69484,2.1659],[1.751,2.15283],[1.80089,2.13203],[1.84743,2.10358],[1.89181,2.06757],[1.9294,2.03191]]},{"file":"shell2.js","bytes":520577,"rawSize":1353924,"sha256":"74792a7dc533605f18c200f862347d91343eaade693831b16957feb942efdc93","vertices":48736,"indices":[86634,2976,2520],"maxError":1.525600470160711e-05,"fit":[[2.72818,2.68161],[2.71262,2.64491],[2.68732,2.59873],[2.65237,2.54323],[2.61157,2.47862],[2.5787,2.40767],[2.55514,2.32821],[2.52684,2.24043],[2.48948,2.14466],[2.44318,2.04126],[2.38812,1.93063],[2.32451,1.81319],[2.25256,1.74347],[2.17255,1.67846],[2.08476,1.60768],[1.98953,1.53152],[1.8872,1.45057],[1.81553,1.36585],[1.76716,1.29536],[1.71251,1.27323],[1.65305,1.26727],[1.59006,1.28623],[1.52155,1.33177],[1.44786,1.41746],[1.36946,1.50006],[1.28705,1.5782],[1.20198,1.65116],[1.11822,1.71849],[1.05503,1.77984],[1.07437,1.88501],[1.15063,1.99838],[1.23577,2.10469],[1.32004,2.20352],[1.40097,2.2945],[1.47758,2.37728],[1.54926,2.45157],[1.61563,2.51877],[1.67651,2.5779],[1.73485,2.62778],[1.78704,2.66825],[1.83287,2.69914],[1.92846,2.72035],[2.02803,2.7318],[2.12036,2.73344],[2.20511,2.72527],[2.28197,2.70732],[2.35066,2.67965],[2.41092,2.64236],[2.46253,2.60116]]},{"file":"shell3.js","bytes":246057,"rawSize":677424,"sha256":"b75f5e873c80c256cf698dcbf6ae351f855b2242a7c12fa3b94a080311162c06","vertices":24510,"indices":[38100,2700,3792],"maxError":1.5251360878893588e-05,"fit":[[1.82827,1.82421],[1.81157,1.80679],[1.78886,1.78358],[1.75985,1.75397],[1.74653,1.71807],[1.74202,1.67602],[1.73145,1.6299],[1.71467,1.57833],[1.69174,1.52112],[1.66273,1.47493],[1.62777,1.45659],[1.58697,1.43307],[1.54048,1.40446],[1.48847,1.37092],[1.43114,1.35772],[1.3687,1.35351],[1.30188,1.34463],[1.23058,1.33133],[1.15492,1.31427],[1.07518,1.3023],[1.01275,1.30117],[0.99266,1.30693],[0.96909,1.32496],[0.94216,1.33988],[0.91207,1.35055],[0.87911,1.35662],[0.84388,1.35795],[0.80871,1.39179],[0.7834,1.42236],[0.79121,1.44791],[0.82208,1.46831],[0.85801,1.49701],[0.89245,1.55638],[0.92433,1.6102],[0.9532,1.65828],[0.97881,1.70218],[1.00102,1.74052],[1.02511,1.77263],[1.10716,1.79839],[1.18532,1.81769],[1.25929,1.83226],[1.32879,1.8403],[1.39397,1.84173],[1.45442,1.83655],[1.50967,1.82478],[1.55952,1.80661],[1.60378,1.78233],[1.64229,1.75179],[1.67492,1.74586]]},{"file":"shell4.js","bytes":453277,"rawSize":1225236,"sha256":"bd3cebca82e1f6ddb96f11cbb0345e14eef366c5b834941bc1ea63afc41f5a34","vertices":44270,"indices":[74886,2700,3792],"maxError":1.5256958989622038e-05,"fit":[[2.16375,2.16485],[2.14308,2.14419],[2.11782,2.11585],[2.08508,2.07992],[2.07807,2.03653],[2.06855,1.98585],[2.05372,1.93024],[2.03153,1.86784],[2.00482,1.79878],[1.97199,1.72331],[1.93209,1.66771],[1.88526,1.63087],[1.83167,1.58827],[1.77153,1.54009],[1.70505,1.48658],[1.63247,1.42806],[1.55407,1.36499],[1.47197,1.29818],[1.38509,1.22966],[1.29333,1.16754],[1.24467,1.15168],[1.20968,1.20335],[1.17312,1.2711],[1.13253,1.33896],[1.103,1.40364],[1.07986,1.46403],[1.05407,1.51957],[1.02814,1.56988],[1.00732,1.61471],[1.0138,1.65385],[1.03841,1.69179],[1.06429,1.7697],[1.08942,1.84133],[1.11117,1.90639],[1.14904,1.96464],[1.18806,2.01736],[1.22336,2.06365],[1.25773,2.10255],[1.33016,2.13391],[1.42003,2.15761],[1.50489,2.17358],[1.58573,2.18174],[1.66186,2.18208],[1.73206,2.17458],[1.79607,2.15928],[1.85364,2.1376],[1.90458,2.11049],[1.94869,2.08076],[1.98581,2.07628]]},{"file":"shell5.js","bytes":293889,"rawSize":911088,"sha256":"961850db940e27b2914ed80a0963bf07ade8252b2f23809c9f337bd901e004cb","vertices":32938,"indices":[43320,9828,7140],"maxError":1.5251360878893588e-05,"fit":[[2.36196,2.35721],[2.34288,2.3334],[2.3159,2.30123],[2.28619,2.26081],[2.28247,2.21228],[2.27056,2.15583],[2.25051,2.09365],[2.22238,2.0243],[2.18627,1.94773],[2.14232,1.86423],[2.09069,1.77411],[2.03156,1.67774],[1.97699,1.57549],[1.91951,1.46781],[1.85516,1.35519],[1.78418,1.23825],[1.70736,1.1178],[1.6246,0.99527],[1.53606,0.87401],[1.4421,0.80118],[1.34308,0.78689],[1.2394,0.83358],[1.13152,0.94686],[1.03115,1.06951],[0.97857,1.19101],[0.92309,1.30945],[0.86563,1.42386],[0.80964,1.53356],[0.76893,1.63801],[0.7814,1.73675],[0.83087,1.82939],[0.88848,1.91554],[0.94532,1.99489],[0.99973,2.06712],[1.06444,2.13198],[1.17462,2.19091],[1.2809,2.24259],[1.38279,2.28623],[1.47986,2.32168],[1.57172,2.34881],[1.65801,2.36751],[1.73841,2.37771],[1.81301,2.37938],[1.8814,2.37251],[1.94306,2.35807],[1.99777,2.33704],[2.05581,2.30804],[2.112,2.28603],[2.16062,2.28031]]},{"file":"shell6.js","bytes":503805,"rawSize":1352412,"sha256":"4e957b086af3931760456a5138f7eeb8f677d0123c0c8e07badd78fa7c735b78","vertices":48880,"indices":[82662,3192,3792],"maxError":1.525553206255248e-05,"fit":[[2.74746,2.71025],[2.73196,2.67564],[2.70707,2.63144],[2.6858,2.5778],[2.6821,2.51492],[2.66882,2.44304],[2.64596,2.36432],[2.6136,2.27755],[2.57186,2.18266],[2.5209,2.08001],[2.4609,1.96998],[2.39207,1.85301],[2.31467,1.72957],[2.22899,1.61423],[2.13533,1.53466],[2.03404,1.45001],[1.93574,1.36091],[1.88506,1.26846],[1.82766,1.17532],[1.76377,1.10672],[1.69365,1.09065],[1.61868,1.14303],[1.54076,1.23147],[1.45764,1.32468],[1.36981,1.41529],[1.27805,1.50179],[1.19541,1.58342],[1.14663,1.67911],[1.10891,1.80497],[1.12053,1.92456],[1.16567,2.03738],[1.22239,2.143],[1.31471,2.241],[1.40504,2.33102],[1.49108,2.41271],[1.5722,2.48758],[1.64834,2.55404],[1.72209,2.61135],[1.78978,2.65931],[1.85113,2.69773],[1.9059,2.72647],[1.96936,2.74543],[2.07496,2.75454],[2.17328,2.75376],[2.26382,2.74457],[2.34627,2.7267],[2.42031,2.69953],[2.48568,2.68576],[2.54213,2.67974]]},{"file":"shell7.js","bytes":342313,"rawSize":965484,"sha256":"63196b45d6c374df94807fe3321ff4eef532e71f5cdc269d117f83a99fe58ff8","vertices":35154,"indices":[43680,2700,3186,11328],"maxError":1.5259254737998162e-05,"fit":[[2.41513,2.41465],[2.39468,2.39124],[2.36919,2.35925],[2.36921,2.31881],[2.36821,2.27005],[2.35975,2.21316],[2.34283,2.15055],[2.31749,2.08034],[2.28384,2.00271],[2.242,1.91796],[2.19212,1.8264],[2.13437,1.72839],[2.06898,1.62433],[1.99618,1.52877],[1.91624,1.47599],[1.82945,1.41823],[1.73665,1.35594],[1.63782,1.28994],[1.53318,1.24502],[1.42314,1.22461],[1.33206,1.21909],[1.2961,1.23661],[1.2556,1.26318],[1.21079,1.33023],[1.16196,1.39412],[1.10956,1.45373],[1.05451,1.50853],[1.00016,1.58164],[0.96036,1.68796],[0.97259,1.78841],[1.02085,1.88256],[1.07648,1.97005],[1.13065,2.05054],[1.18171,2.12371],[1.229,2.1893],[1.27213,2.24853],[1.31086,2.30052],[1.35414,2.34427],[1.46725,2.37962],[1.5752,2.40643],[1.67759,2.42461],[1.77402,2.4341],[1.86455,2.43484],[1.94867,2.42685],[2.02582,2.41089],[2.09572,2.38846],[2.15812,2.36919],[2.21278,2.36916],[2.25951,2.36692]]},{"file":"shell8.js","bytes":226061,"rawSize":460296,"sha256":"f5bd57f574ffafdad512f073cfdf39d22e416d56aa69c0fd29f0c62e847e9b4c","vertices":16415,"indices":[16104,3936,6564,6564],"maxError":1.9529532603312916e-05},{"file":"shell9.js","bytes":301957,"rawSize":797064,"sha256":"a75cd228c4b49e65d34bc89eb3fa0616d7c08301aa3b1cd57b3c85da4d8ab606","vertices":28689,"indices":[22512,4800,13476,13476],"maxError":1.952971890989419e-05},{"file":"shell10.js","bytes":323145,"rawSize":629112,"sha256":"84542d3234d18306e8a70707cfae8699b7f1fa7c027db2f55ab77b1d51dd9a0b","vertices":22136,"indices":[20772,5520,11316,11316],"maxError":1.952033133750808e-05},{"file":"shell11.js","bytes":293149,"rawSize":639408,"sha256":"788d85693a99b6eb00af82bb1dece29574fbfe00103edf5fea71c4dc19153205","vertices":22833,"indices":[14916,4224,13284,13284],"maxError":1.952368489688272e-05},{"file":"shell12.js","bytes":206253,"rawSize":403680,"sha256":"fac11168a8b3f9f713aaad482b08a636c05f0f5af233e748c5dff51171042ba0","vertices":14369,"indices":[13428,4224,5880,5880],"maxError":1.952723180254079e-05}],"materials":{"file":"inlays.js","bytes":1085093,"rawSize":4521984,"sha256":"6c91814562b0b2a3a0569939eb763e9891cda240f112dd6b1fffa572685da60a"},"weapons":[{"capacity":22,"center":0.11,"code":"V7","id":0,"key":"pulseNote","name":"Surge","power":14,"slide":0.069,"span":1.12,"zoom":1.95},{"capacity":6,"center":0.14,"code":"BR-2","id":1,"key":"burstNote","name":"Breaker","power":42,"slide":0.111,"span":1.035,"zoom":1.55},{"capacity":4,"center":0.22,"code":"L9","id":2,"key":"railNote","name":"Lancer","power":96,"slide":0.111,"span":1.31,"zoom":3.1},{"capacity":34,"center":0.111,"code":"K4","id":3,"key":"rookNote","name":"Rook","power":10,"slide":0.041,"span":0.915,"zoom":1.45},{"capacity":27,"center":0.139,"code":"AX6","id":4,"key":"kestrelNote","name":"Kestrel","power":18,"slide":0.058,"span":1.085,"zoom":2.25},{"capacity":7,"center":0.155,"code":"D12","id":5,"key":"drakeNote","name":"Drake","power":52,"slide":0.106,"span":1.21,"zoom":1.32},{"capacity":8,"center":0.253,"code":"MX","id":6,"key":"makoNote","name":"Mako","power":58,"slide":0.085,"span":1.406,"zoom":3.55},{"capacity":48,"center":0.163,"code":"H60","id":7,"key":"atlasNote","name":"Atlas","power":13,"slide":0.071,"span":1.233,"zoom":1.72}],"patrol":[{"health":18,"id":6,"key":"kiteNote","name":"Kite","points":135,"power":7,"repeat":1},{"health":68,"id":7,"key":"bastionNote","name":"Bastion","points":210,"power":17,"repeat":1},{"health":32,"id":8,"key":"weaverNote","name":"Weaver","points":150,"power":8,"repeat":1},{"health":28,"id":9,"key":"stingNote","name":"Sting","points":145,"power":6,"repeat":2},{"health":38,"id":10,"key":"talonNote","name":"Talon","points":165,"power":15,"repeat":1}]}
  const get=id=>document.getElementById(id)
  const stage=get('showroom')
  if(!stage)return
  const canvas=get('model3d'),poster=get('still')
  const status=get('armMessage'),trigger=get('start3d')
  const sources=new Map()
  // The assets are local, versioned JS companions so the same viewer also
  // works from an unpacked file:// kit with no web server or data requests.
  function readAsset(asset){
    if(sources.has(asset.file))return sources.get(asset.file)
    const value=new Promise((resolve,reject)=>{
      const el=document.createElement('script')
      el.rcAsset=async text=>{
        el.rcReceived=true
        try{
          const raw=atob(text)
          const buffer=new Uint8Array(raw.length)
          for(let i=0;i<raw.length;i++)buffer[i]=raw.charCodeAt(i)
          const stream=new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'))
          const bytes=new Uint8Array(await new Response(stream).arrayBuffer())
          if(bytes.length!==asset.rawSize)throw new Error('Part length')
          resolve(bytes)
        }catch(e){reject(e)}
      }
      el.src=assetBase+''+asset.file
      el.onload=()=>{if(!el.rcReceived)reject(new Error('Invalid asset'));el.remove()}
      el.onerror=()=>{el.remove();reject(new Error('Missing asset'))}
      document.head.append(el)
    })
    sources.set(asset.file,value)
    return value
  }

  const vertex=`#version 300 es
  precision highp float;
  layout(location=0) in vec4 packedPosition;
  layout(location=1) in vec4 nr;
  layout(location=2) in vec4 cm;
  layout(location=3) in vec4 detail;
  uniform vec4 framing;
  uniform float lift;
  uniform vec4 movement;
  uniform vec4 rigid;
  uniform int model;
  uniform int part;
  out vec3 world;
  out vec3 local;
  out vec4 normalRough;
  out vec4 baseMetal;
  out vec4 sw;
  flat out int kind;
  mat2 rot(float x){return mat2(cos(x),sin(x),-sin(x),cos(x));}
  vec3 pose(vec3 p){
    p.xz=rot(-movement.x)*p.xz;
    p.yz=rot(movement.y)*p.yz;
    p.xy=rot(movement.z)*p.xy;
    return p;
  }
  void main(){
    vec3 pt=packedPosition.xyz*(model>=8?1.28:1.)/32767.;
    vec3 n=nr.xyz;
    kind=int(packedPosition.w);
    local=pt;
    if(model>=8){
      float side=part==2?1.:-1.;
      float charge=rigid.w,idle=rigid.z;
      if(part==1){
        pt.xy=rot(rigid.y)*pt.xy;
        n.xy=rot(rigid.y)*n.xy;
      }else if(part>=2){
        vec3 hinge=vec3(0.),slide=vec3(0.);
        float ax=0.,ay=0.,az=0.;
        if(model==8){
          hinge=vec3(.368*side,.016,.032);
          ay=side*(.17+idle*.11);az=side*(.23*charge+idle*.108);
        }else if(model==9){
          float open=smoothstep(.08,.35027,charge);
          slide=vec3(.315*side*open,0.,-.056*open);ay=side*.16*open;
        }else if(model==10){
          hinge=vec3(.349*side,0.,.253);
          ax=side*.34*idle;ay=side*(.15+charge*.33);
        }else if(model==11){
          slide=vec3(0.,side*.027*idle,(side*rigid.x>0.)?0.:-.116*charge);
        }else if(model==12){
          hinge=vec3(.447*side,.021,.249);
          ay=-side*charge*.85;az=side*(.068*idle-.18*charge);
        }
        pt-=hinge;
        pt.xy=rot(az)*pt.xy; n.xy=rot(az)*n.xy;
        pt.xz=rot(-ay)*pt.xz; n.xz=rot(-ay)*n.xz;
        pt.yz=rot(ax)*pt.yz; n.yz=rot(ax)*n.yz;
        pt+=hinge+slide;
      }
    }else if(part==1){
      pt.xy=rot(rigid.y)*pt.xy;
      n.xy=rot(rigid.y)*n.xy;
      pt.z+=rigid.x;
    }
    if(part==3&&model==7)pt.xy+=vec2(.025,.018)*rigid.w;
    if(part==2&&model==1){
      vec2 axis=vec2(-.195,-.126);
      pt.yz=rot(rigid.z)*(pt.yz-axis)+axis;
      n.yz=rot(rigid.z)*n.yz;
    }
    pt.z+=framing.w;
    world=pose(pt)+vec3(movement.w,lift,0.);
    normalRough=vec4(normalize(pose(n)),nr.w);
    sw=detail/vec4(8192.,8192.,model>=8?2048.:16384.,32767.);
    baseMetal=cm;
    float depth=framing.z-world.z;
    gl_Position=vec4(world.xy*framing.xy,1.004*depth-.10,depth);
  }`
  const fragment=`#version 300 es
  precision highp float;
  precision highp int;
  in vec3 world;
  in vec3 local;
  in vec4 normalRough;
  in vec4 baseMetal;
  in vec4 sw;
  flat in int kind;
  uniform vec4 framing;
  uniform sampler2D enamel;
  uniform sampler2D grooves;
  uniform sampler2D alloy;
  uniform sampler2D hull;
  uniform sampler2D letters;
  uniform int variant;
  uniform float t;
  uniform float energy;
  uniform int room;
  out vec4 lightOut;
  float saturate(float v){return clamp(v,0.,1.);}
  vec3 saturate(vec3 v){return clamp(v,0.,1.);}
  vec3 film(vec3 c){
    c=max(c,vec3(0.));
    return pow(saturate((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14)),vec3(.45455));
  }
  vec3 brdf(vec3 n,vec3 v,vec3 l,vec3 a,float rough,float m){
    vec3 h=normalize(v+l);
    float nl=saturate(dot(n,l)),nv=max(dot(n,v),.001),nh=saturate(dot(n,h)),vh=saturate(dot(v,h));
    vec3 F=mix(mix(vec3(.045),a,m),vec3(1.),pow(1.-vh,5.));
    float q=max(.027,rough*rough);
    float f=(nh*q)*(nh*q)+(1.-nh*nh);
    float D=q*q/(3.141593*f*f);
    float k=(rough+1.)*(rough+1.)*.125;
    float visibility=.25/((nl*(1.-k)+k)*(nv*(1.-k)+k));
    return nl*(a*(1.-m)*(1.-F)/3.141593+min(vec3(3.),F*D*visibility));
  }
  void main(){
    vec3 toEye=normalize(vec3(0.,0.,framing.z)-world);
    vec3 N=normalize(normalRough.xyz);
    if(dot(N,toEye)<0.)N=-N;
    vec2 uv=sw.xy;
    float emissive=sw.z,A=sw.w;
    vec4 grain=texture(alloy,uv);
    vec3 base=baseMetal.rgb;
    float metal=baseMetal.a,rough=normalRough.w,noise=grain.b-.5,wear=grain.a;
    vec2 fine=grain.rg-.5;
    vec3 ax=cross(dFdy(world),N),ay=cross(N,dFdx(world));
    vec2 dx=dFdx(uv),dy=dFdy(uv);
    vec3 T=ax*dx.x+ay*dy.x,B=ax*dx.y+ay*dy.y;
        if(kind==13) {
        // Continuous longitudinal grain on the stock and short fore-end.
        // Sample object space so the figure joins over every bevel.
        vec3 pos=local;
        vec2 grainUV=vec2(pos.z*.85,pos.y*3.8+pos.x*.83);
        vec2 knots=texture(grooves,grainUV+vec2(.39,.74)).ga-.5;
        float fibers=grainUV.y*49.+1.66*sin(8.*grainUV.x+2.3*knots.x)+3.*knots.y;
        float band=1.-smoothstep(.7,3.2,fwidth(fibers));
        float growth=sin(fibers)+.34*sin(3.25*fibers+1.7*knots.x);
        base*=mix(vec3(.61,.42,.29),vec3(1.36,1.23,1.13),
                  saturate(.59+.32*growth*band+.33*knots.x+.36*noise));
        fine.y+=.073*growth*band;
        rough+=.052*growth*band;
        wear*=.10;
    }
    if(kind==14) {
        // Molded composite. Restrict specular pitting to close views.
        vec4 pits=texture(alloy,uv*2.13);
        fine+=.67*(pits.rg-.5);
        base*=.97+.22*(pits.b-.5);
        rough+=.08*(pits.a-.25);
        wear*=.29;
    }
    if(kind==15) {
        vec2 polishUV=vec2(local.z*.49,(local.x+local.y)*5.8);
        vec4 polish=texture(alloy,polishUV);
        fine.y+=.34*(polish.g-.5);
        rough+=.14*(polish.b-.5);
        base*=.92+.14*polish.b;
        wear*=.25;
    }
    if(kind==10) {
        bool on=1.>=emissive;
        base=on ? (1.<.18 ? vec3(1,.17,.035):base) : vec3(.015,.025,.04);
        emissive=on ? 1.4:0.;
        A=max(.69,A);
        rough=on ? .22:.46;
    }
    if(kind>=16 && kind<=23) {
        // Fleet surfaces share the baked contact occlusion, but have distinct
        // microstructure. Suppress subpixel grooves during distant combat.
        float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
        float close=1.-smoothstep(.022,.084,footprint);
        float face=saturate(dot(N,toEye));
        float edge=1.-face;
        vec4 coating=texture(grooves,uv*.29);
        vec4 detail=texture(alloy,uv*vec2(.44,2.1));
        float scatter=coating.r-.47;
        A=max(A,.33);
        if(kind==16) {
            vec4 panel=texture(hull,uv*.265+vec2(.317,.087));
            float relief=clamp((panel.b-.55)*2.2,-.84,.349);
            base*=1.+relief;
            fine+=(panel.rg-.5)*2.18;
            A*=clamp(1.+relief*.51,.63,1.045);
            // Salt-faded lacquer, intact clear coat and bright exposed edges.
            float mask=smoothstep(.61,.82,grain.a+.18*scatter+.27*edge);
            float salt=saturate(mask*.83+wear*.21+panel.a*.92);
            base=mix(base*(.91+.16*coating.r),vec3(.68,.74,.80),salt);
            metal=mix(metal,.88,salt);
            rough+=scatter*.088-salt*.14;
            fine*=.82;noise*=.79;wear*=.29;
        } else if(kind==17) {
            // Two biased directions alternate in the dark structural weave.
            vec2 strip=vec2(uv.x+uv.y,uv.x-uv.y)*64.;
            float weave=sin(strip.x)*sin(strip.y);
            base*=.98+close*.16*weave;
            fine+=vec2(weave,-weave)*.085*close;
            rough+=.057*close*weave;
            wear*=.31;
        } else if(kind==18) {
            // Directional milling and a fine line of warmth on turned parts.
            base*=.92+.14*detail.b;
            fine=vec2(fine.x*.26,(detail.g-.5)*.48);
            rough+=(detail.b-.5)*.21;
            metal=min(.96,metal+.04);
            wear*=.52;
        } else if(kind==19 || kind==23) {
            noise=0.;fine=vec2(0.);wear=0.;A=1.;emissive=0.;
        } else if(kind==20) {
            rough=.18;wear=0.;fine*=.2;A=.96;
            emissive*=.87+energy*.86;
        } else if(kind==21) {
            vec2 slot=uv*12.;
            slot.x+=.5*mod(abs(floor(slot.y)),2.);
            vec2 cell=abs(fract(slot)-.5);
            float cut=max(cell.x,.866*cell.y+.5*cell.x);
            float ledge=smoothstep(.285,.384,cut)*close;
            base*=.59+1.58*ledge;
            metal+=.19*ledge;wear*=.23;
        } else {
            float diagonal=uv.x+uv.y*.73;
            float stripe=smoothstep(.36,.43,fract(diagonal*4.26));
            base=mix(vec3(.047,.059,.082),base,mix(.61,stripe,close));
        }
    }
    if(kind==1){
        float k=texture(grooves,uv*.87).r;
        base*=.68+k;
        rough+=.15-k*.21;
        fine+=(vec2(sin(uv.x*174.93),sin(uv.y*136.66)))*(.24-k*.18);
    }
    if(kind==2) {
        float freq=fract((uv.x+uv.y*.65)*10.);
        base=mix(vec3(.055,.07,.072),base,smoothstep(.46,.52,freq));
    }
    if(kind==7) {
        float alpha=texture(letters,uv).r;
        if(alpha<.37) discard;
        base=uv.y<.188 ? vec3(.015,.070,.091) : vec3(.96,.97,.92);
        fine=vec2(0.);wear=0.;
    }
    if(variant>0 && (kind==0 || kind==2 || kind==6)) {
        vec3 lp=local;
        vec2 st=vec2(-lp.z+lp.x*.31,lp.y+lp.x*.37)*2.83;
        vec4 motif=texture(enamel,st);
        float l=max(base.r,max(base.g,base.b));
        float chroma=l-min(base.r,min(base.g,base.b));
        bool trim=(base.r>base.b*1.23 && chroma>.22) || (base.b>base.r*1.62 && chroma>.19 && l<.68);
        // The wide yellow receiver on the twin-barrel model is a main panel.
        bool twinPanel=base.r>.97 && base.g>.61 && base.g<.68 && base.b<.12;
        if(twinPanel && lp.z>-.25 && lp.z<.2 && abs(lp.y)<.084)trim=false;
        bool clearCoat=metal<.89 && (l>.36 || chroma>.18);
        vec3 midnight=vec3(.043,.078,.138), champagne=vec3(.97,.667,.267);
        vec3 glow=vec3(.25,.66,1.);
        vec3 pigment=base,accent=midnight;
        float relief=0.,emit=0.;
        float crystal=motif.a;
        float pulseTime=t*1.;
        if(variant==1) {
            pigment=mix(vec3(.31,.57,.79),vec3(.94,.987,1.),crystal);
            pigment=mix(pigment,vec3(.72,.97,1.),motif.r*.88);
            accent=vec3(.045,.28,.52);
            relief=motif.r;emit=.076*relief;
        }else if(variant==2) {
            glow=vec3(1,.25,.045);
            float ember=motif.r*(.73+.27*sin(lp.z*12.+pulseTime*1.7));
            pigment=mix(vec3(.085,.057,.065)+crystal*.124,glow,smoothstep(.13,.69,ember));
            accent=vec3(.84,.166,.039);
            relief=motif.r;emit=1.2*ember;
        }else if(variant==3) {
            glow=vec3(.09,1.,.68);
            float tide=saturate(lp.y*3.2+.56+.18*sin(lp.z*20.));
            pigment=mix(vec3(.01,.16,.27),vec3(.035,.79,.64),tide);
            pigment=mix(pigment,vec3(.37,1.,.85),motif.g*.59);
            accent=champagne;
            relief=motif.g;emit=.055*motif.g;
        }else if(variant==4) {
            glow=vec3(1.,.61,.15);
            vec3 ink=mix(vec3(.055,.039,.087),vec3(.25,.054,.083),crystal);
            pigment=mix(ink,champagne,smoothstep(.08,.68,motif.r));
            accent=champagne;
            relief=motif.r;emit=.45*relief;
        }else if(variant==5) {
            glow=vec3(.9,.23,1.);
            float a=lp.z*10.+lp.y*12.+pulseTime*.92+dot(N,toEye)*1.76+motif.a*.43;
            vec3 iridescence=.5+.5*cos(a+vec3(.23,2.33,4.52));
            pigment=vec3(.065,.077,.22)+iridescence*vec3(.72,.68,.71);
            pigment=mix(pigment,vec3(.78,1.,1.),motif.b*.89);
            accent=vec3(.04,.074,.145);
            relief=motif.b;emit=motif.b*.65+.083;
        }else if(variant==8) {
            // Compass. Cast brass wind roses and moving contour lines in a
            // bottle-green enamel barrel. The islands follow the model space.
            glow=vec3(1.,.71,.192);
            vec2 wind=fract(st*vec2(1.31,1.68)+vec2(.32,.53))-.5;
            float dist=length(wind);
            float compass=atan(wind.y,wind.x+.00001);
            vec2 rays=abs(wind);
            float arrow=1.-smoothstep(.020,.043,min(rays.x,rays.y)+max(rays.x,rays.y)*.115);
            float rose=arrow*(1.-smoothstep(.22,.29,dist));
            rose=max(rose,(1.-smoothstep(.003,.014,abs(dist-.289)))*(.68+.32*cos(compass*24.)));
            float sector=st.y*19.-st.x*6.25+cos(st.x*8.+st.y*3.)*2.9+motif.a*1.12;
            float contour=1.-smoothstep(.013,.108,abs(sin(sector)));
            float depth=.5+.5*cos(sector*.37+lp.z*.6);
            vec3 sea=mix(vec3(.021,.098,.134),vec3(.012,.455,.419),depth);
            vec3 alloy=mix(vec3(.84,.348,.034),vec3(1.,.86,.45),.52+.48*cos(compass*8.));
            pigment=mix(sea,alloy,saturate(rose+contour*.65));
            accent=mix(vec3(.92,.512,.046),champagne,crystal);
            relief=max(rose,contour*.7);
            emit=rose*.17+contour*(.046+.036*cos(st.x*4.+pulseTime*1.21));
        }else if(variant==9) {
            // Porcelain lamellae and a travelling pulse in the captured nerve.
            // The animation clock is zero when reduced motion is on.
            glow=vec3(1.,.092,.372);
            vec2 q=st*vec2(2.42,3.46);
            float os=q.x+.091*sin(q.y*4.5+q.x*1.4);
            float rib=os*9.+2.5*sin(q.y*4.2+os*2.8)+motif.a*.74;
            float r=sin(rib);
            float line=abs(r+.12);
            float veins=1.-smoothstep(.018,.16+min(.42,fwidth(rib)*.18),line);
            float pulse=pow(.5+.5*cos(2.8*os+q.y*3.3-pulseTime*2.18),3.);
            float shell=smoothstep(.32,.61,r-motif.a*.43);
            vec3 dark=mix(vec3(.092,.026,.142),vec3(.52,.031,.184),motif.a);
            vec3 bone=mix(vec3(.72,.396,.34),vec3(.989,.865,.73),.5+.5*r);
            pigment=mix(mix(dark,bone,shell),glow,veins);
            accent=mix(vec3(.76,.285,.17),vec3(.99,.865,.591),motif.b);
            relief=shell*.58+veins*.38;
            emit=veins*(.73+1.38*pulse);
        }else if(variant==7) {
            glow=vec3(.019,1.,.94);
            vec2 scale=st*vec2(1.6,2.65);
            float z=scale.x*3.7+.81*cos(scale.y*3.+st.x*2.22);
            float wave=cos(z+9.*scale.y+.3*sin(st.x*17.1));
            float ripple=pow(saturate(.5+.5*wave),6.3);
            float wake=.31+.69*saturate(sin(z*.81-pulseTime*2.+scale.y*.67));
            vec3 ocean=mix(vec3(.015,.046,.152),vec3(.024,.47,.62),motif.a);
            pigment=mix(ocean,glow,ripple*(.59+.27*wake));
            pigment+=motif.b*.125;
            accent=vec3(.92,.40,.063);
            relief=ripple;emit=ripple*wake*.75;
        }else {
            glow=vec3(.11,.46,1.);
            float porcelain=smoothstep(.24,.69,motif.g);
            pigment=mix(vec3(.995,.968,.844),vec3(.038,.181,.492),porcelain);
            accent=vec3(.035,.127,.366);
            if(lp.y>.067 && lp.z<0.)accent=champagne;
            relief=motif.g;
        }
        if(emissive>0. || kind==6) {
            base=glow;
        }else if(clearCoat) {
            base=trim ? accent:pigment;
            metal=trim ? .75:(variant==6 ? .13:variant==1 ? .36:.62);
            rough=trim ? .245:(variant==2 ? .49:variant==6 ? .186:.295);
            if(!trim) {
                rough=max(.12,rough-.115*relief);
                emissive=emit;
                if(variant==4 || variant==8)metal=mix(.47,.94,relief);
            }
            wear*=variant==2 ? .85:.32;
        }
    }
    if(kind==7 && uv.y<.188 && (variant==2 || variant==4 || variant==5 || variant==7 || variant==8 || variant==9)) {
        base=variant==4 ? vec3(1.,.79,.39):vec3(.94,.98,1.);
        emissive=.24;
    }
    base=mix(base,vec3(.66,.70,.72),wear*.51);
    rough=clamp(rough+noise*.27-wear*.115,.105,.94);
    base=saturate(base*(1.+noise*.155));

    vec3 albedo=pow(base,vec3(2.2));
    float inv=inversesqrt(max(1e-17,max(dot(T,T),dot(B,B))));
    N=normalize(N-(T*fine.x+B*fine.y)*inv*(kind==1?.84:.41));
    vec3 R=reflect(-toEye,N);
    float facing=saturate(dot(N,toEye));
    vec3 key=normalize(vec3(.55,1.,.48)),fill=normalize(vec3(-.93,.26,.76)),rim=normalize(vec3(.14,.46,-1.));
    // The three controls are synthetic light samples with the native rig's
    // key direction, reflected bands and colour response. No camera API.
    vec3 keyColor=vec3(3.4,3.14,2.6),fillColor=vec3(1.21,1.96,2.31),edgeColor=vec3(2.1,2.22,2.24);
    vec3 hue=room==1?vec3(1.33,.91,.66):vec3(.73,.93,1.28);
    float level=room==1?.49:.083;
    float gleam=room==1?.79:.14;
    float dim=smoothstep(.10,.78,level);
    if(room!=0){
      vec2 xy=room==1?vec2(-.75,.28):vec2(.84,.12);
      float horizon=xy.x*1.26+.32*(1.-gleam);
      key=normalize(vec3(horizon,.85+xy.y*.56,.49));
      fill=normalize(vec3(-horizon*.83-.24,.18,.91));
      rim=normalize(vec3(xy.x*.68,.41+xy.y*.52,-1.));
      keyColor=hue*(2.04+dim*.94+gleam*1.42);
      fillColor=mix(vec3(1.35,1.76,2.01),hue*1.60,.61);
      edgeColor=mix(vec3(1.13,1.94,2.17),hue*2.44,.52);
    }
    vec3 direct=brdf(N,toEye,key,albedo,rough,metal)*keyColor;
    direct+=brdf(N,toEye,fill,albedo,rough,metal)*fillColor;
    direct+=brdf(N,toEye,rim,albedo,rough,metal)*edgeColor;
    float fresnel=pow(1.-facing,4.)*(1.-rough*.57);
    vec3 env=mix(vec3(.024,.057,.11),vec3(.46,.64,.72),smoothstep(-.02,.84,R.y));
    env+=vec3(.29,.37,.42)*exp(-abs(R.y+.27)*mix(21.,6.,rough));
    env+=vec3(.34,.62,.74)*exp(-abs(R.x-.51)*mix(34.,6.,rough));
    env+=vec3(.69,.5,.33)*pow(saturate(dot(R,key)),mix(68.,7.,rough));
    vec3 ambient=mix(vec3(.083,.083,.092),vec3(.46,.64,.72),N.y*.47+.53);
    if(room!=0){
      ambient=mix(vec3(.084,.089,.105),vec3(.56,.62,.68),N.y*.47+.53)*hue*(.84+dim*.31);
      float sheen=pow(saturate(dot(R,key)),mix(57.,6.,rough));
      float kicker=pow(saturate(dot(R,rim)),mix(29.,4.,rough));
      float edge=exp(-abs(R.y-.09)*mix(31.,8.,rough));
      env=mix(vec3(.032,.043,.061),hue*(.21+.18*dim),smoothstep(-.20,.83,R.y));
      env+=edge*vec3(.034,.055,.070)+kicker*edgeColor*.19;
      env+=hue*sheen*(.47+1.37*gleam)*(1.-rough*.46);
    }
    vec3 reflected=env*(mix(vec3(.055),albedo,metal)+fresnel*.70)*(1.11-rough*.64);
    vec3 color=(direct+albedo*ambient*(1.-metal*.68)+reflected)*A*A;
    color+=fresnel*vec3(.026,.053,.071);
    if(kind==3){
      color=env*.125+mix(vec3(.003,.016,.042),vec3(.09,.034,.14),saturate(R.y*.58+.44))+vec3(.027,.096,.14)*fresnel;
      color+=pow(saturate(1.-abs(R.y+.22)),16.)*vec3(.01,.076,.061);
    }
        if(kind>=16 && kind<=23) {
        // Rectangular highlights reflect from the actual mesh normals. The
        // spectral edge keeps a fold readable even on dark carbon parts.
        float panel=smoothstep(.91,.989,dot(R,normalize(vec3(-.36,.75,.59))));
        float ribbon=exp(-abs(R.y-.28)*mix(49.,9.,rough))*saturate(.57-R.x);
        vec3 reflection=vec3(.73,.88,1.)*(.48*panel+.34*ribbon);
        color+=reflection*(.11+metal*.32+fresnel*.92)*A;
        color+=vec3(.065,.145,.194)*fresnel*(.48+metal);
        if(kind==19) {
            color=env*.16+vec3(.003,.018,.036)+reflection+vec3(.034,.141,.21)*fresnel;
        }
        if(kind==23) {
            // Convex glass over a mechanical pupil. The sensor constricts as
            // the attack charges. The specular glint follows the viewer.
            vec2 q=uv*2.-1.;
            float d=length(q);
            float theta=atan(q.y,q.x+1e-5);
            float focus=.36-.16*energy;
            int optics=int(sw.z+.5);
            float shape=d;
            if(optics==11 || optics==15 || optics==18 || optics==26 || optics==29) {
                shape=length(q*vec2(1.89,.75))+.052*cos(d*17.);
            }else if(optics==12 || optics==13 || optics==17 || optics==21 || optics==24) {
                shape=max(abs(q.y)+abs(q.x)*.38,abs(q.x)*.72);
            }else if(optics>=14) {
                float fold=float(3+(optics%5));
                shape=d+.11*sin(theta*fold+energy*2.6)*smoothstep(.021,.183,d);
            }else if(optics==1 || optics==7) {
                shape=max(abs(q.x)*.62,abs(q.y)*1.75+abs(q.x)*.24);
            }else if(optics==2 || optics==6 || optics==10) {
                shape=max(abs(q.y)*.57+.43*abs(q.x),abs(q.x)*1.69+.19*abs(q.y));
            }else if(optics==4) {
                shape=max(abs(q.y),.866*abs(q.x)+abs(q.y)*.5)*.81;
            }else if(optics==8) {
                shape=d+.073*cos(theta*3.)*smoothstep(.01,.26,d);
            }else if(optics==9) {
                shape=length(abs(q)-vec2(.23,0)) * 1.58;
            }
            float aperture=1.-smoothstep(focus-.036,focus+.018,shape);
            float corona=exp(-abs(shape-focus)*21.);
            float ring=exp(-abs(d-.85)*39.);
            float marks=.5+.5*cos(theta*22.+d*2.2);
            vec3 hue=pow(saturate(base),vec3(1.52));
            vec3 iris=hue*((.26+.26*marks)*(.97-d)+corona*1.41+ring*.59);
            iris+=hue*(1.21+energy*1.73)*aperture;
            iris+=(1.-smoothstep(.0,.162,shape))*vec3(1.6,1.15,.78);
            float glint=pow(saturate(dot(R,normalize(vec3(-.46,.53,.69)))),64.);
            color=iris+reflection*.85+env*.092+vec3(1.5,1.76,2.25)*glint+fresnel*.37;
        }
    }

    if(emissive>0.)color+=albedo*emissive*(.91+.08*sin(4.8*t+uv.y*2.)+energy);
    color+=vec3(.36,.033,.002)*energy*(.17+fresnel);
    lightOut=vec4(film(color*1.23),1.);
  }`
  function renderer(gl){
    function compile(type,source){
      const obj=gl.createShader(type)
      gl.shaderSource(obj,source)
      gl.compileShader(obj)
      if(!gl.getShaderParameter(obj,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(obj))
      return obj
    }
    const pipe=gl.createProgram()
    for(const sh of [compile(gl.VERTEX_SHADER,vertex),compile(gl.FRAGMENT_SHADER,fragment)]){
      gl.attachShader(pipe,sh);gl.deleteShader(sh)
    }
    gl.linkProgram(pipe)
    if(!gl.getProgramParameter(pipe,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pipe))
    gl.useProgram(pipe)
    const U=Object.fromEntries(['framing','lift','movement','rigid','variant','model','part','t','energy','room'].map(k=>[k,gl.getUniformLocation(pipe,k)]))
    gl.enable(gl.DEPTH_TEST)
    gl.clearColor(0,0,0,0)
    const assemblies=new Map()
    let loaded=false
    async function load(g){
      const rec=catalog.mesh[g]
      const [masks,dat]=await Promise.all([readAsset(catalog.materials),readAsset(rec)])
      if(gl.isContextLost())throw new Error('No context')
      if(!loaded){
        let start=0
        const sets=[['enamel',512,512,4],['alloy',256,256,4],['grooves',256,256,1],['letters',1024,2048,1],['hull',512,512,4]]
        for(const [unit,[name,w,h,n]] of sets.entries()){
          gl.activeTexture(gl.TEXTURE0+unit)
          const target=gl.TEXTURE_2D
          gl.bindTexture(target,gl.createTexture())
          const end=start+w*h*n
          gl.texImage2D(target,0,n===1?gl.R8:gl.RGBA8,w,h,0,n===1?gl.RED:gl.RGBA,gl.UNSIGNED_BYTE,masks.subarray(start,end))
          gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
          gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
          if(name==='letters'){
            gl.texParameteri(target,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
            gl.texParameteri(target,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
          }
          gl.generateMipmap(target)
          gl.uniform1i(gl.getUniformLocation(pipe,name),unit)
          start=end
        }
        if(start!==masks.length)throw new Error('Inlay channels')
        loaded=true
      }
      if(assemblies.has(g))return
      const n=rec.vertices
      const packed=new Uint8Array(24*n)
      for(let v=0;v<n;v++)for(let axis=0;axis<24;axis++)packed[v*24+axis]=dat[axis*n+v]
      if(24*n+rec.indices.reduce((s,i)=>s+2*i,0)!==dat.length)throw new Error('Assembly')
      const vao=gl.createVertexArray()
      gl.bindVertexArray(vao)
      gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
      gl.bufferData(gl.ARRAY_BUFFER,packed,gl.STATIC_DRAW)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,dat.subarray(n*24),gl.STATIC_DRAW)
      const lanes=[[gl.SHORT,false,0],[gl.BYTE,true,8],[gl.UNSIGNED_BYTE,true,12],[gl.SHORT,false,16]]
      lanes.forEach(([format,unit,offset],i)=>{
        gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,format,unit,24,offset)
      })
      if(gl.getError()!==gl.NO_ERROR)throw new Error('GPU upload')
      assemblies.set(g,vao)
    }
    function draw(g,skin,yaw,tilt,zoom,t,age){
      const aspect=canvas.width/canvas.height
      gl.viewport(0,0,canvas.width,canvas.height)
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
      gl.bindVertexArray(assemblies.get(g))
      const y=1/Math.tan(.285),x=y/aspect
      const foe=g>=8,pattern=catalog.weapons[g]
      let distance=foe?Math.max(3.3,x*1.53,y*1.37):Math.max(1.12,pattern.span*x/(2*.825),pattern.span*y*.37)
      let lift=g===1?.052:.015
      if(!foe){
        // Preserve a full silhouette at 1x. Only tilting changes these
        // limits, keeping the lens steady during horizontal rotation.
        const fit=catalog.mesh[g].fit
        const pos=(tilt+1.44)/2.88*(fit.length-1)
        const i=Math.min(fit.length-2,Math.floor(pos)),f=pos-i
        const [top,bottom]=fit[i].map((v,j)=>v*(1-f)+fit[i+1][j]*f)
        distance=Math.max(distance,.5*(top+bottom))
        lift=Math.min((distance-top)*.9/y,Math.max((bottom-distance)*.9/y,lift))
      }
      gl.uniform1f(U.lift,lift)
      gl.uniform1i(U.room,light)
      gl.uniform1i(U.variant,foe?0:skin)
      gl.uniform1i(U.model,g)
      gl.uniform1f(U.t,t)
      gl.uniform4f(U.framing,x*zoom,y*zoom,distance,foe?0:pattern.center)
      if(foe){
        const u=Math.min(1,age/1.7),s=Math.sin(Math.PI*u),warm=s*s
        const rotor=[3.26,.87,-2.22,3.1,-4.24][g-8]*u*1.7
        gl.uniform4f(U.movement,yaw,tilt,-.043*Math.sin(2*Math.PI*u),0)
        const cycle=g===11?Math.sin(2*Math.PI*u)**2:warm
        const idle=Math.sin(u*1.7*(2.6+((g-2)%3)*.81))
        gl.uniform4f(U.rigid,u<.5?-1:1,rotor,idle,cycle)
        gl.uniform1f(U.energy,g===11?.67*Math.sin(2*Math.PI*u)**2:.36*warm)
      }else{
        const recoil=Math.exp(-age*14),charge=Math.exp(-age*7.4)
        let travel=pattern.slide*Math.exp(-age*(g>=3?18:7.4))
        if(g===1)travel=age>=1/3.1?0:.111*Math.sin(age*3.1*Math.PI)
        if(g===5)travel=age>=.43?0:.098*Math.sin(age/.43*Math.PI)**2
        gl.uniform4f(U.movement,yaw,tilt,-.052-recoil*.068,recoil*.032)
        gl.uniform4f(U.rigid,travel,g===2?.55*charge:0,charge*.6,charge)
        gl.uniform1f(U.energy,charge*.6)
      }
      let start=0
      catalog.mesh[g].indices.forEach((n,i)=>{
        gl.uniform1i(U.part,i)
        gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_SHORT,start)
        start+=2*n
      })
    }
    return {load,draw}
  }
  const sets=[...stage.querySelectorAll('[data-gun],[data-foe]')]
  let lastGun=0,lastFoe=8
  const finishes=[...stage.querySelectorAll('[data-skin]')]
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  const control=get('inspectControls')
  let light=0,audio=null
  let g=0,skin=0,yaw=1.99,tilt=.19,zoom=1,drag=null,shot=-5000,applied=-1,token=0,mode='poster',scene=null,id=0
  function fit(){
    const side=canvas.getBoundingClientRect()
    if(!side.width||!side.height)return
    const scale=Math.min(Math.max(1.5,devicePixelRatio||1),2048/side.width,1250/side.height,2.6)
    const w=Math.max(1,Math.floor(side.width*scale)),h=Math.max(1,Math.floor(side.height*scale))
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  }
  function frame(ms){
    id=0
    if(document.hidden||mode!=='3d'||applied!==g||!scene)return
    const age=reduce.matches?3:Math.max(0,(ms-shot)/1000)
    scene.draw(g,skin,yaw,tilt,zoom,2.3+Math.min(age,.8),age)
    if(age<(g>=8?1.7:.8))paint()
  }
  function paint(){if(!id&&mode==='3d')id=requestAnimationFrame(frame)}
  function view(next){
    mode=next
    const live=mode==='3d'
    canvas.hidden=!live
    poster.hidden=live
    trigger.hidden=live||mode==='missing'
    trigger.disabled=mode==='loading'
    trigger.textContent=mode==='loading'?trigger.dataset.wait:trigger.dataset.play
    control.hidden=!live
    get('environmentBar').hidden=!live
    stage.dataset.state=mode
    status.textContent=live?status.dataset.live:mode==='missing'?status.dataset.photo:status.dataset.note
    if(live){fit();paint()}
  }
  async function start(){
    const request=++token
    const key=g
    view('loading')
    try{
      if(typeof window.DecompressionStream!=='function')throw new Error('Gzip')
      if(!scene){
        const ctx=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:true})
        if(!ctx)throw new Error('WebGL 2')
        scene=renderer(ctx)
      }
      await scene.load(key)
      if(key!==g||request!==token)return
      applied=key
      view('3d')
    }catch(error){
      if(request!==token)return
      console.info('Rift Coast · offline stills',String(error))
      view('missing')
    }
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();token++;scene=null;drag=null;view('missing')})
  canvas.addEventListener('webglcontextrestored',()=>view('poster'))
  trigger.addEventListener('click',start)
  get('stillMode').onclick=()=>{++token;view('poster')}
  function update(){
    const f=finishes.find(x=>Number(x.dataset.skin)===skin)
    const selection=sets[g],foe=g>=8
    get('chooseGuns').setAttribute('aria-pressed',String(!foe))
    get('chooseFoes').setAttribute('aria-pressed',String(foe))
    get('gunRack').hidden=foe
    get('enemyRack').hidden=!foe
    for(const el of stage.querySelectorAll('.skinName,.enamels,#earn,#soundLabel'))el.hidden=foe
    for(const id of ['tag-mag','tag-optic']){
      const item=get(id)
      item.textContent=foe?item.dataset.drone:item.dataset.weapon
    }
    const action=get('dryRun')
    action.textContent=foe?action.dataset.foeAction:action.dataset.weapon
    for(const item of sets)item.setAttribute('aria-pressed',String(item===selection))
    for(const item of finishes)item.setAttribute('aria-pressed',String(item===f))
    get('lookTitle').textContent=f.title
    get('earn').textContent=f.dataset.goal
    get('partName').textContent=selection.textContent
    get('partNote').textContent=selection.dataset.note
    get('unlockNote').hidden=foe
    get('unlockNote').textContent=selection.dataset.unlock||''
    for(const field of ['mag','power','optic'])get('spec-'+field).textContent=selection.dataset[field]
    const stillIndex=foe?0:skin
    poster.src=assetBase+'look-'+g+'-'+stillIndex+'.jpg'
    poster.alt=selection.textContent+(foe?'':' · '+f.title)
    canvas.setAttribute('aria-label',poster.alt)
    get('coatIndex').textContent=String(finishes.indexOf(f)+1).padStart(2,'0')+' / '+finishes.length
    paint()
  }
  function center(){
    yaw=g>=8?-.28:1.99;tilt=g>=8?.085:.19;zoom=1;shot=-5000
    get('dolly').value='100'
    paint()
  }
  get('chooseGuns').onclick=()=>sets[lastGun].click()
  get('chooseFoes').onclick=()=>sets[lastFoe].click()
  sets.forEach((button,i)=>button.onclick=()=>{
    if(i===g)return
    audio?.pause()
    g=i
    if(g>=8)lastFoe=g
    else lastGun=g
    center()
    update()
    if(mode==='3d'||mode==='loading')start()
  })
  finishes.forEach(button=>button.onclick=()=>{
    skin=Number(button.dataset.skin)
    update()
  })
  function move(dx,dy){
    yaw=(yaw+dx)%(Math.PI*2)
    tilt=Math.max(-1.44,Math.min(1.44,tilt+dy))
    paint()
  }
  function scale(next){
    zoom=Math.max(.8,Math.min(next,2.2))
    get('dolly').value=String(Math.round(zoom*100))
    paint()
  }
  get('rotateLeft').onclick=()=>move(-.42,0)
  get('rotateRight').onclick=()=>move(.42,0)
  get('resetModel').onclick=center
  get('dolly').oninput=e=>scale(Number(e.target.value)/100)
  get('lightScene').onchange=e=>{
    light=Number(e.target.value)
    stage.dataset.light=String(light)
    paint()
  }
  get('soundSwitch').onchange=e=>{
    if(!e.target.checked)audio?.pause()
  }
  get('dryRun').onclick=()=>{
    if(g<8&&get('soundSwitch').checked){
      audio?.pause()
      audio=new Audio(assetBase+'blast'+g+'.wav')
      audio.volume=.53
      const current=audio
      audio.play().catch(()=>{if(audio===current)get('soundSwitch').checked=false})
    }
    shot=performance.now()
    paint()
    status.textContent=g>=8?status.dataset.attack:status.dataset.action
    clearTimeout(get('dryRun').returnTimer)
    get('dryRun').returnTimer=setTimeout(()=>{if(mode==='3d')status.textContent=status.dataset.live},1200)
  }
  canvas.addEventListener('pointerdown',e=>{
    if(drag||!e.isPrimary||e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    drag={x:e.clientX,y:e.clientY,id:e.pointerId}
  })
  canvas.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return
    const speed=4.5/Math.max(canvas.clientWidth,270)
    move((e.clientX-drag.x)*speed,(e.clientY-drag.y)*speed)
    drag.x=e.clientX;drag.y=e.clientY
  })
  for(const name of ['pointercancel','lostpointercapture','pointerup'])canvas.addEventListener(name,e=>{
    if(drag?.id===e.pointerId)drag=null
  })
  canvas.onkeydown=e=>{
    switch(e.key){
      case 'ArrowLeft':move(-.18,0);break
      case 'ArrowRight':move(.18,0);break
      case 'ArrowUp':move(0,-.14);break
      case 'ArrowDown':move(0,.14);break
      case '=':case '+':scale(zoom+.12);break
      case '-':scale(zoom-.12);break
      case 'Home':center();break
      default:return
    }
    e.preventDefault()
  }
  new ResizeObserver(()=>{if(mode==='3d'){fit();paint()}}).observe(get('turntable'))
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)audio?.pause()
    else paint()
  })
  update()
  view('poster')
})()
