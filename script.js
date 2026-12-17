'use strict';
const $ = id => document.getElementById(id);
let zh = false;
try { zh = localStorage.getItem('wr-lang') === 'zh'; } catch {}
const tr = (en,cn) => zh ? cn : en;
const esc = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const slot = (button, text) => button.querySelector('span').textContent = text;
const expanded = button => button.getAttribute('aria-expanded') === 'true';
const setOpen = (button,value) => button.setAttribute('aria-expanded',String(value));
const headers = Array.from(document.querySelectorAll('[data-zh]'));
headers.forEach(e => e.dataset.en = e.innerHTML);

// A burst consists of radial strokes and sparks. It plays once on arrival.
function firework(color,accent){
 const rays=Array.from({length:12},(_,i)=>{
  const long=i%2===0;
  return '<g transform="rotate('+i*30+' 16 16)" stroke="'+(long?color:accent)+'">'+
   '<path d="M16 11V'+(long?4:7)+'" stroke-width="2.3"/>'+
   (long?'':'<circle cx="16" cy="3.2" r=".75"/>')+'</g>';
 }).join('');
 return '<svg viewBox="0 0 32 32" aria-hidden="true" class="burst">'+rays+
  '<path fill="'+accent+'" stroke="none" d="m16 12 1.2 2.8L20 16l-2.8 1.2L16 20l-1.2-2.8L12 16l2.8-1.2z"/></svg>';
}
const bursts=[firework('#df594e','#ed9a21'),firework('#3973bc','#e89324'),firework('#9660be','#ec7366')];
const newsLimit=10;
document.querySelector('.salute').innerHTML=bursts[0]+bursts[1]+bursts[2];
const newsObserver=new IntersectionObserver(([entry],observer)=>{
 if(entry.isIntersecting){
  entry.target.classList.add('celebrate');
  observer.disconnect();
 }
},{rootMargin:'0px 0px -80px 0px'});
newsObserver.observe($('news'));
function showNews(){
 const button=$('news-button'), all=expanded(button);
 button.hidden=updates.length<=newsLimit;
 slot(button,all?tr('Show less','收起'):tr('All news','全部动态'));
 $('news-list').innerHTML=updates.slice(0,all?updates.length:newsLimit).map(([date,en,cn,url],i)=>{
  const [y,m]=date.split('-');
  const time=zh?y+'.'+m:'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[Number(m)-1]+' '+y;
  const body=esc(tr(en,cn)).replace(/\*([^*]+)\*/g,'<strong>$1</strong>');
  return '<li><time datetime="'+date+'">'+time+'</time><span class="spark" aria-hidden="true" style="--order:'+Math.min(i,9)+'">'+bursts[i%3]+'</span><div>'+(url?'<a href="'+esc(url)+'">'+body+'</a>':body)+'</div></li>';
 }).join('');
}
const areas = [
 {key:'A',image:'signal',name:['Spiking Computing & Semantic Communication','脉冲计算与语义通信'],short:['Spiking & communication','脉冲计算与语义通信'],purpose:['Encode and transmit signals','编码与传输'],topics:['Spiking networks for audiovisual learning, video summarization and task-oriented transmission','脉冲视听学习、视频摘要、面向任务的信号传输']},
 {key:'B',image:'alignment',name:['Cross-Modal Semantic Alignment & Retrieval','跨模态语义对齐与检索'],short:['Alignment & retrieval','跨模态对齐与检索'],purpose:['Align across modalities','跨模态对齐'],topics:['Image–text matching, language–3D retrieval and cross-modal reasoning','图文匹配、文本–三维检索、跨模态推理']},
 {key:'C',image:'action',name:['Image and Video Processing & 3D Scene Modeling','图像视频处理与三维场景建模'],short:['Visual processing & 3D','视觉处理与三维建模'],purpose:['Understand and reconstruct scenes','理解与重建'],topics:['Visual restoration, video understanding, point cloud reconstruction and 3D generation','视觉复原、视频理解、点云重建、三维场景生成']}
];
const roleLabels={
 first:['First author','第一作者'],equal:['Co-first author','共同第一作者'],
 corresponding:['Corresponding author','通信作者'],other:['Co-author','合作作者']
};
function listedFirst(p) {
 return /^(Wenrui Li|李文瑞|W\. Li)[*#]*(?:,|$)/.test(p.authors);
}
function featuredPaper(p) {
 return listedFirst(p) && (venueRanks[p.venue] || []).includes('CCF-A');
}
function roles(p){
 const names=p.authors.split(/,\s*/);
 const i=names.findIndex(n=>/^(Wenrui Li|李文瑞|W\. Li)[*#]*$/.test(n));
 if(i<0) return [];
 const labels=[];
 if(names[i].includes('*'))labels.push('equal');
 else if(i===0)labels.push('first');
 if(names[i].includes('#'))labels.push('corresponding');
 return labels.length ? labels : ['other'];
}
const rankOrder = ['CCF-A','CAS1','CCF-T1','CCF-B','CAS2','CCF-T2','CCF-C','CAS3','CAS4'];
function venuePriority(paper) {
 const ranks = venueRanks[paper.venue] || [];
 return Math.min(rankOrder.length, ...ranks.map(rank => rankOrder.indexOf(rank)));
}
const roleOrder = ['first','equal','corresponding','other'];
function rolePriority(paper) {
 return Math.min(roleOrder.length, ...roles(paper).map(role => roleOrder.indexOf(role)));
}
const rankedPapers = [...papers].sort((a,b) =>
 rolePriority(a)-rolePriority(b) || venuePriority(a)-venuePriority(b) || b.year-a.year
);
function rankLabel(rank) {
 if (!rank.startsWith('CAS')) return rank;
 const zone = Number(rank.slice(3));
 return tr('CAS Zone '+zone, '中科院'+['','一','二','三','四'][zone]+'区');
}
const highlightsPerArea = 4;
const field=$('field'), role=$('author-role'), year=$('year'), query=$('query');
function addOptions(select,values){
 const selected=select.value;
 select.replaceChildren(...values.map(([value,label])=>new Option(label,value)));
 select.value=selected;
}
function showRoad(){
 addOptions(field,[['',tr('All areas','全部方向')],...areas.map(a=>[a.key,tr(...a.short)])]);
 addOptions(role,[['',tr('All roles','全部身份')],...Object.entries(roleLabels).map(([k,l])=>[k,tr(...l)])]);
 $('road').innerHTML=areas.map(a=>{
  const n=papers.filter(p=>p.area===a.key).length;
  return '<button class="stage" data-field="'+a.key+'" aria-controls="paper-list">'+
   '<img alt="" width="260" height="126" src="figures/'+a.image+'.svg">'+
   '<span class="step">'+tr(...a.purpose)+'</span><strong>'+tr(...a.name)+'</strong>'+
   '<span class="subjects">'+(zh?a.topics[1].split('、').map(v=>'<span>'+v+'</span>').join('、'):a.topics[0])+'</span><span class="explore">'+tr('View '+n+' papers','查看 '+n+' 篇论文')+'</span></button>';
 }).join('');
}
function paperCard(p) {
 const title=esc(p.title);
 const scholar='https://scholar.google.com/scholar?q='+encodeURIComponent('"'+p.title+'"');
 const pdf=p.arxiv?'https://arxiv.org/pdf/'+p.arxiv:'';
 const doi=p.doi?'https://doi.org/'+p.doi:'';
 const authors=esc(p.authors).replace(/Wenrui Li|W\. Li\b|李文瑞/g,'<strong>$&</strong>').replace(/([#*])/g,'<sup>$1</sup>');
 const thumb=p.figure ? '<button class="thumb" data-paper="'+p.id+'" aria-label="'+tr('Enlarge figure for ','放大论文插图 ')+title+'"><img loading="lazy" src="figures/'+p.figure+'.webp" alt="'+title+'"></button>':'';
 const refs=[[p.openreview,'OpenReview'],[pdf,'PDF'],[doi,'DOI'],[p.code,tr('Code','代码')],[p.project,tr('Project page','项目主页')],[!p.openreview&&!pdf&&!doi&&scholar,tr('Search on Scholar','谷歌学术检索')]];
 const links=refs.filter(r=>r[0]).map(([url,word])=>'<a href="'+esc(url)+'">'+word+'</a>').join('');
 const badge=roles(p).map(r=>'<span class="badge '+r+'">'+(r==='equal' && listedFirst(p) ? tr('Co-first (listed first)','共同第一作者（署名第一）') : tr(...roleLabels[r]))+'</span>').join('');
 const ranks = (venueRanks[p.venue] || []).map(rank => '<span class="venue-rank'+(rank==='CCF-A'?' rank-a':'')+'">'+rankLabel(rank)+'</span>').join('');
 return '<article data-field="'+p.area+'" id="'+p.ref+'"><span class="number">['+p.id+']</span><div class="citation"><div class="meta">'+
 '<span class="venue">'+esc(p.venue)+'<span class="venue-year">-'+p.year+'</span></span>'+ranks+(p.oral?' · '+tr('Oral','口头报告'):'')+badge+'</div><h4><a href="'+esc(doi||pdf||p.openreview||scholar)+'">'+
 title+'</a></h4><p>'+authors+'</p><div class="links">'+links+'</div></div>'+thumb+'</article>';
}
function showPapers(){
 const words=query.value.toLowerCase().trim().split(/\s+/);
 const active=Boolean(field.value||year.value||role.value||query.value.trim());
 const button=$('paper-button'), all=expanded(button);
 button.hidden=active || papers.every(featuredPaper) && areas.every(a=>papers.filter(p=>p.area===a.key).length<=highlightsPerArea);
 $('reset').hidden=!active;
 slot(button,all?tr('Show fewer papers','收起论文'):tr('Show all '+papers.length+' papers','查看全部 '+papers.length+' 篇'));
 const results=rankedPapers.filter(p=>{
  const info=[p.ref,p.id,p.venue+'-'+p.year,p.authors,p.title,p.year,p.oral?'oral':'',...(venueRanks[p.venue] || []).map(rankLabel)].join(' ').toLowerCase();
  return (!year.value || String(p.year)===year.value) && (!field.value||field.value===p.area) &&
   (!role.value||roles(p).includes(role.value)) && words.every(w=>info.includes(w));
 });
 let shown=0;
 const groups=areas.map(area=>{
  const matches=results.filter(p=>p.area===area.key);
  if (!matches.length) return '';
  const visible=active || all ? matches : matches.filter(featuredPaper).slice(0,highlightsPerArea);
  shown+=visible.length;
  return '<section class="paper-track" data-field="'+area.key+'" aria-labelledby="track-'+area.key+'">'+
   '<h3 class="track-title" id="track-'+area.key+'">'+tr(...area.name)+'</h3>'+
   visible.map(paperCard).join('')+'</section>';
 });
 $('count').textContent=tr(shown+' of '+papers.length+' papers','显示 '+shown+' / '+papers.length+' 篇');
 $('paper-list').innerHTML=groups.join('') || '<p class="empty">'+tr('No matches. Try another filter or reset your search.','暂无匹配结果，请更换筛选条件或重置。')+'</p>';
}
function resetFilters(key=''){
 query.value=year.value=role.value='';
 field.value=key;
 setOpen($('paper-button'),false);
 showPapers();
}
$('reset').onclick=()=>resetFilters();
$('road').onclick=e=>{
 const selected=e.target.closest('[data-field]');
 if(!selected)return;
 resetFilters(selected.dataset.field);
 $('publications').scrollIntoView();
 field.focus({preventScroll:true});
};
$('paper-button').onclick=()=>{
 const button=$('paper-button');
 setOpen(button,!expanded(button));
 showPapers();
};
role.onchange=field.onchange=showPapers;
function render(){
 document.documentElement.lang=tr('en','zh-CN');
 headers.forEach(e=>e.innerHTML=tr(e.dataset.en,e.dataset.zh));
 $('query').placeholder=tr('Title, author or venue','标题、作者、期刊或会议');
 $('year').options[0].textContent=tr('All years','全部年份');
 showNews();showRoad();showPapers();
}
$('year').add(new Option('All years',''));
Array.from(new Set(papers.map(p=>p.year))).sort((a,b)=>b-a).forEach(y=>$('year').add(new Option(y,y)));
$('year').onchange=showPapers;
$('query').oninput=showPapers;
$('news-button').onclick=()=>{
 const button=$('news-button');
 setOpen(button,!expanded(button));
 showNews();
 if($('news').getBoundingClientRect().top<70) $('news').scrollIntoView();
};
$('language').onclick=()=>{
 zh=!zh;
 try {localStorage.setItem('wr-lang',tr('en','zh'));}catch{}
 render();
};
function openDialog(el) {el.showModal();el.scrollTop=0}
$('paper-list').onclick=(ev)=>{
 const b=ev.target.closest('.thumb');
 if(!b)return;
 const img=$('figure').querySelector('img');
 img.src=b.firstChild.src;
 img.alt=$('caption').textContent=b.firstChild.alt;
 openDialog($('figure'));
};
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{
  const r=d.getBoundingClientRect();
  if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
 });
});
function menu(on){ $('nav').classList.toggle('open',on);setOpen($('menu'),on); }
$('menu').onclick=()=>menu(!expanded($('menu')));
document.addEventListener('click',e=>{if(!e.target.closest('#menu')) menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded($('menu'))){menu(false);$('menu').focus()}});
const anchors=Array.from($('nav').querySelectorAll('a'));
function highlight(){
 const last=scrollY+innerHeight>=document.documentElement.scrollHeight-3;
 const active=scrollY<=0?anchors[0]:last?anchors.at(-1):anchors.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top<155).at(-1)||anchors[0];
 anchors.forEach(a=>{if(a===active) a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',highlight,{passive:true});
render(); highlight();
const legacy={'about-me':'about','-news':'news','-publications':'publications','-publications-corresponding-authorequal-contribution':'publications','honors':'biography','-honors-and-awards':'biography','-selected-honors-and-awards':'biography','-projects':'projects','-educations':'biography','-internships':'biography'};
const target=legacy[location.hash.slice(1)];
if(target)$(target).scrollIntoView();

// A projected point grid. Render only when its bounding box changes.
function drawSurface(){
 const canvas=$('wave'),g=canvas.getContext('2d');
 const w=canvas.clientWidth,h=canvas.clientHeight;
 const scale=Math.min(devicePixelRatio||1,2.5);
 canvas.width=w*scale;canvas.height=h*scale;
 g.scale(scale,scale);
 const mobile=w<=760;
 const cols=Math.floor(w/5.2),rows=70;
 const bell=(x,center,width)=>Math.exp(-Math.pow((x-center)/width,2));
 const gradient=g.createLinearGradient(0,0,w,0);
 [[0,.4],[.15,.11],[.33,.08],[.53,.26],[.71,.65],[.9,.58],[1,.86]].forEach(([x,a])=>gradient.addColorStop(x,'rgba(45,126,221,'+a+')'));
 g.fillStyle=gradient;
 for(let row=0;row<rows;row++){
  const z=row/(rows-1);
  g.globalAlpha=(.46+.45*z)*Math.min(1,(1-z)*7);
  g.beginPath();
  for(let col=-1;col<=cols+1;col++){
   const x=(col+0.45*Math.sin(7*z)+2.6*z)/cols;
   const t=x+.16*z;
   const left=.115*bell(x,-.045+.21*z,.12+.05*z);
   const middle=.305*bell(t,.78,.135);
   const right=.68*bell(x,1.02+.06*Math.sin(z*5)-.14*z,.14+.03*z);
   const y=h*(.938+z*.39-(left+middle+right+.065*Math.sin(12*t+3*z))*(mobile ? .15 : 1));
   const r=(.93+z*.52)*(mobile ? .78 : 1);
   g.moveTo(w*x+r,y);g.arc(w*x,y,r,0,Math.PI*2);
  }
  g.fill();
 }
}
new ResizeObserver(drawSurface).observe($('about'));
