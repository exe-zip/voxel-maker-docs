const q=s=>document.querySelector(s),main=q('main'),nav=q('nav'),dlg=q('dialog'),input=q('input')
const table=s=>'<table>'+s.split(';').map((row,i)=>'<tr>'+row.split('|').map(c=>i?'<td>'+c+'</td>':'<th>'+c+'</th>').join('')+'</tr>').join('')+'</table>'
const art=['.xx.xx.','xxxxxxx','xwxxxxx','xxxxxxx','.xxxxx.','..xxx..','...x...']
function heart(depth=2,flat=false){
 let a='<svg role="img" aria-label="ハートの'+(flat?'ドット絵':'立体図')+'" viewBox="0 0 240 220">'
 for(let z=depth-1;z>=0;z--)art.forEach((row,y)=>[...row].forEach((c,x)=>{
 if(flat){a+='<rect x="'+(29+x*26)+'" y="'+(18+y*26)+'" width="25" height="25" fill="'+(c==='.'?'#c8e4df':c==='w'?'#fff':'#ff6573')+'"/>';return}
 if(c==='.')return
 let X=20+x*21+z*12,Y=55+y*19+x*6-z*7
 a+='<g transform="translate('+X+' '+Y+')"><path fill="#bf375b" d="M21 6l12 -7v19l-12 7Z"/><path fill="#ffadb1" d="M0 0l12 -7 21 6 -12 7Z"/><path fill="'+(c==='w'&&z===0?'#fff5dd':(x+y)%3?'#fa556e':'#ff6573')+'" d="M0 0l21 6v19l-21 -6Z"/></g>'
 }))
 return a+'</svg>'
}
const symbols=['M3 4h7l2 2 2-2h7v16h-7l-2 1-2-1H3z M12 6v15','M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5','M12 21 3 12Q-1 1 12 6Q25 1 21 12Z','M2 4h20v14H2zM8 21h8M9 4v14','M3 3h15l3 3v15H3zM7 3v6h9V3M7 21v-7h10v7','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10','M4 3l15 10-7 1-3 7zM14 15l6 6','M5 15l10-10q0-5 4-3l1 2q5 1 1 5h-3L8 19q0 5-4 3l-1-3q-5-4 2-4Z','M4 20l3-6L18 3l3 3-11 11zM14 7l3 3','M4 14v7h16v-7M12 16V3M7 8l5-5 5 5','M2 5h20v14H2zM6 10h1m4 0h1m4 0h1M8 15h8','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9q0-5 5-3t-2 7v1M12 17v.5']
function icon(i){return '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7"><path d="'+symbols[i]+'"/></svg>'}
function block(s){
 if(s.startsWith('@media:')){
 let id=s.split(':')[1],[file,...steps]=media[id]
 if(ready.includes(id))return '<figure>'+(file.endsWith('mp4')?'<video controls playsinline preload="metadata" src="'+file+'"></video>':'<img src="'+file+'" alt="'+steps.join('、')+'">')+'<figcaption>'+steps.join(' → ')+'</figcaption></figure>'
 return '<div class="flow">'+steps.map(v=>'<b>'+v+'</b>').join('<span>→</span>')+'</div>'
 }
 if(s[0]=='@')return ({
 cards: '<div class="cards">'+[1,5,6,10].map((i,j)=>'<a href="#'+pages[i][0]+'">'+icon(i)+'<div><b>'+['導入と起動','ドット絵を描く','立体を作る','Unity で使う'][j]+'</b><small>'+['インポートと通常版への移行','画像の読み込み・立体化','ペン・図形・色の変更','Prefab の書き出し'][j]+'</small></div><span>›</span></a>').join('')+'</div>',
 editions:table('できること|体験版|通常版;ピクセル・ボクセル制作、立体化|○|○;ボーン・ウェイト・PhysBone 設定|○|○;制作データの保存と読み込み|○|○;.vox 読み込み・モデルプレビュー|○|○;画像・.vox・Prefab 書き出し|—|○'),
 heart:'<div class="demo"><div>'+heart(1,true)+'</div>→<div id="model">'+heart()+'</div><label>厚み　<input type="range" min="1" max="5" value="2">　<output>2</output> ボクセル</label></div>',
 files:table('作業タブ|保存するもの|開く場所;ピクセル|ドット絵の JSON|ピクセルデータを開く;ボクセル|立体・ボーン・ウェイトの JSON|開く'),
 heat:'<div class="heat"></div><div class="scale">影響なし <span>強い</span></div>',
 keys:table('ツール|ピクセル|ボクセル;選択・移動|V|V;ペン|B|B;消しゴム|E|E;スポイト|I|I;塗り替え|—|P;バケツ|G|ボタン;直線|L|ボタン;箱|R|ボタン;球（平面では楕円）|O|ボタン'),
 common:table('操作|キー;元に戻す|Ctrl + Z;やり直す|Ctrl + Y;全体表示|F;選択中のセルを削除（3D ビュー）|Delete;複数選択（アウトライナー）|Ctrl ＋クリック;範囲選択（アウトライナー）|Shift ＋クリック'),
 camera:table('操作|ボクセル|ピクセル;回転|右ドラッグ|—;平行移動|中ドラッグ|右または中ドラッグ;拡大・縮小|ホイール|ホイール;全体を表示|F|F')
 })[s.slice(1)]
 if(s[0]=='!')return '<p class="tip">'+s.slice(1)+'</p>'
 if(/^\d\./.test(s))return '<div class="step"><b>'+s[0]+'</b><div>'+s.slice(2)+'</div></div>'
 return '<p>'+s+'</p>'
}
function show(){
 let [id,anchor]=location.hash.slice(1).split('/'),i=Math.max(0,pages.findIndex(p=>p[0]===id)),[key,group,title,desc,sections]=pages[i]
 nav.innerHTML=pages.map(([k,g,t],j)=>(pages[j-1]?.[1]!==g?'<h3>'+g+'</h3>':'')+'<a href="#'+k+'" '+(j===i?'aria-current="page"':'')+'>'+icon(j)+t+'</a>').join('')
 document.title=(i?title+' | ':'')+'Voxel Maker マニュアル'
 main.innerHTML='<div class="crumb"><a href="#home">マニュアル</a>　/　'+group+'</div>'+(i?'<h1>'+title+'</h1><p>'+desc+'</p>':'<div class="hero"><div><strong>TRISKYBOX　/　USER GUIDE</strong><h1>Voxel Maker</h1><b>オンラインマニュアル</b><a href="#quick">ハートを作ってみる　→</a></div><div class="art">'+heart(3)+'</div></div><p>'+desc+'</p>')+sections.map(([a,h,...lines])=>'<section id="'+a+'"><h2><a href="#'+key+'/'+a+'">'+h+'</a></h2>'+lines.map(block).join('')+'</section>').join('')+'<footer>'+[i-1,i+1].map(j=>pages[j]?'<a href="#'+pages[j][0]+'">'+(j<i?'← ':'')+pages[j][2]+(j>i?' →':'')+'</a>':'<span></span>').join('')+'</footer><small>© TriskyBox　 /　 Voxel Maker</small>'
 q('aside').innerHTML='<h3>このページの内容</h3>'+sections.map(([a,h])=>'<a href="#'+key+'/'+a+'">'+h+'</a>').join('')+'<hr><a href="#faq/support">お問い合わせ ↗</a>'
 document.body.classList.remove('open')
 if(q('.demo'))q('.demo input').oninput=e=>{q('#model').innerHTML=heart(+e.target.value);q('output').value=e.target.value}
 window.scrollTo(0,0);if(anchor)document.getElementById(anchor)?.scrollIntoView()
 highlight()
}
function highlight(){let h=[...document.querySelectorAll('section')].filter(el=>el.getBoundingClientRect().top<140).pop()||q('section')
 document.querySelectorAll('aside a').forEach(a=>a.classList.toggle('active',a.hash.endsWith('/'+h.id)))}
function search(){
 let words=input.value.trim().toLowerCase().split(/\s+/),out=''
 for(let [id,,name,,sections] of pages)for(let [k,title,...text] of sections){
 let box=document.createElement('div');box.innerHTML=text.map(block).join(' ')
 if(words.every(w=>(name+title+box.textContent).toLowerCase().includes(w)))out+='<a href="#'+id+'/'+k+'"><small>'+name+'</small>'+title+'</a>'
 }
 q('#results').innerHTML=out||'<p>該当する項目がありません。短い言葉で検索してください。</p>'
}
q('#search').onclick=()=>{dlg.showModal();input.value='';search();input.focus()}
input.oninput=search
q('form').onsubmit=e=>{if(!e.submitter||document.activeElement===input){e.preventDefault();q('#results a')?.click()}}
document.onclick=e=>{if(e.target.closest('a')){dlg.close();document.body.classList.remove('open');if(e.target.closest('a').hash===location.hash)show()}}
document.onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();q('#search').click()}if(e.key==='Escape')document.body.classList.remove('open')}
q('#menu').onclick=()=>document.body.classList.toggle('open')
function theme(v){document.body.classList.toggle('dark',v);q('#theme').textContent=v?'☀':'☾'}
q('#theme').onclick=()=>{theme(!document.body.classList.contains('dark'));try{localStorage.vmTheme=q('#theme').textContent}catch{}}
try{theme(localStorage.vmTheme==='☀')}catch{}
window.onhashchange=show;window.onscroll=highlight;show()
