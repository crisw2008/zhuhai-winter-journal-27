const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const days=[
 {title:'从北京到珠海',photo:'palm',caption:'珠海大剧院沿岸',events:[
 ['09:30','北京首都机场 T3 起飞','乘坐中国国航 CA1905 前往珠海，计划飞行 3 小时 45 分。'],
 ['13:15','抵达珠海金湾机场','取好行李后先休息一会儿，再前往拱北的酒店。'],
 ['下午','入住锦枫和美酒店','酒店在拱北口岸、珠海高铁站附近，已预订 1/19–22 共 3 晚。到达后先休息，不赶行程。'],
 ['傍晚','吃晚饭，早点睡','第一天不排景点，到酒店休息，吃过晚饭早点睡。']]},
 {title:'澳门一日 · 不费腿路线',photo:'stpauls',caption:'澳门 · 大三巴牌坊',events:[
 ['上午','过关搭 17 路去大三巴','从拱北口岸过关，跟着巴士指引牌到关闸总站坐 17 路，新胜街站下车。车费 6 澳门元/人，可扫码支付。家人提醒：去程不坐发财车（排队久），60 岁以上可走需扶助通道，以现场指引为准。'],
 ['上午','大三巴、澳门博物馆、大炮台','先看大三巴，再进澳门博物馆，出来就是大炮台。博物馆 10:00–18:00，周一闭馆，成人 15 澳门元；家人提醒馆内电梯可能停开。大炮台旁可以看大炮、歇歇脚。'],
 ['中午','手信一条街','免费试吃。家人笔记：约 100 澳门元可买 6 盒杏仁饼，按需购买，后面还要走路。'],
 ['下午','玫瑰圣母堂、威尼斯人','走到玫瑰圣母堂后搭 26A 路去威尼斯人，约 30 分钟。到威尼斯人逛逛大运河；贡多拉船价格贵、路程短，可坐可不坐。'],
 ['傍晚','发财车回拱北口岸','从威尼斯人搭发财车回拱北口岸，上车点和班次以现场为准。']]},
 {title:'湾仔旅游码头环岛游',photo:'hzmb',caption:'港珠澳大桥',events:[
 ['白天','湾仔旅游码头环岛游','从酒店前往湾仔旅游码头，乘船环岛看澳门沿岸和海上风光。船程约 90 分钟，部分航线可远看港珠澳大桥，具体班次和航线以所购船票为准。船票实名，带好证件，建议提前 30 分钟到码头。'],
 ['余下时间','回酒店休息','下船后回拱北的酒店，余下时间自由安排。']]},
 {title:'换到情侣路边的酒店',photo:'night',caption:'珠海大剧院 · 日月贝',events:[
 ['上午','退房，换到宜尚酒店','从锦枫和美酒店退房，前往已预订的宜尚酒店（珠海情侣路日月贝大剧院店），办理入住或寄存行李。'],
 ['下午','安顿、休息','新酒店在情侣路、日月贝附近。先安顿下来，傍晚可以按体力在海边散散步。'],
 ['晚上','自由安排','晚餐和夜间活动视体力决定，不排远行程。']]},
 {title:'香港一日，长辈留在珠海',photo:'hongkong',caption:'香港 · 维多利亚港',events:[
 ['一早','三位从宜尚酒店出发','三位同行者出发去香港；具体口岸、交通和返程时间待补充。出发前带好港澳通行证和有效签注。'],
 ['当天','两位长辈留在珠海','两位长辈在宜尚酒店周边自由活动、休息和吃饭，量力而行。'],
 ['当天','香港行程待补','想去哪里、在哪里吃午饭和晚饭还没定，后续再补。']]},
 {title:'珠海渔女与情侣路',photo:'lovers',caption:'珠海海边 · 灯塔与大桥',events:[
 ['全天','珠海渔女、情侣路','不赶时间，在珠海渔女和情侣路海边慢慢走，按体力决定出门和回酒店的时间；午餐、晚餐就近安排。']]},
 {title:'留一天给海边',photo:'bay',caption:'香炉湾',events:[
 ['全天','机动慢游','继续在酒店、情侣路和珠海渔女一带慢慢逛，或留在酒店休息；具体点位和时间待补。']]},
 {title:'晚上飞回北京',photo:'view',caption:'俯瞰珠海大剧院',events:[
 ['上午','退房，安排行李','宜尚酒店 1/26 退房。白天不排远行程，具体安排待定。'],
 ['傍晚','前往珠海金湾机场','提前核对航班和航站楼，给路上和安检留足时间。'],
 ['19:30','珠海金湾机场起飞','乘坐东方航空 MU2662 回京，计划飞行 2 小时 55 分。'],
 ['22:25','抵达北京大兴机场','回程与出发时的机场不同，记得提前告诉接机的家人。']]}
];
const pad=n=>String(n).padStart(2,'0');
const weekday=i=>'二三四五六日一二'[i];
const dates=$('#dates');
function selectDate(i){
 const day=days[i], d=i+19;
 all('#dates button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
 const photo=day?.photo||'bay';
 const label=day?.caption||'珠海风光 · 香炉湾';
 $('#day').innerHTML=`<figure><img src="assets/${esc(photo)}-s.jpg" alt="${esc(label)}"><figcaption>${esc(label)}</figcaption></figure>
 <div class="itinerary"><span class="eyebrow">DAY ${pad(i+1)}　/　1 月 ${d} 日　周${weekday(i)}</span>
 <h3>${esc(day?.title||'这一天的行程待定')}</h3>
 ${day?'<ol>'+day.events.map(([time,title,note])=>`<li><time>${esc(time)}</time><div><b>${esc(title)}</b><p>${esc(note)}</p></div></li>`).join('')+'</ol>':'<p>这一天的行程尚未确定。</p>'}
 <a href="#flights">查看往返航班</a></div>`;
}
days.forEach((_,i)=>{
 const b=document.createElement('button');
 b.innerHTML=`<span>周${weekday(i)}</span><strong>${19+i}</strong>`;
 b.setAttribute('aria-label',`1 月 ${i+19} 日，周${weekday(i)}`);
 b.onclick=()=>selectDate(i);dates.appendChild(b);
});
selectDate(0);
const scenes=all('.scenes img'),dots=all('.dots button');
let frame=0;
function show(k){
 frame=(k+scenes.length)%scenes.length;
 scenes.forEach((img,n)=>{
 img.classList.toggle('current',frame===n);img.setAttribute('aria-hidden',String(n!==frame));
 dots[n].setAttribute('aria-pressed',String(n===frame));
 });
 $('.place span').textContent=['珠海大剧院 · 日月贝','珠海 · 香炉湾','珠海大剧院 · 夜色'][frame];
}
dots.forEach((dot,k)=>dot.onclick=()=>show(k));
$('#prev').onclick=()=>show(frame-1);
$('#next').onclick=()=>show(frame+1);
const toggle=$('#toggle'),bar=$('#bar'),type=$('#type');
function menu(open){
 bar.classList.toggle('open',open);
 toggle.setAttribute('aria-expanded',String(open));
 toggle.setAttribute('aria-label',open?'收起目录':'打开目录');
}
toggle.onclick=()=>menu(!bar.classList.contains('open'));
document.addEventListener('click',e=>{if(!bar.contains(e.target)||e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){menu(false);toggle.focus()}});
function size(big){
 document.documentElement.classList.toggle('large',big);
 type.setAttribute('aria-pressed',String(big));
 type.querySelector('b').textContent=big?'标准字':'大字版';
}
try{size(localStorage.getItem('zhuhai-size')==='big')}catch{}
type.onclick=()=>{const big=!document.documentElement.classList.contains('large');size(big);try{localStorage.setItem('zhuhai-size',big?'big':'standard')}catch{}};
const links=all('#menu a'),chapters=links.map(a=>$(a.hash));
function updateBar(){
 bar.classList.toggle('solid',scrollY>52);
 let active=0;
 chapters.forEach((el,i)=>{if(el.getBoundingClientRect().top<=innerHeight*.33)active=i});
 links.forEach((el,i)=>{if(i===active)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')});
}
updateBar();window.addEventListener('scroll',updateBar,{passive:true});
window.addEventListener('resize',updateBar);
