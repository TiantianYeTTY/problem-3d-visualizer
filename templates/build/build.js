/* 构建脚本：组装单文件 HTML（内嵌 three.js 与原题图 base64） */
const fs=require('fs'),path=require('path');
const SRC=path.join(__dirname,'..','src');
const WD=process.argv[2];               // 图片所在目录
const OUT=path.join(__dirname,'..','地板转角切割拼接-3D可视化讲解.html');
const css=fs.readFileSync(path.join(SRC,'style.css'),'utf-8');
const body=fs.readFileSync(path.join(SRC,'body.html'),'utf-8');
const app=fs.readFileSync(path.join(SRC,'app.js'),'utf-8');
const three=fs.readFileSync(path.join(__dirname,'three.min.js'),'utf-8');
const IMG={
  imF1:'f_figs123.jpg', imF2:'f_figs22.jpg', imS1:'f_step1.jpg',
  imS2:'f_step2.jpg', imS3:'f_step3.jpg', imR2:'f_sol2.jpg'
};
let html=body;
for(const [id,file] of Object.entries(IMG)){
  const b64=fs.readFileSync(path.join(WD,file)).toString('base64');
  html=html.replace(`id="${id}"`,`id="${id}" src="data:image/jpeg;base64,${b64}"`);
}
html=html.replace('</footer>',`</footer>\n`);
const doc=`<!-- Designed by TiantianYe -->
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Oli教室专用 · 地板转角切割拼接 · 3D空间可视化讲解</title>
<style>
${css}
</style>
</head>
<body>
${html}
<script>
${three}
</script>
<script>
${app}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT,doc);
console.log('built',OUT,(doc.length/1024).toFixed(0)+'KB');
