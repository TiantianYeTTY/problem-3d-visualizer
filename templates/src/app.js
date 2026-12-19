/* ================================================================
   地板转角切割拼接 · 3D可视化讲解 — app
   单位：cm。x 向东，y 向上，z 向南（观察者一侧）。
   左下：90°转角场景（场景1）；右下：60°转角场景（场景2/小华方案）。
   a＝45cm（乙板宽），2a＝90cm（甲板宽）。
================================================================ */
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const A=45, A2=90, SQ3=Math.sqrt(3);
const UQ=[0.5,SQ3/2], NQ=[SQ3/2,-0.5];          // 60°墙OQ方向 / 指向房间的法向
const add=(p,v,s)=>[p[0]+v[0]*s,p[1]+v[1]*s];   // 平面点+方向*系数

/* ---- 场景常量 ---- */
const O1=[-780,-80], M1=[-330,-80], N1=[-780,380];
const O2=[180,-40],  P2=[620,-40],  Q2=add(O2,UQ,440);
const B2 =[O2[0]+103.92,O2[1]+A2];              // 甲乙远端长边交点 (283.92,50)
const C2 =[O2[0],O2[1]+A2];                     // O向甲远端边垂足 (180,50)
const D2s=add(O2,UQ,5*SQ3*A/3);                 // B向OQ垂足 (244.95,72.5)
const E2 =[O2[0]+2*SQ3*A/3,O2[1]+A2];           // BC∩OD＝甲板角点 (231.96,50)
const DH =add(O2,UQ,2*SQ3*A);                   // 小华标记点H (257.94,95)
const KPt=add(O2,UQ,SQ3*A/3);                   // (192.99,-17.5)
const TPt=[E2[0],O2[1]];                        // T＝C位置 (231.96,-40)
const JIA1=[[-780,-80],[-735,10],[-400,10],[-400,-80]];           // 甲1切割后
const JIA1D=[[-780,-80],[-780,10],[-735,10]];                     // 甲1切废料
const YI1 =[[-780,-80],[-735,10],[-735,220],[-780,220]];          // 乙1切割后(转角位,与毛板同长300)
const YI1D=[[-780,-80],[-735,-80],[-735,10]];                     // 乙1切废料
const JIA2=[[E2[0],O2[1]],[E2[0],O2[1]+A2],[612,O2[1]+A2],[612,O2[1]]];   // 甲2毛板(推到转角)
const YI2P=[B2,add(B2,UQ,300),add(add(B2,UQ,300),NQ,-A),add(B2,NQ,-A)];   // 乙2毛板条带(推至B顶住甲板,长300)
const JIAF=[[180,-40],[B2[0],B2[1]],[560,O2[1]+A2],[560,O2[1]]];          // 甲成品(沿OB切)
const ETH2=[[257.94,50],[557.94,50],[557.94,95],[257.94,95]];            // 乙#2(贴DE向西推至H落OQ,长300)
const ETH3=[add(TPt,UQ,300),add(KPt,UQ,300),KPt,TPt];                     // 乙#3矩形 T-K-R-S(绕向与其他乙板一致)
const TKH =[TPt,KPt,DH];                                                  // 切废料三角
const YIF =[[180,-40],[B2[0],B2[1]],add(B2,UQ,170),add(O2,UQ,300)];       // 乙成品(300长板翻面铺入,墙边300/内边170)

/* ---------------- 12步讲解 ---------------- */
const STEPS=[
 {t:'① 认识两块地板：宽度比 2∶1', mode:'intro',
  cam:{t:[-150,0,310],p:[-150,540,850]}, m3:['gIntro'], labs:['gIntro'], s2:[],
  x:'铺地板遇到<b>转角</b>时，两块板要在角上"斜着相遇"，所以先切割、再拼接。题目给了两种板：<b>甲板宽 2a＝90cm</b>（宽板）、<b>乙板宽 a＝45cm</b>（窄板），宽度比 <b>2∶1</b>。记住这个"2倍关系"，它是后面一切计算的源头。图中把两块板平放在地上比一比：甲板的宽度正好是乙板的 2 倍。'},
 {t:'② 场景1(90°)：推板定线，接触端点＝A′', mode:'s1',
  cam:{t:[-590,0,110],p:[-190,600,780]}, m3:['gS1'], labs:['gS1'], s2:['push'],
  anim:{dur:3200,phases:[
    {m:'jia1raw',axis:[1,0,0],d0:320,d1:0,t0:0,t1:0.42},
    {m:'yi1raw',axis:[0,0,1],d0:330,d1:0,t0:0.40,t1:1}]},
  x:'<b>工人怎么定切割线？（场景1，转角90°）</b>第一步：把甲板贴着墙 OM 推到转角，顶住两面墙。第二步：乙板长边贴着墙 ON，从远处往里推，直到<b>顶住甲板</b>为止。看动画：乙板一停，两块板的接触面是一条<b>线段</b>（红色）。这条线段靠墙的一端在 ON 上，另一端不在墙上——把它标记为 <b>A′</b>。转角 O′ 与 A′ 的连线 O′A′，就是甲板的切割线。'},
 {t:'③ 场景1：甲上乙下叠放，锯穿O′A′，tan∠A′ON′＝1/2', mode:'s1cut',
  cam:{t:[-590,0,110],p:[-190,600,780]}, m3:['gS1','gS1cutP'], labs:['gS1','gS1cut'], s2:['cut'],
  anim:{dur:5600,phases:[
    {m:'jia1raw',axis:[0,1,0],d0:0,d1:24,t0:0,t1:0.12},
    {m:'yi1raw',axis:[0,0,-1],d0:0,d1:90,t0:0.13,t1:0.26},
    {m:'jia1dis',v0:[0,0,0],v1:[0,12,0],t0:0.63,t1:0.72},
    {m:'jia1dis',v0:[0,12,0],v1:[165,-24,130],t0:0.73,t1:0.92},
    {m:'yi1dis',v0:[0,0,0],v1:[0,12,0],t0:0.63,t1:0.72},
    {m:'yi1dis',v0:[0,12,0],v1:[310,0,130],t0:0.73,t1:0.92},
    {m:'jia1cut',axis:[0,1,0],d0:24,d1:0,t0:0.75,t1:0.95}],
   saw:{name:'saw1',kerf:'kerf1',a:[-780,-80],b:[-735,10],len:100.6,t0:0.3,t1:0.6,swap:0.62,ky:16.1,kh:4.34,
        hideAtStart:['jia1cut','jia1dis','yi1cut','yi1dis'],
        hideAtSwap:['jia1raw','yi1raw'],showAtSwap:['jia1cut','jia1dis','yi1cut','yi1dis']}},
  x:'两块板都要沿 <b>O′A′</b> 锯开，可它们在转角处本来要<b>重叠</b>——同一平面上摆不下，怎么切？看工人的办法：<b>把甲板架到乙板上方</b>（抬起一层），乙板推到转角位置，两板在转角处上下对齐；<b>锯子沿 O′A′ 一刀锯穿两层</b>（红色锯缝贯穿上下两块板）。锯完把上下两块废料取下、<b>摆在旁边</b>（一凸一凹，正好互补成那个重叠方块），<b>甲板落回平面</b>——两块板的切缝一凹一凸、正好互补，拼起来严丝合缝。第(1)问：从 A′ 向墙边 ON 作垂线，垂足 D′，A′D′＝a＝45、O′D′＝2a＝90，<b>tan∠A′ON′＝A′D′/O′D′＝45/90＝1/2</b>。（解答中"延长GA交ON于D"就是这条垂线。）'},
 {t:'④ 场景2(60°)：两板远端长边交于B，切割线OB', mode:'s2L',
  cam:{t:[375,0,145],p:[680,540,720]}, m3:['gS2','gS2cut'], labs:['gS2L'], s2:['layout'],
  x:'转角变成 <b>60°</b>（∠POQ＝60°）。让甲板贴 OP、乙板贴 OQ 各自铺进角里：甲板是宽 2a 的条带，乙板是宽 a 的条带，两条带在角附近<b>重叠</b>。看两块板的"远端长边"（不贴墙的那条长边）——它们相交于点 <b>B</b>。转角 O 与 B 的连线 <b>OB 就是切割线</b>：沿 OB 把重叠区一分为二，靠 OP 的一半归甲板、靠 OQ 的一半归乙板，两板沿 OB 拼合，不多不少铺满转角（正是图1-3的样子）。'},
 {t:'⑤ 场景2：接触退化成"一个点"B', mode:'s2P',
  cam:{t:[315,0,95],p:[715,560,735]}, m3:['gS2','gS2rawJia','gS2rawYi'], labs:['gS2P'], s2:['push'],
  anim:{dur:3200,phases:[
    {m:'jia2raw',axis:[1,0,0],d0:320,d1:0,t0:0,t1:0.42},
    {m:'yi2raw',axis:[0.5,0,SQ3/2],d0:290,d1:0,t0:0.40,t1:1}]},
  x:'为什么 60° 时不能照搬场景1的办法？看动画：甲板贴 OP 推到头，只有<b>一个角点 D</b> 顶到墙 OQ 上；乙板贴 OQ 推进来，只有<b>一个角点 B</b> 顶到甲板的远端长边上——接触面从"一条线段"缩成<b>一个点</b>！点留不到板上，切割线画不出来。这正是第(3)问小华方案要解决的困难。（此时 O、B 两点都在眼前：连线 OB 就是理想的切割线。）'},
 {t:'⑥ 第(2)问·构造：OC⊥BG、BD⊥OQ，交出E', mode:'s2C',
  cam:{t:[295,0,93],p:[485,470,365]}, m3:['gS2','gS2rawJia','gS2rawYi'], labs:['gS2C'], s2:['cons'],
  x:'第(2)问的辅助线（对照解答图）：过 O 向甲板的远端长边 BG 所在直线作垂线，垂足 <b>C</b>，则 OC＝2a＝90（O 在 OP 上，BG 与 OP 的距离正是甲板宽 2a）；过 B 向 OQ 作垂线，垂足 <b>D</b>，则 BD＝a＝45（B 在乙板远端长边上，到 OQ 的距离是乙板宽 a）。两条辅助线区域的连线 BC（在甲板远端边上）与射线 OD 交于 <b>E</b>。因为 ∠POQ＝60°、OC⊥OP，所以 <b>∠COE＝30°</b>；对顶角 ∠CEO＝∠BED＝60°，于是 <b>∠EBD＝30°</b>——出现两个"30°锐角的直角三角形"！'},
 {t:'⑦ 第(2)问·求解：OD＝5√3a/3，tan∠BOQ＝√3/5', mode:'s2S',
  cam:{t:[295,0,93],p:[480,400,360]}, m3:['gS2','gS2rawJia','gS2rawYi'], labs:['gS2C','gS2S'], s2:['solve'],
  x:'在 Rt△OCE（∠C＝90°，∠COE＝30°）中：CE＝OC·tan30°＝2√3a/3，OE＝OC/cos30°＝<b>4√3a/3</b>；在 Rt△BDE（∠D＝90°，∠EBD＝30°）中：DE＝BD·tan30°＝<b>√3a/3</b>。E 在 O 与 D 之间，所以 <b>OD＝OE＋DE＝5√3a/3≈130cm</b>。切割线 OB 与 OQ 的夹角∠BOQ 的正切：<b>tan∠BOQ＝BD/OD＝45/129.9＝3/(5√3)＝√3/5≈0.346</b>。这就是第(2)问的答案——只用了"30°直角三角形中邻边是对边的√3倍"和一次勾股（或三角函数）。'},
 {t:'⑧ 小华方案·第1步：甲板推至D落在OQ', mode:'h1',
  cam:{t:[300,0,60],p:[700,640,635]}, m3:['gS2','gS2rawJia'], labs:['gH1'], s2:['h1'],
  anim:{dur:2400,phases:[{m:'jia2raw',axis:[1,0,0],d0:320,d1:0,t0:0,t1:0.55}]},
  x:'<b>小华的三步推板法（不用任何测量工具）· 第1步</b>：把甲板长边 CF 紧贴墙边 OP 推进转角，直到短边 CD 的顶点 <b>D 落在 OQ 上</b>为止。这一步"量"出了 OQ 上的第一段距离：在 Rt△OCD 中，CD＝2a＝90 是 60°角的对边，<b>OD＝CD/sin60°＝2a÷(√3/2)＝4√3a/3≈104cm</b>。注意：甲板此刻只是"量具"，最后要拿走。'},
 {t:'⑨ 小华方案·第2步：乙板贴DE推至H落在OQ', mode:'h2',
  cam:{t:[310,0,105],p:[555,640,465]}, m3:['gS2','gS2rawJia','gEth2'], labs:['gH2'], s2:['h2'],
  anim:{dur:2600,phases:[{m:'eth2',axis:[1,0,0],d0:270,d1:0,t0:0,t1:0.6}]},
  x:'<b>第2步</b>：拿乙板，长边 GJ 紧贴第1步固定好的甲板远端长边 <b>DE</b>（与 OP 平行、距 OP 为 2a），往转角方向推，直到短边 GH 的顶点 <b>H 落在 OQ 上</b>为止，<b>标记 H</b>。这一步又"量"出一段：在 Rt△DHG 中 ∠GDH＝60°、GH＝a，所以 <b>DH＝a/sin60°＝2√3a/3≈52cm</b>。两段接起来：<b>OH＝OD＋DH＝4√3a/3＋2√3a/3＝6√3a/3＝2√3a≈156cm</b>——H 点的位置就这样被两块板"推"出来了。'},
 {t:'⑩ 小华方案·第3步：新乙板贴OQ推至T落在OP，锯沿TH切开', mode:'h3',
  cam:{t:[300,0,110],p:[830,470,140]}, m3:['gS2','gEth3raw','gEth3cut'], labs:['gH3'], s2:['h3'],
  anim:{dur:5800,phases:[
    {m:'eth3',axis:[0.5,0,SQ3/2],d0:290,d1:0,t0:0,t1:0.3},
    {m:'tkh',v0:[0,0,0],v1:[0,16,0],t0:0.74,t1:0.84},
    {m:'tkh',v0:[0,16,0],v1:[240,0,65],t0:0.85,t1:1}],
   saw:{name:'saw2',kerf:'kerf2',a:[231.96,-40],b:[257.94,95],len:137.5,t0:0.36,t1:0.68,swap:0.72,
        hideAtStart:['eth3cut','tkh'],
        hideAtSwap:['eth3','kerf2'],showAtSwap:['eth3cut','tkh']}},
  x:'<b>第3步</b>：把前两步的板<b>全部取走</b>（看，甲板和乙板消失了），重新拿一块乙板，长边 KR 紧贴墙边 OQ 推进转角，直到短边 TK 的顶点 <b>T 落在 OP 上</b>为止。这一步"量"出 OQ 上靠近 O 的一小段：Rt△OTK 中 <b>OK＝a/tan60°＝√3a/3≈26cm</b>。现在，把 T 与<b>之前标记的 H</b> 连起来——<b>TH 就是新乙板上的切割线</b>（虚线）。看锯子沿 TH 锯一刀（红色锯缝变长），锯完把靠角的小三角 △TKH 取下、<b>摆在旁边</b>（第11步再把它放回原位验证角度），切割边就做好了。<b>锯好的乙板翻个面沿墙铺进转角</b>，切割边 TH 正好落在 OB 上。'},
 {t:'⑪ 验证：tan∠THK＝√3/5＝tan∠BOQ ✓', mode:'h4',
  cam:{t:[330,0,130],p:[740,430,300]}, m3:['gS2','gEth3cut'], labs:['gH3','gH4'], s2:['verify'],
  x:'<b>第(3)问的验证</b>：把刚锯下的小三角 △TKH <b>放回原位</b>，量一量两条直角边（∠HKR＝90°，因为 TK 是乙板短边、垂直于贴墙长边 KR）：HK＝OH−OK＝2√3a−√3a/3＝<b>5√3a/3≈130cm</b>，TK＝a＝45。于是 <b>tan∠THK＝TK/HK＝45/129.9＝√3/5</b>。而第(2)问算得 <b>tan∠BOQ＝√3/5</b>——两个锐角正切相等，锐角本身相等，所以小华方案画出的切割线 TH 与场景2要求的切割线方向完全一致（TH∥OB），乙板翻面后沿墙铺入转角，切割边与甲板的切边严丝合缝。<b>方案成立，符合场景2要求 ✓</b>'},
 {t:'⑫ 拼接完成：两板沿OB无缝铺满转角', mode:'join',
  cam:{t:[385,0,155],p:[665,720,675]}, m3:['gS2','gS2cut'], labs:['gJN'], s2:['join'],
  anim:{dur:3200,phases:[
    {m:'jiaF',axis:[1,0,0],d0:300,d1:0,t0:0,t1:0.45},
    {m:'yiF',axis:[0.5,0,SQ3/2],d0:300,d1:0,t0:0.40,t1:1}]},
  x:'最后看成品：小华方案切好的乙板<b>翻面沿墙铺入</b>，切割边 TH 正好落在 OB 上；甲板同样沿 OP 铺好。两块板都以 <b>OB 为切割边</b>拼在一起——重叠区被 OB 精确分成两半，靠 OP 的归甲、靠 OQ 的归乙，<b>没有缝隙、没有重叠</b>。整道题的骨架就三句话：<b>推板定接触 → 接触点/线连到转角得切割线 → 解直角三角形算正切</b>。场景1得到 1/2，场景2得到 √3/5，小华方案用三步推板把 √3/5 的角度"物理地"复制到了新乙板上。'}
];

/* ---------------- 固定视角（与原题图一致：近俯视；同场景内视角完全固定） ---------------- */
const FIXCAM={intro:[-130,0,315],s1:[-575,0,143],s2:[378,0,146]};
const FIXOFF=[0,680,260];                     /* 正南上方俯视，CSS镜像后=北朝上、东在左，与原题图一致 */
const sceneKey=i=>i===0?'intro':(i<=2?'s1':'s2');
STEPS.forEach((st,i)=>{
  const t=FIXCAM[sceneKey(i)];
  st.cam={t:[...t],p:[t[0]+FIXOFF[0],t[1]+FIXOFF[1],t[2]+FIXOFF[2]]};
  if(st.m3.includes('gS2')&&!st.labs.includes('gS2'))st.labs.unshift('gS2');  // 场景组注入 labs，供边栏数据按场景显隐
});

/* ---------------- 3D 标注数据 ---------------- */
const REFY=12;                                   // 尺寸线高度
const PTC={key:0xff3d00, aux:0x1565c0, wall:0x6b4f2a};
const BALL_Y=12.6, LET_Y=26;   /* 板面厚7.6：板上的点球心12.6、字母26 */
const PTS=[
 {n:'甲板',p:[-150,285],g:['gIntro'],c:'key',noball:1,w:[0,0]},
 {n:'乙板',p:[-150,367],g:['gIntro'],c:'key',noball:1,w:[0,0]},
 {n:'O′',p:[-780,-80],g:['gS1'],c:'key',w:[1,2]},
 {n:'M′',p:[-330,-80],g:['gS1'],c:'key',w:[1,2]},
 {n:'N′',p:[-780,380],g:['gS1'],c:'key',w:[1,2]},
 {n:'A′',p:[-735,10],g:['gS1'],c:'key',by:1,w:[1,2]},
 {n:'D′',p:[-780,10],g:['gS1cut'],c:'aux',w:[2,2]},
 {n:'O',p:[180,-40],g:['gS2L','gS2P','gS2C','gH1','gH3','gJN'],c:'key',w:[3,11]},
 {n:'P',p:[620,-40],g:['gS2L'],c:'key',w:[3,11]},
 {n:'Q',p:[400,341],g:['gS2L'],c:'key',w:[3,11]},
 {n:'B',p:[283.92,50],g:['gS2L','gS2P','gS2C','gJN'],c:'key',by:1,w:[3,11]},
 {n:'C',p:[180,50],g:['gS2C'],c:'aux',by:1,w:[5,6]},
 {n:'D',p:[244.95,72.5],g:['gS2C'],c:'aux',by:1,w:[5,6]},
 {n:'E',p:[231.96,50],g:['gS2C'],c:'aux',by:1,w:[5,6]},
 {n:'C',p:[231.96,-40],g:['gH1'],c:'aux',w:[7,8]},
 {n:'D',p:[231.96,50],g:['gH1'],c:'key',by:1,w:[7,8]},
 {n:'E',p:[612,50],g:['gH1'],c:'aux',by:1,w:[7,8]},
 {n:'F',p:[612,-40],g:['gH1'],c:'aux',by:1,w:[7,8]},
 {n:'G',p:[257.94,50],g:['gH2'],c:'aux',by:1,w:[8,8]},
 {n:'H',p:[257.94,95],g:['gH2','gH3'],c:'key',by:1,w:[8,10]},
 {n:'J',p:[517.94,50],g:['gH2'],c:'aux',by:1,w:[8,8]},
 {n:'I',p:[517.94,95],g:['gH2'],c:'aux',by:1,w:[8,8]},
 {n:'T',p:[231.96,-40],g:['gH3'],c:'key',by:1,w:[9,10]},
 {n:'K',p:[192.99,-17.5],g:['gH3','gH4'],c:'key',by:1,w:[9,10]}
];
const DIMS=[
 {n:'甲宽2a＝90',sid:'dim-jw',sg:['gIntro'],a:[-320,REFY,240],b:[-320,REFY,330],off:[-40,70,0],g:['gIntro']},
 {n:'乙宽a＝45',sid:'dim-yw',sg:['gIntro'],a:[-320,REFY,345],b:[-320,REFY,390],off:[-40,18,0],g:['gIntro']},
 {n:'A′D′＝a＝45',sid:'dim-ad',sg:['gS1cut'],a:[-780,REFY,10],b:[-735,REFY,10],off:[36,6,100],g:['gS1']},
 {n:'O′D′＝2a＝90',sid:'dim-od1',sg:['gS1cut'],a:[-780,REFY,-80],b:[-780,REFY,10],off:[-64,74,-36],g:['gS1']},
 {n:'OC＝2a＝90',sid:'dim-oc',sg:['gS2C','gS2S'],a:[180,REFY,-40],b:[180,REFY,50],off:[-40,26,0],g:['gS2']},
 {n:'BD＝a＝45',sid:'dim-bd',sg:['gS2C','gS2S'],a:[283.92,REFY,50],b:[244.95,REFY,72.5],off:[40,22,20],g:['gS2']},
 {n:'DE＝√3a/3≈26',sid:'dim-de',sg:['gS2S'],a:[231.96,REFY,50],b:[244.95,REFY,72.5],off:[-44,26,26],g:['gS2']},
 {n:'OE＝4√3a/3≈104',sid:'dim-oe',sg:['gS2S'],a:[180,REFY,-40],b:[231.96,REFY,50],off:[56,18,44],g:['gS2']},
 {n:'OD＝5√3a/3≈130',sid:'dim-od2',sg:['gS2S'],a:[180,REFY,-40],b:[244.95,REFY,72.5],off:[80,46,62],g:['gS2']},
 {n:'OD＝4√3a/3≈104',sid:'dim-od3',sg:['gH1'],a:[180,REFY,-40],b:[231.96,REFY,50],off:[56,20,30],g:['gS2']},
 {n:'DH＝2√3a/3≈52',sid:'dim-dh',sg:['gH2'],a:[231.96,REFY,50],b:[257.94,REFY,95],off:[64,18,16],g:['gS2']},
 {n:'OH＝2√3a≈156',sid:'dim-oh',sg:['gH2'],a:[180,REFY,-40],b:[257.94,REFY,95],off:[-30,64,-20],g:['gS2']},
 {n:'TK＝a＝45',sid:'dim-tk',sg:['gH4'],a:[231.96,REFY,-40],b:[192.99,REFY,-17.5],off:[30,20,-36],g:['gS2']},
 {n:'HK＝5√3a/3≈130',sid:'dim-hk',sg:['gH4'],a:[192.99,REFY,-17.5],b:[257.94,REFY,95],off:[-70,38,10],g:['gS2']}
];
const POLYS=[
 {n:'contact1',pts:[[-780,9,10],[-735,9,10]],g:['gS1'],col:0xc62828},
 {n:'cut1',pts:[[-780,9,-80],[-735,9,10]],g:['gS1','gS1cut'],col:0x8e44ad},
 {n:'obLine',pts:[[180,9,-40],[283.92,9,50]],g:['gS2L','gS2P','gJN'],col:0x8e44ad},
 {n:'jiaFar',pts:[[100,9,50],[380,9,50]],g:['gS2L','gS2P'],col:0x8a97a3},
 {n:'yiFar',pts:[[243.92,9,-19.3],[323.92,9,119.3]],g:['gS2L','gS2P'],col:0x8a97a3},
 {n:'ocLine',pts:[[180,9,-40],[180,9,50]],g:['gS2C'],col:0x1565c0},
 {n:'bcLine',pts:[[180,9,50],[283.92,9,50]],g:['gS2C'],col:0x1565c0},
 {n:'bdLine',pts:[[283.92,9,50],[244.95,9,72.5]],g:['gS2C'],col:0x1565c0},
 {n:'odRay',pts:[[180,9,-36.4],[244.95,9,76.1]],g:['gS2C'],col:0x00838f},
 {n:'thLine',pts:[[231.96,9,-40],[257.94,9,95]],g:['gH3'],col:0x8e44ad},
 {n:'jointOB',pts:[[180,9,-40],[283.92,9,50]],g:['gJN'],col:0xc62828}
];
const NOTES=[
 {n:'nIntro',sid:'note-intro',sg:['gIntro'],p:[-150,20,200],t:'甲板宽 2a＝90cm，乙板宽 a＝45cm，宽度比 2∶1',g:['gIntro'],cls:'note info'},
 {n:'nA',p:[-450,32,240],t:'接触面＝线段 → 端点 A′ → 切割线 O′A′',g:['gS1'],cls:'note info'},
 {n:'nTan1',sid:'note-tan1',sg:['gS1cut'],p:[-540,44,-10],t:'tan∠A′ON′＝A′D′/O′D′＝45/90＝1/2',g:['gS1'],cls:'note good'},
 {n:'nB',p:[390,24,190],t:'B＝甲、乙两板远端长边的交点，切割线 OB 过转角 O',g:['gS2L'],cls:'note info'},
 {n:'nPt',p:[400,24,150],t:'60°角处接触缩成一个点 B——板上看不到线，这正是小华方案要解决的困难',g:['gS2P'],cls:'note bad'},
 {n:'nTan2',sid:'note-tan2',sg:['gS2S'],p:[352,24,40],t:'tan∠BOQ＝BD/OD＝45/129.9＝√3/5≈0.346',g:['gS2'],cls:'note good'},
 {n:'nOD',sid:'note-od',sg:['gH1'],p:[330,22,150],t:'OD＝CD/sin60°＝4√3a/3≈104cm',g:['gS2'],cls:'note info'},
 {n:'nOH',sid:'note-oh',sg:['gH2'],p:[380,24,170],t:'OH＝OD＋DH＝104＋52＝2√3a≈156cm，标记H',g:['gS2'],cls:'note info'},
 {n:'nTH',p:[150,24,150],t:'连线 TH ＝ 新乙板的切割线',g:['gH3'],cls:'note info'},
 {n:'nVer',sid:'note-ver',sg:['gH4'],p:[200,26,340],t:'tan∠THK＝TK/HK＝45/129.9＝√3/5＝tan∠BOQ ✓ 方案成立',g:['gS2'],cls:'note good'},
 {n:'nJoin',p:[420,24,80],t:'两板沿 OB 拼接：无缝、无重叠铺满 60° 转角',g:['gJN'],cls:'note good'}
];

/* ================================================================
   3D 引擎
================================================================ */
let renderer,scene,camera,stageOK=false;
const M={}, LABS=[], LINEOBJS=[];
const SIDCHK=new Set();                 // 边栏勾选的数据项（默认空=全部隐藏）
let cur=0, labelsOn=true, ANIM=null, VIEWSCENE='s2';
const easeIO=t=>t<0.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const _v=new THREE.Vector3();

function slabGeo(pts,y0,y1){
  const n=pts.length,v=[]; const push=(...a)=>a.forEach(p=>v.push(p[0],p[1],p[2]));
  const B=i=>[pts[i][0],y0,pts[i][1]], T=i=>[pts[i][0],y1,pts[i][1]];
  for(let i=1;i<n-1;i++) push(B(0),B(i+1),B(i));            // 底面
  for(let i=1;i<n-1;i++) push(T(0),T(i),T(i+1));            // 顶面
  for(let i=0;i<n;i++){const j=(i+1)%n;
    push(B(i),B(j),T(j)); push(B(i),T(j),T(i));}            // 侧面
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
  g.computeVertexNormals(); return g;
}
function lam(c,o){return new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));}
function edgesOf(geo,color,opacity){
  return new THREE.LineSegments(new THREE.EdgesGeometry(geo,8),
    new THREE.LineBasicMaterial({color:color,transparent:opacity<1,opacity:opacity}));
}
function mkSlab(name,pts,y0,y1,col,edgeCol,groups,opac){
  const g=slabGeo(pts,y0,y1);
  const mat=lam(col,opac<1?{transparent:true,opacity:opac,depthWrite:false}:{});
  const m=new THREE.Mesh(g,mat);
  if(opac<1)m.renderOrder=3;
  m.castShadow=true;m.receiveShadow=true; scene.add(m);
  const e=edgesOf(g,edgeCol,opac<1?0.55:1); scene.add(e);
  M[name]=m; M[name+'Edge']=e;
  m.userData.g=groups; e.userData.g=groups;
  m.userData.home=m.position.clone(); e.userData.home=e.position.clone();
  e.userData.opBase=opac<1?0.55:1;
  if(opac<1){m.userData.fade=1;e.userData.fade=1;m.userData.opBase=opac;}
  return m;
}
/* 手锯示意：竖直锯片+锯齿条+木柄，沿切割线推进 */
function mkSaw(name,bladeLen,groups,bladeH){
  bladeH=bladeH||32;
  const g=new THREE.Group();
  const blade=new THREE.Mesh(new THREE.BoxGeometry(bladeLen,bladeH,3.5),lam(0x37474f));
  blade.position.y=bladeH/2+0.5; g.add(blade);
  const teeth=new THREE.Mesh(new THREE.BoxGeometry(bladeLen,4.5,4.5),lam(0xd84315));
  teeth.position.y=3; g.add(teeth);
  const handle=new THREE.Mesh(new THREE.BoxGeometry(32,12,5),lam(0xf9a825));
  handle.position.set(-bladeLen/2-14,bladeH-5,0); g.add(handle);
  g.scale.setScalar(1.6);                        // 整体放大，更醒目
  g.visible=false; scene.add(g);
  M[name]=g; g.userData.g=groups; g.userData.home=new THREE.Vector3();
}
/* 锯缝：随锯子推进而变长的深色切口 */
function mkKerf(name,groups){
  const m=new THREE.Mesh(new THREE.BoxGeometry(1,7.6,2.4),lam(0xb71c1c));
  m.visible=false; m.scale.x=0.01; scene.add(m);
  M[name]=m; m.userData.g=groups; m.userData.home=new THREE.Vector3();
}
function mkWall(name,p1,p2,groups){
  const dx=p2[0]-p1[0],dz=p2[1]-p1[1],len=Math.hypot(dx,dz);
  const ang=Math.atan2(-dz,dx);                     // 绕y旋转角：+x→(cosθ,-sinθ)
  const cx=(p1[0]+p2[0])/2, cz=(p1[1]+p2[1])/2;
  const m=new THREE.Mesh(new THREE.BoxGeometry(len,24,9),lam(0x92989d));
  m.position.set(cx,12.6,cz); m.rotation.y=ang;
  m.castShadow=true;m.receiveShadow=true; scene.add(m);
  const e=edgesOf(m.geometry,0x8fa0ae,1); e.position.copy(m.position); e.rotation.y=ang; scene.add(e);
  M[name]=m; M[name+'Edge']=e;
  m.userData.g=groups; e.userData.g=groups;
  m.userData.home=m.position.clone(); e.userData.home=e.position.clone();
}
function addLbl(txt,pos,cls,groups,color,ballR,by){
  const el=document.createElement('div');
  el.className='lbl '+cls; el.textContent=txt;
  $('#labelLayer').appendChild(el);
  let dot=null;
  if(color){dot=new THREE.Mesh(new THREE.SphereGeometry(5,12,12),lam(color));
    dot.position.set(pos[0],(by?BALL_Y:5),pos[1]); scene.add(dot);}
  LABS.push({el,pos:new THREE.Vector3(pos[0],(by?LET_Y:18),pos[1]),g:groups,dot});
}
const _dashMats={};
function dashLine(pts,color,groups,dashSize){
  /* 加粗虚线：用细长盒体拼出虚线段（WebGL 线宽固定1px，改用网格） */
  const g=new THREE.Group();
  const dash=13, gap=8, th=3;
  const mat=_dashMats[color]||(_dashMats[color]=new THREE.MeshBasicMaterial({color:color}));
  for(let i=0;i<pts.length-1;i++){
    const a=new THREE.Vector3(...pts[i]), b=new THREE.Vector3(...pts[i+1]);
    const L=a.distanceTo(b); if(L<2)continue;
    const n=Math.max(1,Math.round(L/(dash+gap)));
    const cell=L/n, dl=cell*dash/(dash+gap);
    const dir=b.clone().sub(a).normalize();
    const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1,0,0),dir);
    for(let k=0;k<n;k++){
      const m=new THREE.Mesh(new THREE.BoxGeometry(dl,th,th),mat);
      m.position.copy(a).add(dir.clone().multiplyScalar(cell*(k+0.5)));
      m.position.y+=1.4;
      m.quaternion.copy(q);
      g.add(m);
    }
  }
  scene.add(g); g.userData.g=groups; LINEOBJS.push({obj:g,g:groups});
  return g;
}
function dimLine(d){
  const a=new THREE.Vector3(...d.a), b=new THREE.Vector3(...d.b);
  const off=new THREE.Vector3(...d.off);
  const segs=[a,b,a.clone().add(off.clone().multiplyScalar(0.45)),a,b.clone().add(off.clone().multiplyScalar(0.45)),b];
  const g=new THREE.BufferGeometry().setFromPoints(segs);
  const m=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x546e7a}));
  scene.add(m); m.userData.g=d.g; LINEOBJS.push({obj:m,g:d.g,sid:d.sid});
  const mid=a.clone().add(b).multiplyScalar(0.5).add(off);
  addLbl(d.n,[mid.x,mid.y,mid.z],'dim',d.g,null,0);
  LABS[LABS.length-1].sid=d.sid;
}
function init3d(){
  const stage=$('#stage3d');
  try{
    renderer=new THREE.WebGLRenderer({antialias:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    renderer.setSize(stage.clientWidth,stage.clientHeight);
    renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  }catch(e){$('#webglfail').style.display='flex';return;}
  stageOK=true;
  stage.insertBefore(renderer.domElement,stage.firstChild);
  scene=new THREE.Scene();
  scene.background=new THREE.Color(0xe6edf4);
  scene.fog=new THREE.Fog(0xe6edf4,2600,4800);
  camera=new THREE.PerspectiveCamera(42,stage.clientWidth/stage.clientHeight,5,7000);
  scene.add(new THREE.HemisphereLight(0xffffff,0x9fb2bd,0.85));
  const sun=new THREE.DirectionalLight(0xffffff,0.75);
  sun.position.set(600,1100,800); sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-1400,right:1400,top:1400,bottom:-1400,near:10,far:3400});
  sun.shadow.bias=-0.0004; sun.shadow.normalBias=3; scene.add(sun);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(2100,1400),lam(0xd4dee5));
  ground.rotation.x=-Math.PI/2; ground.position.set(-100,-0.4,260); ground.receiveShadow=true; scene.add(ground);
  const grid=new THREE.GridHelper(1900,19,0xaab9c6,0xc3d0da);
  grid.position.set(-100,0.1,260); scene.add(grid);
  buildScene(); buildAnno();
}
function buildScene(){
  /* 墙体（内缩2cm缝） */
  mkWall('wOM',[O1[0]-40,O1[1]-6.5-2],[M1[0],O1[1]-6.5-2],['gS1','gS1cut']);
  mkWall('wON',[O1[0]-6.5-2,O1[1]-40],[O1[0]-6.5-2,N1[1]],['gS1','gS1cut']);
  mkWall('wOP',[O2[0]-40,O2[1]-6.5-2],[P2[0],O2[1]-6.5-2],['gS2']);
  mkWall('wOQ',add(add(O2,UQ,-40),NQ,-6.5-2),add(add(O2,UQ,440),NQ,-6.5-2),['gS2']);
  /* 步骤1：两块整板（长度与后续步骤一致：甲380、乙300） */
  mkSlab('introJia',[[-320,240],[-320,330],[60,330],[60,240]],0.6,7.6,0xd9a05b,0x7c5a2e,['gIntro']);
  mkSlab('introYi',[[-320,345],[-20,345],[-20,390],[-320,390]],0.6,7.6,0x8fb573,0x4e6b39,['gIntro']);
  /* 场景1 */
  mkSlab('jia1raw',[[-780,-80],[-780,10],[-400,10],[-400,-80]],0.6,7.6,0xd9a05b,0x7c5a2e,['gS1']);
  mkSlab('yi1raw',[[-780,10],[-735,10],[-735,310],[-780,310]],0.6,7.6,0x8fb573,0x4e6b39,['gS1']);
  mkSlab('jia1cut',JIA1,0.6,7.6,0xd9a05b,0x7c5a2e,['gS1cutP']);
  mkSlab('jia1dis',JIA1D,0.6,7.6,0xd9a05b,0x7c5a2e,['gS1cutP']);
  mkSlab('yi1cut',YI1,0.6,7.6,0x8fb573,0x4e6b39,['gS1cutP']);
  mkSlab('yi1dis',YI1D,0.6,7.6,0x8fb573,0x4e6b39,['gS1cutP']);
  /* 甲废料常驻抬升层（home=24）：锯切交换时直接出现在上层，再飞往旁边展示位 */
  M['jia1dis'].position.y=24; M['jia1dis'].userData.home.copy(M['jia1dis'].position);
  M['jia1disEdge'].position.y=24; M['jia1disEdge'].userData.home.copy(M['jia1disEdge'].position);
  /* 场景2 */
  mkSlab('jia2raw',JIA2,0.6,7.6,0xd9a05b,0x7c5a2e,['gS2rawJia']);
  mkSlab('yi2raw',YI2P,0.6,7.6,0x8fb573,0x4e6b39,['gS2rawYi']);
  mkSlab('eth2',ETH2,0.6,7.6,0x8fb573,0x4e6b39,['gEth2']);
  mkSlab('eth3',ETH3,0.6,7.6,0x8fb573,0x4e6b39,['gEth3raw']);
  mkSlab('tkh',TKH,0.6,7.6,0x8fb573,0x4e6b39,['gEth3cut'],0.6);
  mkSlab('eth3cut',[add(TPt,UQ,300),add(KPt,UQ,300),DH,TPt],0.6,7.6,0x8fb573,0x4e6b39,['gEth3cut']);
  mkSaw('saw1',55,['gS1cutP'],36); mkKerf('kerf1',['gS1cutP']);
  mkSaw('saw2',66,['gEth3raw']); mkKerf('kerf2',['gEth3raw']);
  mkSlab('jiaF',JIAF,0.6,7.6,0xd9a05b,0x7c5a2e,['gS2cut']);
  mkSlab('yiF',YIF,0.6,7.6,0x8fb573,0x4e6b39,['gS2cut']);
}
function buildAnno(){
  PTS.forEach(p=>{
    const col=PTC[p.c]||PTC.key;
    addLbl(p.n,p.p,'pt',p.g,p.noball?null:col,5,p.by);
    const last=LABS[LABS.length-1];
    last.sc=p.g.includes('gIntro')?'intro':(p.g.some(g=>g.startsWith('gS1'))?'s1':'s2');
    last.w=p.w;
  });
  DIMS.forEach(dimLine);
  POLYS.forEach(p=>dashLine(p.pts,p.col,p.g));
  NOTES.forEach(n=>{
    const el=document.createElement('div');
    el.className='lbl '+n.cls; el.innerHTML=n.t;
    $('#labelLayer').appendChild(el);
    LABS.push({el,pos:new THREE.Vector3(...n.p),g:n.g,dot:null,sid:n.sid});
  });
}
/* 视角预设（按当前场景生成） */
function sceneOf(){return cur===0?'intro':(cur<=2?'s1':'s2');}
function viewPreset(kind){
  if(kind==='default'){                          // 固定视角：与原题图一致
    const t=FIXCAM[sceneOf()];
    return{t:[...t],p:[t[0]+FIXOFF[0],t[1]+FIXOFF[1],t[2]+FIXOFF[2]]};
  }
  const s=sceneOf()==='intro'?'s1':sceneOf();
  if(s==='s1'){
    if(kind==='top')return{t:[-560,0,110],p:[-560,900,180]};
    if(kind==='side')return{t:[-560,30,110],p:[-560,60,900]};
    if(kind==='front')return{t:[-560,30,110],p:[60,260,110]};
    return{t:[-590,0,110],p:[-190,600,780]};
  }
  if(kind==='top')return{t:[360,0,145],p:[360,900,295]};
  if(kind==='side')return{t:[360,30,150],p:[360,60,915]};
  if(kind==='front')return{t:[360,30,150],p:[1060,250,155]};
  return{t:[375,0,145],p:[775,620,815]};
}
const cam={tgt:new THREE.Vector3(-150,0,310),th:0,ph:1.0,r:800,
           gTgt:new THREE.Vector3(-150,0,310),gTh:0,gPh:1.0,gR:800};
function goalFromPos(p){
  const dx=p[0]-cam.gTgt.x,dy=p[1]-cam.gTgt.y,dz=p[2]-cam.gTgt.z;
  cam.gR=Math.hypot(dx,dy,dz);
  cam.gPh=Math.acos(Math.max(-1,Math.min(1,dy/cam.gR)));
  cam.gTh=Math.atan2(dx,dz);
}
function applyPreset(kind){const v=viewPreset(kind);
  cam.gTgt.set(...v.t); goalFromPos(v.p);}
function onResize(){
  if(!stageOK)return;
  const stage=$('#stage3d');
  camera.aspect=stage.clientWidth/stage.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(stage.clientWidth,stage.clientHeight);
}
/* ---- 显隐 ---- */
function meshVisible(groups){
  const gs=new Set(STEPS[cur].m3||[]);
  return groups.some(g=>gs.has(g));
}
function applyVisibility(){
  const gs=labelsOn?new Set(STEPS[cur].labs||[]):new Set();
  LABS.forEach(l=>{
    const sidOK=!l.sid||SIDCHK.has(l.sid);           // 边栏勾选门控（数据信息默认隐藏）
    let on;
    if(l.el.classList.contains('pt')){
      /* 点字母：场景内累计显示，一旦出现不隐藏（w=显隐窗口） */
      on=labelsOn&&l.sc===sceneOf()&&cur>=l.w[0]&&cur<=l.w[1];
    }else{
      on=labelsOn&&sidOK&&l.g.some(g=>gs.has(g));
    }
    l.el.style.display=on?'block':'none';
    if(l.dot)l.dot.visible=on;
  });
  LINEOBJS.forEach(l=>{
    const sidOK=!l.sid||SIDCHK.has(l.sid);
    l.obj.visible=sidOK&&l.g.some(g=>gs.has(g));
  });
  Object.keys(M).forEach(k=>{
    const o=M[k]; if(!o.userData.g)return;
    const base=k.replace(/Edge$/,'');
    if(base in SAWVIS){o.visible=SAWVIS[base]; return;}   // 锯切状态机已接管
    o.visible=meshVisible(o.userData.g);
  });
}
/* ---- 动画 ---- */
function resetOffsets(){
  Object.keys(M).forEach(k=>{
    const m=M[k]; if(!m||!m.userData.g)return;
    if(m.userData.home)m.position.copy(m.userData.home);   // 归位，防止往返导航漂移
    m.userData.base=null;
    const e=M[k+'Edge'];
    if(m.userData.fade){m.material.opacity=m.userData.opBase??0.9;
      if(e){e.material.opacity=0.55;}}
  });
}
const SAWVIS={};                               // 锯切状态机的显隐意图（覆盖 group 规则）
function sawVis(n,v){                          // 板体+边线一起显隐（防残留线框）
  if(M[n])M[n].visible=v;
  if(M[n+'Edge'])M[n+'Edge'].visible=v;
  SAWVIS[n]=v;
}
function startAnim(){
  const a=STEPS[cur].anim;
  if(!a){ANIM=null;return;}
  ANIM={t0:performance.now(),dur:a.dur,phases:a.phases};
  if(a.saw){
    ANIM.saw=Object.assign({},a.saw);
    const ang=Math.atan2(-(a.saw.b[1]-a.saw.a[1]),a.saw.b[0]-a.saw.a[0]);
    M[a.saw.name].rotation.y=ang; M[a.saw.kerf].rotation.y=ang;
    sawVis(a.saw.name,false); sawVis(a.saw.kerf,false);
    (a.saw.hideAtStart||[]).forEach(n=>sawVis(n,false));
  }
  a.phases.forEach(ph=>{
    const m=M[ph.m];
    m.userData.base=m.position.clone();
    if(ph.op1!==undefined){m.userData.op0=m.material.opacity;
      m.material.transparent=true;m.material.needsUpdate=true;}
    const e=M[ph.m+'Edge'];
    if(e){e.userData.baseE=e.position.clone();
      if(ph.op1!==undefined)e.material.transparent=true;}
  });
  tickAnim(0);
}
function tickAnim(fNow){
  if(!ANIM)return;
  const el=(performance.now()-ANIM.t0)/ANIM.dur;
  const f=Math.min(1,el);
  ANIM.phases.forEach(ph=>{
    const m=M[ph.m];
    const local=Math.max(0,Math.min(1,(f-ph.t0)/(ph.t1-ph.t0)));
    const e=easeIO(local);
    let ox,oy,oz;
    if(ph.v1){                                  // 矢量相位：v0→v1 任意路径
      const p0=ph.v0||[0,0,0];
      ox=p0[0]+(ph.v1[0]-p0[0])*e; oy=p0[1]+(ph.v1[1]-p0[1])*e; oz=p0[2]+(ph.v1[2]-p0[2])*e;
    }else{
      const d=ph.d0+(ph.d1-ph.d0)*e;
      ox=ph.axis[0]*d; oy=ph.axis[1]*d; oz=ph.axis[2]*d;
    }
    m.position.set(m.userData.base.x+ox,m.userData.base.y+oy,m.userData.base.z+oz);
    const ed=M[ph.m+'Edge'];
    if(ed&&ed.userData.baseE)ed.position.set(ed.userData.baseE.x+ox,ed.userData.baseE.y+oy,ed.userData.baseE.z+oz);
    if(ph.op1!==undefined){
      const o0=m.userData.op0??0.9;
      m.material.opacity=o0+(ph.op1-o0)*e;
      if(ed)ed.material.opacity=(ed.userData.opBase??0.55)*(m.material.opacity/o0);
    }
  });
  if(ANIM.saw){
    const sw=ANIM.saw;
    const local=Math.max(0,Math.min(1,(f-sw.t0)/(sw.t1-sw.t0)));
    const e=easeIO(local), u=e*sw.len;
    const dx=(sw.b[0]-sw.a[0])/sw.len, dz=(sw.b[1]-sw.a[1])/sw.len;
    const stroke=5.5*Math.sin(f*46)*Math.min(1,local*5)*Math.min(1,(1-local)*5);
    const g=M[sw.name];
    const fout=f>0.86?Math.min(1,(f-0.86)/0.13):0;
    g.visible=true;
    g.position.set(sw.a[0]+dx*(u+stroke),fout*38,sw.a[1]+dz*(u+stroke));
    g.traverse(o=>{if(o.material){o.material.transparent=true;o.material.opacity=1-fout;}});
    const k=M[sw.kerf];
    k.visible=u>1&&f<sw.swap;
    k.scale.x=Math.max(0.01,u); k.scale.y=(sw.kh||1);
    k.position.set(sw.a[0]+dx*u/2,(sw.ky||4),sw.a[1]+dz*u/2);
    if(f>=sw.swap&&!sw.swapped){sw.swapped=true;
      (sw.hideAtSwap||[]).forEach(n=>sawVis(n,false));
      (sw.showAtSwap||[]).forEach(n=>sawVis(n,true));
      sawVis(sw.kerf,false);}
    if(f>=1)sawVis(sw.name,false);               // 锯完淡出后彻底隐藏
  }
  if(f>=1){ANIM=null;}          // 结束保持最终帧
}
/* ---- 渲染循环 ---- */
const clock=new THREE.Clock();
function animate(){
  requestAnimationFrame(animate);
  if(!stageOK)return;
  const dt=Math.min(0.05,clock.getDelta());
  cam.tgt.lerp(cam.gTgt,Math.min(1,dt*5));
  cam.th+=(cam.gTh-cam.th)*Math.min(1,dt*5);
  cam.ph+=(cam.gPh-cam.ph)*Math.min(1,dt*5);
  cam.r+=(cam.gR-cam.r)*Math.min(1,dt*5);
  camera.position.set(
    cam.tgt.x+cam.r*Math.sin(cam.ph)*Math.sin(cam.th),
    cam.tgt.y+cam.r*Math.cos(cam.ph),
    cam.tgt.z+cam.r*Math.sin(cam.ph)*Math.cos(cam.th));
  camera.lookAt(cam.tgt);
  if(ANIM)tickAnim();
  updateLabels();
  renderer.render(scene,camera);
}
function updateLabels(){
  const w=renderer.domElement.clientWidth,h=renderer.domElement.clientHeight;
  const camDir=camera.getWorldDirection(new THREE.Vector3());
  LABS.forEach(l=>{
    if(l.el.style.display==='none')return;
    _v.copy(l.pos);
    const rel=_v.clone().sub(camera.position);
    if(rel.dot(camDir)<=0){l.el.style.visibility='hidden';return;}
    _v.project(camera);
    l.el.style.visibility='visible';
    l.el.style.left=((_v.x+1)/2*w)+'px';
    l.el.style.top=((1-_v.y)/2*h)+'px';
  });
}
function bindPointer(){
  const el=renderer.domElement;
  const pts=new Map(); let pinch0=0;
  el.addEventListener('contextmenu',e=>e.preventDefault());
  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button});});
  el.addEventListener('pointerup',e=>pts.delete(e.pointerId));
  el.addEventListener('pointermove',e=>{
    if(!pts.has(e.pointerId))return;
    const pr=pts.get(e.pointerId);
    const dx=e.clientX-pr.x,dy=e.clientY-pr.y;
    pr.x=e.clientX;pr.y=e.clientY;
    if(pr.b===2||pr.b===1||e.ctrlKey){
      const s=cam.r/900;
      const fx=new THREE.Vector3().subVectors(cam.tgt,camera.position).cross(camera.up).setY(0).normalize();
      const fz=new THREE.Vector3().subVectors(camera.position,cam.tgt).setY(0).normalize();
      cam.gTgt.addScaledVector(fx,-dx*s).addScaledVector(fz,dy*s);   // 画布已镜像，dx 取反保持手感
    }else{
      cam.gTh+=dx*0.0052; cam.gPh=Math.max(0.12,Math.min(1.52,cam.gPh-dy*0.0052));
    }
  });
  el.addEventListener('wheel',e=>{e.preventDefault();
    cam.gR=Math.max(120,Math.min(2600,cam.gR*(1+e.deltaY*0.0026)));},{passive:false});
  el.addEventListener('touchmove',e=>{
    if(e.touches.length===2){
      const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
      if(pinch0)cam.gR=Math.max(120,Math.min(2600,cam.gR*pinch0/d));
      pinch0=d; e.preventDefault();
    }},{passive:false});
  el.addEventListener('touchend',()=>pinch0=0);
}

/* ================================================================
   2D 平面分析（做题简图）——与 3D 共用同一份世界坐标
================================================================ */
const STK={g:'#5a6b7a',red:'#c62828',grn:'#2e7d32',org:'#b96a10',grnL:'#4e6b39',dash:'7 5',purple:'#8e44ad',teal:'#00838f',blu:'#1565c0'};
let MIR2D=false;   /* 2D 做题简图整体镜像（对齐原题图方位），文字逐个反翻保持可读 */
function svLine(s,x1,y1,x2,y2,st,sw,dash){s.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${st}" stroke-width="${sw||1.4}" ${dash?`stroke-dasharray="${dash}"`:''} stroke-linecap="round"/>`);}
function svDot(s,x,y,c,r){s.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r||3.4}" fill="${c}"/>`);}
function svTxt(s,x,y,t,st,fs,anc,halo,extra){
  const tf=MIR2D?` transform="translate(${(2*x).toFixed(1)},0) scale(-1,1)"`:'';
  s.push(`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${st}" font-size="${fs||13.5}" text-anchor="${anc||'middle'}" ${halo?'style="paint-order:stroke" stroke="#ffffff" stroke-width="3.4px" stroke-linejoin="round"':''} ${extra||''} ${tf} font-family="inherit">${t}</text>`);
}
function svPoly(s,pts,fill,st,sw,dash){s.push(`<polygon points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="${fill}" ${st?`stroke="${st}" stroke-width="${sw||1.4}"`:''} ${dash?`stroke-dasharray="${dash}"`:''} stroke-linejoin="round"/>`);}
function pt2(s,X,Y,x,y,off,name,col){
  svDot(s,X(x),Y(y),'#1f2a33',3);
  svTxt(s,X(x)+off[0],Y(y)+off[1],name,col||'#1f2a33',15,'middle',true,'font-weight="600"');
}
function dim2(s,X,Y,ax,ay,bx,by,ox,oy,label,col){
  const a=[X(ax),Y(ay)],b=[X(bx),Y(by)];
  svLine(s,a[0],a[1],b[0],b[1],col||STK.g,1.3);
  svLine(s,a[0],a[1],a[0]+ox*0.45,a[1]+oy*0.45,col||STK.g,1);
  svLine(s,b[0],b[1],b[0]+ox*0.45,b[1]+oy*0.45,col||STK.g,1);
  svTxt(s,(a[0]+b[0])/2+ox,(a[1]+b[1])/2+oy,label,col||STK.g,13.5,'middle',true);
}
function ra2(s,X,Y,x,y,dx,dy,col){ /* 直角标记: dx/dy 为屏幕像素向量 */
  const x0=X(x), y0=Y(y);
  svPoly(s,[[x0,y0],[x0+dx[0],y0+dx[1]],[x0+dx[0]+dy[0],y0+dx[1]+dy[1]],[x0+dy[0],y0+dy[1]]],'none',col||STK.g,1.2);
}
/* ---- 步骤1：两块板俯视（图1-1式样） ---- */
function elevPlanks(){
  MIR2D=false;   /* 图1-1：甲上乙下，无左右不对称，不镜像 */
  const s=[]; const px=x=>(x+330)*2.0+180, py=z=>(z-230)*2.0+180;
  svPoly(s,[[-320,240],[20,240],[20,330],[-320,330]].map(p=>[px(p[0]),py(p[1])]),'#f2d9b8',STK.org,1.8);
  svPoly(s,[[-320,345],[20,345],[20,390],[-320,390]].map(p=>[px(p[0]),py(p[1])]),'#d8e8c8',STK.grnL,1.8);
  pt2(s,px,py,-320,240,[-2,-8],'M'); pt2(s,px,py,20,240,[16,-8],'O');
  pt2(s,px,py,-320,345,[-16,-8],'H'); pt2(s,px,py,20,345,[16,-8],'G');
  svTxt(s,px(-150),py(285),'甲板（宽板）',STK.org,14,'middle',true);
  svTxt(s,px(-150),py(367),'乙板（窄板）',STK.grnL,14,'middle',true);
  dim2(s,px,py,60,240,60,330,52,0,'宽 2a＝90',STK.org);
  dim2(s,px,py,60,345,60,390,52,0,'宽 a＝45',STK.grnL);
  svLine(s,px(-320),py(337),px(20),py(337),'#78909c',1.2,'4 4');
  svTxt(s,px(-150),606,'两块板的宽度之比 2a∶a＝2∶1（图1-1）',STK.g,14,'middle',false);
  return `<svg viewBox="0 0 1240 640" width="100%">${s.join('')}</svg>`;
}
/* ---- 步骤2-3：场景1 90°转角 ---- */
function elevS1(kind){
  MIR2D=true;
  const s=[]; const X=x=>(x+820)*1.6+230, Y=z=>(z+120)*1.6+50;
  svLine(s,X(O1[0]-40),Y(O1[1]),X(M1[0]),Y(M1[1]),'#55606a',2.6);
  svLine(s,X(O1[0]),Y(O1[1]-30),X(O1[0]),Y(N1[1]),'#55606a',2.6);
  svTxt(s,X(M1[0])+20,Y(M1[1])-8,'M′','#37474f',15,'middle',true,'font-weight="600"');
  svTxt(s,X(N1[0])-22,Y(N1[1])+4,'N′','#37474f',15,'middle',true,'font-weight="600"');
  pt2(s,X,Y,O1[0],O1[1],[-15,-9],'O′');
  if(kind==='push'){
    svPoly(s,[[-780,-80],[-400,-80],[-400,10],[-780,10]].map(p=>[X(p[0]),Y(p[1])]),'#f2d9b8',STK.org,1.6);
    svPoly(s,[[-780,10],[-735,10],[-735,310],[-780,310]].map(p=>[X(p[0]),Y(p[1])]),'#d8e8c8',STK.grnL,1.6);
    svTxt(s,X(-590),Y(-38),'甲板（贴O′M′推到转角）',STK.org,13.5,'middle',true);
    svTxt(s,X(-712),Y(180),'乙板（贴O′N′推靠）',STK.grnL,13.5,'middle',true);
    svLine(s,X(-780),Y(10),X(-735),Y(10),STK.red,3.2);
    pt2(s,X,Y,-735,10,[16,-10],'A′');
    svTxt(s,X(-520),Y(250),'接触面＝一条线段（红），靠墙端在O′N′上，另一端即 A′',STK.g,13.5,'start',true);
  }
  if(kind==='cut'){
    svPoly(s,[[-780,-80],[-780,10],[-735,10]].map(p=>[X(p[0]),Y(p[1])]),'rgba(185,106,16,.14)',STK.org,1.2,STK.dash);
    svPoly(s,[[-780,-80],[-735,-80],[-735,10]].map(p=>[X(p[0]),Y(p[1])]),'rgba(78,107,57,.14)',STK.grnL,1.2,STK.dash);
    svTxt(s,X(-772),Y(-38),'废料','#8a5a10',13.5,'middle',true);
    svPoly(s,[[-780,-80],[-735,10],[-400,10],[-400,-80]].map(p=>[X(p[0]),Y(p[1])]),'#f2d9b8',STK.org,1.6);
    svPoly(s,[[-780,-80],[-735,10],[-735,310],[-780,310]].map(p=>[X(p[0]),Y(p[1])]),'#d8e8c8',STK.grnL,1.6);
    svTxt(s,X(-560),Y(-38),'甲板切割后（保留O′M′一侧）',STK.org,13.5,'middle',true);
    svTxt(s,X(-710),Y(190),'乙板切割后',STK.grnL,13.5,'middle',true);
    svLine(s,X(-780),Y(-80),X(-735),Y(10),STK.purple,2.4,STK.dash);
    svTxt(s,X(-720),Y(-58),'切割线O′A′',STK.purple,13.5,'start',true);
    svLine(s,X(-780),Y(10),X(-735),Y(10),STK.blu,1.6,STK.dash);
    pt2(s,X,Y,-780,10,[-24,-4],'D′',STK.blu);
    pt2(s,X,Y,-735,10,[18,-10],'A′');
    ra2(s,X,Y,-780,10,[24,0],[0,-20],STK.blu);
    dim2(s,X,Y,-780,10,-735,10,0,26,'A′D′＝a＝45',STK.blu);
    dim2(s,X,Y,-780,-80,-780,10,-34,0,'O′D′＝2a＝90',STK.blu);
    svTxt(s,X(-640),Y(250),'Rt△O′D′A′：tan∠A′ON′＝A′D′/O′D′＝45/90＝1/2',STK.g,14,'start',true,'font-weight="600"');
  }
  return `<svg viewBox="0 0 1240 900" width="100%"><g transform="translate(1240,0) scale(-1,1)">${s.join('')}</g></svg>`;
}
/* ---- 步骤4-12：场景2 60°转角 ---- */
function elevS2(cur){
  MIR2D=true;
  const s=[]; const X=x=>(x-140)*1.6+240, Y=z=>(z+90)*1.6+40;
  const P4=p=>[X(p[0]),Y(p[1])];
  svLine(s,X(O2[0]-40),Y(O2[1]),X(P2[0]),Y(P2[1]),'#55606a',2.6);
  svLine(s,X(add(O2,UQ,-40)[0]),Y(add(O2,UQ,-40)[1]),X(Q2[0]),Y(Q2[1]),'#55606a',2.6);
  svTxt(s,X(P2[0])+18,Y(P2[1])-6,'P','#37474f',15,'middle',true,'font-weight="600"');
  svTxt(s,X(Q2[0])+18,Y(Q2[1])+16,'Q','#37474f',15,'middle',true,'font-weight="600"');
  pt2(s,X,Y,O2[0],O2[1],[-18,-4],'O');
  const grp=cur; /* 3..11 */
  if(grp===3||grp===11){ /* 布局 / 拼接 */
    svPoly(s,JIAF.map(P4),'#f2d9b8',STK.org,1.6);
    svPoly(s,YIF.map(P4),'#d8e8c8',STK.grnL,1.6);
    svTxt(s,X(430),Y(8),'甲板（保留OP一侧）',STK.org,13.5,'middle',true);
    svTxt(s,X(297),Y(123),'乙板（保留OQ一侧）',STK.grnL,13.5,'middle',true);
    svLine(s,X(100),Y(50),X(380),Y(50),'#8a97a3',1.3,STK.dash);
    svTxt(s,X(112),Y(64),'甲板远端长边','#78909c',13.5,'start',true);
    svLine(s,X(243.92),Y(-19.3),X(323.92),Y(119.3),'#8a97a3',1.3,STK.dash);
    svTxt(s,X(300),Y(150),'乙板远端长边','#78909c',13.5,'start',true);
    svLine(s,X(180),Y(-40),X(283.92),Y(50),grp===3?STK.purple:STK.red,grp===3?2.6:3.2,grp===3?STK.dash:'');
    pt2(s,X,Y,283.92,50,[-6,-12],'B');
    if(grp===3){
      svTxt(s,X(520),Y(210),'切割线 OB：转角O 与交点B 的连线',STK.purple,14,'start',true,'font-weight="600"');
      svTxt(s,X(520),Y(238),'沿OB把重叠区分成两半：靠OP归甲、靠OQ归乙',STK.g,13.5,'start',true);
    }else{
      svTxt(s,X(560),Y(220),'两板沿OB拼接：无缝、无重叠 ✓',STK.grn,14,'start',true,'font-weight="600"');
    }
  }
  if(grp===4||grp===5||grp===6){ /* 推板接触 / 构造 / 求解 */
    const light=grp===6?'rgba(217,160,91,.4)':'#f2d9b8';
    const lightG=grp===6?'rgba(143,181,115,.4)':'#d8e8c8';
    svPoly(s,JIA2.map(P4),light,STK.org,1.6);
    svPoly(s,YI2P.map(P4),lightG,STK.grnL,1.6);
    if(grp===4){
      svTxt(s,X(430),Y(8),'甲板（贴OP推到D落在OQ）',STK.org,13.5,'middle',true);
      svTxt(s,X(300),Y(150),'乙板（贴OQ推到B顶住甲板）',STK.grnL,13.5,'middle',true);
      svLine(s,X(100),Y(50),X(380),Y(50),'#8a97a3',1.3,STK.dash);
      svLine(s,X(243.92),Y(-19.3),X(323.92),Y(119.3),'#8a97a3',1.3,STK.dash);
      svDot(s,X(283.92),Y(50),STK.red,4.5);
      pt2(s,X,Y,283.92,50,[-6,-12],'B');
      pt2(s,X,Y,231.96,50,[20,-8],'D');
      svTxt(s,X(520),Y(210),'甲板角点D落在OQ；乙板角点B顶住甲板远端长边',STK.g,13.5,'start',true);
      svTxt(s,X(520),Y(238),'接触只剩一个点B → 连OB即为切割线方向',STK.purple,13.5,'start',true,'font-weight="600"');
    }
    if(grp===5||grp===6){
      svLine(s,X(180),Y(-40),X(180),Y(50),STK.blu,1.7,STK.dash);
      svLine(s,X(180),Y(50),X(283.92),Y(50),STK.blu,1.7,STK.dash);
      svLine(s,X(283.92),Y(50),X(244.95),Y(72.5),STK.blu,1.7,STK.dash);
      svLine(s,X(180),Y(-36.4),X(244.95),Y(76.1),STK.teal,1.7,STK.dash);
      pt2(s,X,Y,180,50,[-20,-6],'C',STK.blu);
      pt2(s,X,Y,244.95,72.5,[16,16],'D',STK.blu);
      pt2(s,X,Y,231.96,50,[-6,22],'E',STK.teal);
      pt2(s,X,Y,283.92,50,[-6,-12],'B');
      /* 角度弧 */
      svLine(s,X(180),Y(20),X(206),Y(20),'#78909c',1.1);
      svTxt(s,X(196),Y(14),'30°','#0d47a1',13.5,'middle',true);
      svTxt(s,X(248),Y(128),'60°','#0d47a1',13.5,'middle',true);
      svTxt(s,X(268),Y(60),'30°','#0d47a1',13.5,'middle',true);
      ra2(s,X,Y,180,50,[22,0],[0,-20],STK.blu);
      ra2(s,X,Y,244.95,72.5,[-20,4],[14,10],STK.blu);
      if(grp===6){
        dim2(s,X,Y,180,-40,180,50,-36,0,'OC＝2a＝90',STK.blu);
        dim2(s,X,Y,283.92,50,244.95,72.5,30,14,'BD＝a＝45',STK.blu);
        dim2(s,X,Y,231.96,50,244.95,72.5,-34,26,'DE＝√3a/3≈26',STK.teal);
        dim2(s,X,Y,180,-40,231.96,50,64,44,'OE＝4√3a/3≈104',STK.teal);
        dim2(s,X,Y,180,-40,244.95,72.5,96,70,'OD＝5√3a/3≈130',STK.red);
        svTxt(s,X(460),Y(180),'Rt△OCE 与 Rt△BDE：30°角直角三角形',STK.g,13.5,'start',true);
        svTxt(s,X(460),Y(208),'OE＝4√3a/3，DE＝√3a/3 → OD＝5√3a/3≈130',STK.red,13.5,'start',true,'font-weight="600"');
        svTxt(s,X(460),Y(236),'tan∠BOQ＝BD/OD＝45/129.9＝√3/5≈0.346',STK.red,14,'start',true,'font-weight="600"');
      }else{
        svTxt(s,X(520),Y(190),'∠COE＝30°（OC⊥OP、∠POQ＝60°）',STK.blu,13.5,'start',true);
        svTxt(s,X(520),Y(218),'∠CEO＝∠BED＝60°（对顶角），∠EBD＝30°',STK.blu,13.5,'start',true);
        svTxt(s,X(520),Y(246),'出现两个含30°角的直角三角形 → 可解',STK.g,13.5,'start',true);
      }
    }
  }
  if(grp===7){ /* 小华第1步：甲板CDEF */
    svPoly(s,JIA2.map(P4),'#f2d9b8',STK.org,1.6);
    svPoly(s,[[180,-40],[231.96,50],[231.96,-40]].map(P4),'rgba(21,101,192,.15)',STK.blu,1.4);
    pt2(s,X,Y,231.96,-40,[10,-8],'C',STK.blu);
    pt2(s,X,Y,231.96,50,[24,-8],'D');
    pt2(s,X,Y,612,50,[-8,-10],'E');
    pt2(s,X,Y,612,-40,[-10,-10],'F');
    ra2(s,X,Y,231.96,50,[0,-22],[-24,0],STK.blu);
    dim2(s,X,Y,180,-40,231.96,50,58,48,'OD＝4√3a/3≈104',STK.blu);
    svTxt(s,X(480),Y(120),'Rt△OCD：CD＝2a＝90（60°角的对边）',STK.g,13.5,'start',true);
    svTxt(s,X(480),Y(148),'OD＝CD/sin60°＝2a÷(√3/2)＝4√3a/3≈104',STK.blu,13.5,'start',true,'font-weight="600"');
    svTxt(s,X(480),Y(176),'第1步"量"出 OQ 上的点 D（甲板最后要取走）',STK.g,13.5,'start',true);
    svTxt(s,X(430),Y(8),'甲板：长边CF贴OP，推至D落在OQ',STK.org,13.5,'middle',true);
  }
  if(grp===8){ /* 小华第2步：乙板GJ贴DE推至H落OQ */
    svPoly(s,JIA2.map(P4),'rgba(217,160,91,.4)',STK.org,1.4);
    svPoly(s,ETH2.map(P4),'#d8e8c8',STK.grnL,1.6);
    svPoly(s,[[231.96,50],[257.94,95],[257.94,50]].map(P4),'rgba(0,131,143,.15)',STK.teal,1.4);
    svTxt(s,X(380),Y(72.5),'乙板：长边GJ贴甲板远端边DE，推至H落在OQ',STK.grnL,13.5,'middle',true);
    pt2(s,X,Y,257.94,50,[-14,-8],'G');
    pt2(s,X,Y,257.94,95,[20,18],'H');
    pt2(s,X,Y,-2.06,50,[-16,-8],'J');
    pt2(s,X,Y,-2.06,95,[-16,16],'I');
    pt2(s,X,Y,231.96,50,[-24,-8],'D');
    dim2(s,X,Y,231.96,50,257.94,95,60,48,'DH＝2√3a/3≈52',STK.teal);
    dim2(s,X,Y,180,-40,257.94,95,158,52,'OH＝2√3a≈156',STK.red);
    svTxt(s,X(500),Y(300),'Rt△DHG：∠GDH＝60°，GH＝a（对边）',STK.g,13.5,'start',true);
    svTxt(s,X(500),Y(328),'DH＝a/sin60°＝2√3a/3≈52',STK.teal,13.5,'start',true,'font-weight="600"');
    svTxt(s,X(500),Y(356),'OH＝OD＋DH＝104＋52＝2√3a≈156 → 标记H',STK.red,13.5,'start',true,'font-weight="600"');
  }
  if(grp===9||grp===10){ /* 小华第3步 + 验证 */
    svPoly(s,ETH3.map(P4),'#d8e8c8',STK.grnL,1.6);
    svTxt(s,X(274),Y(79),'乙板（长边KR贴OQ，推至T落在OP）',STK.grnL,13.5,'middle',true);
    if(grp===10){
      svPoly(s,[[231.96,-40],[192.99,-17.5],[257.94,95]].map(P4),'rgba(198,40,40,.12)',STK.red,1.5);
      ra2(s,X,Y,192.99,-17.5,[11,19],[19,-11],STK.red);
      dim2(s,X,Y,231.96,-40,192.99,-17.5,34,-26,'TK＝a＝45',STK.red);
      dim2(s,X,Y,192.99,-17.5,257.94,95,-52,28,'HK＝5√3a/3≈130',STK.red);
      svTxt(s,X(470),Y(300),'Rt△TKH：HK＝OH−OK＝2√3a−√3a/3＝5√3a/3',STK.g,13.5,'start',true);
      svTxt(s,X(470),Y(328),'tan∠THK＝TK/HK＝45/129.9＝√3/5',STK.red,14,'start',true,'font-weight="600"');
      svTxt(s,X(470),Y(356),'＝tan∠BOQ → 切割线角度一致 ✓ 方案成立',STK.grn,14,'start',true,'font-weight="600"');
    }else{
      svTxt(s,X(470),Y(300),'Rt△OTK：OK＝a/tan60°＝√3a/3≈26',STK.blu,13.5,'start',true);
      svTxt(s,X(470),Y(328),'连线 T—H 即为切割线（虚线）',STK.purple,13.5,'start',true,'font-weight="600"');
      svTxt(s,X(470),Y(356),'沿TH锯掉△TKH，切割边就做好了',STK.g,13.5,'start',true);
    }
    svLine(s,X(180),Y(-36.4),X(323.92),Y(159.3),'#78909c',1.2,STK.dash);
    svTxt(s,X(230),Y(140),'OQ','#78909c',13.5,'start',true);
    svLine(s,X(231.96),Y(-40),X(257.94),Y(95),STK.purple,2.4,STK.dash);
    svTxt(s,X(330),Y(-70),'切割线TH',STK.purple,13.5,'start',true,'font-weight="600"');
    svDot(s,X(257.94),Y(95),STK.red,4.5);
    pt2(s,X,Y,257.94,95,[-18,20],'H');
    pt2(s,X,Y,231.96,-40,[10,-8],'T');
    pt2(s,X,Y,192.99,-17.5,[-24,-2],'K');
  }
  return `<svg viewBox="0 0 1240 840" width="100%"><g transform="translate(1240,0) scale(-1,1)">${s.join('')}</g></svg>`;
}
function render2d(){
  const inA=cur<=2;
  $('#boxA').style.display=inA?'':'none';
  $('#boxB').style.display=inA?'none':'';
  $('#elevTag').textContent=cur===0?'两块板宽度比':(cur<=2?'场景1 · 90°转角':'场景2 · 60°转角与小华方案');
  $('#boxA').innerHTML=inA?(cur===0?elevPlanks():elevS1(cur===1?'push':'cut')):'';
  $('#boxB').innerHTML=inA?'':elevS2(cur);
}

/* ================================================================
   步骤引擎与 UI
================================================================ */
function goto(i,keepCam){
  cur=Math.max(0,Math.min(STEPS.length-1,i));
  const st=STEPS[cur];
  Object.keys(SAWVIS).forEach(k=>delete SAWVIS[k]);   // 新步骤重置锯切状态
  resetOffsets();
  applyVisibility();
  if(st.anim)startAnim(); else ANIM=null;
  if(!keepCam){cam.gTgt.set(...st.cam.t); goalFromPos(st.cam.p);}   // 重播(keepCam)时保留当前视角与缩放
  $('#narrT').textContent=st.t; $('#narrX').innerHTML=st.x;
  $('#stepTitle').textContent='第 '+(cur+1)+'/'+STEPS.length+' 步 · '+st.t.replace(/^[①-⑫]\s*/,'');
  $$('#dots .dot').forEach((d,k)=>{d.classList.toggle('on',k===cur);d.classList.toggle('done',k<cur);});
  $('#prevBtn').disabled=cur===0; $('#nextBtn').disabled=cur===STEPS.length-1;
  updateSidebar();
  render2d();
}
let autoTimer=null;
function toggleAuto(){
  const b=$('#autoBtn');
  if(autoTimer){clearInterval(autoTimer);autoTimer=null;b.textContent='▶ 自动讲解';b.classList.remove('playing');return;}
  b.textContent='⏸ 暂停讲解'; b.classList.add('playing');
  autoTimer=setInterval(()=>{
    if(cur>=STEPS.length-1){toggleAuto();return;}
    goto(cur+1);
  },7200);
}
function bindUI(){
  $$('.tab').forEach(t=>t.addEventListener('click',()=>{
    $$('.tab').forEach(x=>x.classList.remove('on')); t.classList.add('on');
    const id=t.dataset.tab;
    $$('.view').forEach(v=>v.classList.remove('on'));
    document.querySelector('#view-'+id).classList.add('on');
    $('#stepbar').classList.toggle('hide',id==='info');
    if(id==='3d'&&stageOK)onResize();
  }));
  $$('.cbtn[data-view]').forEach(b=>b.addEventListener('click',()=>{
    $$('.cbtn[data-view]').forEach(x=>x.classList.remove('on')); b.classList.add('on');
    applyPreset(b.dataset.view);
  }));
  $('#lblBtn').addEventListener('click',()=>{labelsOn=!labelsOn;
    $('#lblBtn').classList.toggle('on',labelsOn); applyVisibility();});
  $$('.figrow img').forEach(im=>im.addEventListener('click',()=>{
    $('#lbImg').src=im.src;$('#lb').classList.add('on');}));
  $('#lb').addEventListener('click',()=>$('#lb').classList.remove('on'));
  $('#prevBtn').addEventListener('click',()=>{if(autoTimer)toggleAuto();goto(cur-1);});
  $('#nextBtn').addEventListener('click',()=>{if(autoTimer)toggleAuto();goto(cur+1);});
  $('#autoBtn').addEventListener('click',toggleAuto);
  $('#replayBtn').addEventListener('click',()=>goto(cur,true));   // 仅重播动画，保留视角与缩放
  $('#dsAll').addEventListener('click',()=>{                       // 全选开关：全选 ↔ 全部取消
    const cbs=$$('#dsList .ds-item input');
    const allChecked=cbs.length>0&&cbs.every(cb=>cb.checked);
    cbs.forEach(cb=>{cb.checked=!allChecked;
      if(cb.checked)SIDCHK.add(cb.dataset.sid); else SIDCHK.delete(cb.dataset.sid);});
    $('#dsAll').textContent=allChecked?'全选':'取消全选';
    applyVisibility();
  });
  const dots=$('#dots');
  STEPS.forEach((s,i)=>{const d=document.createElement('div');d.className='dot';d.title=s.t;
    d.addEventListener('click',()=>{if(autoTimer)toggleAuto();goto(i);});dots.appendChild(d);});
  document.addEventListener('keydown',e=>{
    if(document.querySelector('#view-info').classList.contains('on'))return;
    if(e.key==='ArrowRight'){if(autoTimer)toggleAuto();goto(cur+1);}
    if(e.key==='ArrowLeft'){if(autoTimer)toggleAuto();goto(cur-1);}
  });
  window.addEventListener('resize',onResize);
}
/* ---- 数据边栏（按当前步骤过滤） ---- */
function updateSidebar(){
  const meta={};
  DIMS.forEach(d=>{meta[d.sid]={label:d.n,sg:d.sg};});
  NOTES.forEach(n=>{if(n.sid)meta[n.sid]={label:n.t,sg:n.sg};});
  const order=['dim-jw','dim-yw','note-intro','dim-ad','dim-od1','note-tan1',
               'dim-oc','dim-bd','dim-de','dim-oe','dim-od2','note-tan2',
               'dim-od3','dim-dh','dim-oh','note-od','note-oh','dim-tk','dim-hk','note-ver'];
  const gs=new Set(STEPS[cur].labs||[]);
  const show=order.filter(sid=>meta[sid].sg.some(g=>gs.has(g)));
  const list=$('#dsList'); list.innerHTML='';
  if(!show.length){
    const d=document.createElement('div'); d.className='ds-empty';
    d.textContent='本步骤没有数据标注'; list.appendChild(d); return;
  }
  show.forEach(sid=>{
    const it=document.createElement('label'); it.className='ds-item';
    const cb=document.createElement('input'); cb.type='checkbox';
    cb.dataset.sid=sid; cb.checked=SIDCHK.has(sid);
    cb.addEventListener('change',()=>{
      if(cb.checked)SIDCHK.add(sid); else SIDCHK.delete(sid);
      applyVisibility();
    });
    const sp=document.createElement('span'); sp.textContent=meta[sid].label;
    it.appendChild(cb); it.appendChild(sp);
    list.appendChild(it);
  });
  const cbs=$$('#dsList .ds-item input');
  $('#dsAll').textContent=(cbs.length>0&&cbs.every(cb=>cb.checked))?'取消全选':'全选';
}
/* ---- 启动 ---- */
init3d();
bindPointer();
bindUI();
goto(0);
render2d();
animate();
