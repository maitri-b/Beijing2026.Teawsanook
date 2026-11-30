(function(){
"use strict";
var I=function(n){return "img/"+n+".jpg"};
var SV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';
var ICON={
  home:SV+'<path d="M4 6h16M4 12h16M4 18h10"/></svg>',
  bed:SV+'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/></svg>',
  arr:SV.replace('1.8','2')+'<path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  plane:SV.replace('1.8','1.7')+'<path d="M2 13l8-2-3-7h2l6 6 6-1c1 0 2 .8 2 1.5s-1 1.5-2 1.5l-6-1-6 6H7l3-7-8-2z"/></svg>',
  chk:SV+'<path d="M4 6l2 2 3-3.5M4 13l2 2 3-3.5M4 20l2 2 3-3.5M13 7h7M13 14h7M13 21h7" transform="translate(0 -2)"/></svg>',
  star:SV+'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.8 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/></svg>'
};
function pics(list,mode){
  if(!list||!list.length)return "";
  var m=mode||(list.length==1?"one":list.length==2?"two":"grid");
  return '<div class="pics '+m+'">'+list.map(function(x){return '<div class="pf"><img src="'+I(x[0])+'" alt="'+x[1]+'" loading="lazy" decoding="async"></div>'}).join("")+'</div>';
}
function chips(a){return a&&a.length?'<div class="chips">'+a.map(function(t){return "<span>"+t+"</span>"}).join("")+"</div>":""}
function item(o){
  var h='<div class="item">';
  if(o.time)h+='<span class="time">'+o.time+'</span><br>';
  h+='<h3>'+(o.tag?'<span class="tag '+(o.tagc||"")+'">'+o.tag+'</span>':"")+o.name+'</h3>';
  (o.p||[]).forEach(function(t){h+='<p>'+t+'</p>'});
  if(o.halls){h+='<ul class="halls">'+o.halls.map(function(t,i){return '<li><b>'+(i+1)+'</b>'+t+'</li>'}).join("")+'</ul>'}
  h+=chips(o.chips);
  if(o.note)h+='<div class="note">'+o.note+'</div>';
  if(o.link)h+='<a class="btn ghost small" href="'+o.link[0]+'">'+o.link[1]+' '+ICON.arr+'</a>';
  h+=pics(o.pics,o.pm);
  return h+'</div>';
}
var DAYS=[
{n:1,dow:"ศุกร์",date:"4 ธ.ค. 2569",hero:null,title:"นัดพร้อมที่สนามบิน · ออกเดินทางสู่ปักกิ่ง",toc:"นัดพร้อม 22:30 · CA 980 ออก 01:30",items:[
 {time:"22:30",name:"นัดพร้อมที่สนามบินสุวรรณภูมิ",p:["อาคารผู้โดยสารระหว่างประเทศ ชั้น 4 ประตูทางเข้าเคาน์เตอร์สายการบิน Air China (แอร์ไชน่าลิมิเต็ด) มีเจ้าหน้าที่รอต้อนรับและอำนวยความสะดวก"],note:"อย่าลืมพาสปอร์ต · ให้ยึดเวลานัดหมายตามใบเตรียมตัวฉบับนี้"},
 {time:"ก่อนออกเดินทาง",name:"เช็กอินและโหลดสัมภาระ",p:["กระเป๋าโหลดใต้ท้องเครื่องคนละ 1 ใบ น้ำหนักไม่เกิน 23 กก. ถือขึ้นเครื่องได้ไม่เกิน 5 กก. ตามโปรแกรม","พาวเวอร์แบงก์และยาประจำตัวต้องถือติดตัวขึ้นเครื่อง ดูรายละเอียดในหน้าเตรียมตัว"],link:["#/prep","ไปหน้าเตรียมตัวก่อนเดินทาง"]},
 {time:"01:30 · เช้ามืดวันที่ 5 ธ.ค.",name:"ออกเดินทางสู่กรุงปักกิ่ง",p:["สายการบิน Air China เที่ยวบิน CA 980 ใช้เวลาบินประมาณ 4 ชั่วโมง 40 นาที"],chips:["CA 980","BKK → PEK"]}
]},
{n:2,dow:"เสาร์",date:"5 ธ.ค. 2569",hero:"pg03_37",title:"พระราชวังต้องห้าม · หอฟ้าเทียนถาน · ซานลี่ถุน",toc:"ถึงปักกิ่ง 07:10 · เป็ดปักกิ่ง · พักปักกิ่ง",items:[
 {time:"07:10",name:"ถึงสนามบินปักกิ่ง",p:["ผ่านพิธีการตรวจคนเข้าเมืองและศุลกากร รับสัมภาระ เวลาที่จีนเร็วกว่าไทย 1 ชั่วโมง ปรับนาฬิกาให้ตรงกับเวลาท้องถิ่น"],tag:"อาหารเช้า",tagc:"meal",chips:["เช้า: แฮมเบอร์เกอร์ (ตามตารางโปรแกรม)"],note:"พยากรณ์ 5 ธ.ค. (weather.com): สูงสุด 6° ต่ำสุด 3° มีโอกาสฝน 57% ช่วงเช้า เตรียมร่มและโอเวอร์โค้ท ดูหน้าเตรียมตัว"},
 {name:"พระราชวังต้องห้าม (กู้กง)",p:["ตั้งอยู่ทางทิศเหนือของจัตุรัสเทียนอันเหมิน สร้างสมัยจักรพรรดิหย่งเล่อแห่งราชวงศ์หมิง เป็นสิ่งก่อสร้างด้วยไม้โบราณที่ใหญ่ที่สุดในโลก ขึ้นทะเบียนมรดกโลกจากยูเนสโก ปี ค.ศ. 1987","พื้นที่กว่า 720,000 ตร.ม. อาคารกว่า 800 หลัง 9,999 ห้อง และพระที่นั่ง 75 องค์ ใช้เวลาสร้างประมาณ 14 ปี (ค.ศ. 1406 – 1420)","รวมรถบัส 2 ชั้นสำหรับชมเมือง และหูฟังนำชมภายในพระราชวัง"],pics:[["pg03_37","พระราชวังต้องห้าม ปักกิ่ง"]],pm:"wide",note:"พระราชวังต้องห้ามปิดวันจันทร์ · หากจองคิวเข้าชมวันที่กำหนดไม่ได้ จะสลับรายการไปเป็นวันอื่น และหากจองไม่ได้เลยจะปรับเป็นการเข้าชม “คฤหาสน์เจ้าชายกง” แทน (ตามหมายเหตุในโปรแกรม)"},
 {name:"อาหารกลางวัน",tag:"อาหาร",tagc:"meal",p:["รับประทานอาหารกลางวัน ณ ภัตตาคาร"]},
 {name:"หอฟ้าเทียนถาน (Temple of Heaven)",p:["วิหารศักดิ์สิทธิ์ตั้งแต่สมัยราชวงศ์หมิง (ค.ศ. 1420) สถานที่ที่จักรพรรดิจีนมาขอพรเทพสวรรค์ เป็นสัญลักษณ์การเชื่อมโยงระหว่างโลกมนุษย์กับสวรรค์","ชม Hall of Prayer for Good Harvests วิหารเรือนกลมสูง หลังคากระเบื้องสีฟ้า สร้างด้วยเสาไม้ 28 ต้นโดยไม่ใช้ตะปู และ Circle of Heaven ลานโล่งกว้าง","ขึ้นทะเบียนมรดกโลก UNESCO ปี ค.ศ. 1998"]},
 {name:"ย่านซานลี่ถุน (Sanlitun)",p:["ย่านแฟชั่นและช้อปปิ้งชื่อดังที่สะท้อนวิถีชีวิตปักกิ่งสมัยใหม่ เต็มไปด้วยห้างดีไซน์ล้ำ แบรนด์เนม ร้านดีไซเนอร์ คาเฟ่สไตล์ และร้านอาหารนานาชาติ","เดินเล่นชมสถาปัตยกรรมร่วมสมัย ถ่ายรูป เลือกซื้อแฟชั่น เครื่องสำอาง ของฝาก หรือนั่งดื่มกาแฟชมบรรยากาศเมือง"],pics:[["pg04_49","ย่านซานลี่ถุน ปักกิ่ง"]],pm:"one"},
 {name:"อาหารเย็น · เป็ดปักกิ่ง",tag:"อาหาร",tagc:"meal",p:["รับประทานอาหารเย็น ณ ภัตตาคาร (เป็ดปักกิ่ง)","จากนั้นเข้าที่พัก Holiday Inn Beijing Daxing Movie Park by IHG"],link:["#/hotel","ดูข้อมูลที่พัก"]}
]},
{n:3,dow:"อาทิตย์",date:"6 ธ.ค. 2569",hero:"pg06_56",title:"Universal Beijing Resort เต็มวัน",toc:"Harry Potter · Kung Fu Panda · Transformers",items:[
 {name:"อาหารเช้าที่โรงแรม",tag:"อาหารเช้า",tagc:"meal",p:["รับประทานอาหารเช้า ณ ห้องอาหารโรงแรม จากนั้นเดินทางสู่ Universal Beijing Resort"]},
 {time:"เต็มวัน",name:"Universal Beijing Resort",p:["The Wizarding World of Harry Potter: ก้าวเข้าสู่หมู่บ้านฮอกส์มี้ดที่ปกคลุมด้วยหิมะ จิบ Butterbeer และเข้าปราสาทฮอกวอตส์","Kung Fu Panda Land of Awesomeness: โซนพิเศษที่มีเฉพาะที่ปักกิ่ง ธีมพาร์คในร่มกลิ่นอายจีนร่วมสมัย โคมไฟและสถาปัตยกรรมสวยงาม","Transformers: Metrobase: Decepticoaster รถไฟเหาะที่เร็วและแรงที่สุดในพาร์ค","WaterWorld: โชว์สตันท์ระดับโลก เอฟเฟกต์ระเบิดและลูกไฟ (ถ้านั่งโซนหน้าอาจเปียกนิดหน่อย)","CityWalk Beijing: แหล่งรวมร้านอาหารและของที่ระลึก มีร้านช็อกโกแลตดังและ Toothsome Chocolate Emporium ดีไซน์สไตล์ Steampunk เผื่อเวลาเดินเล่นก่อนเข้าหรือหลังออกจากพาร์ค"],pics:[["pg06_57","กิจกรรมใน Universal Beijing Resort"]],pm:"one",link:["#/express","ข้อมูลบัตร Express Pass"]},
 {name:"อิสระอาหารกลางวันและเย็น",tag:"อิสระ",tagc:"opt",p:["เพื่อความสะดวกในการท่องเที่ยว จากนั้นพักที่ Holiday Inn Beijing Daxing Movie Park by IHG"]}
]},
{n:4,dow:"จันทร์",date:"7 ธ.ค. 2569",hero:"pg07_69",title:"กำแพงเมืองจีน · พระราชวังฤดูร้อน · เดินทางกลับ",toc:"จูหยงกวน · สุกี้มองโกล · CA 979 ออก 20:00",items:[
 {name:"อาหารเช้าที่โรงแรม",tag:"อาหารเช้า",tagc:"meal",p:["รับประทานอาหารเช้า ณ ห้องอาหารโรงแรม"]},
 {name:"กำแพงเมืองจีน ด่านจูหยงกวน (Juyongguan)",p:["หนึ่งในด่านสำคัญและมีชื่อเสียงที่สุดของกำแพงเมืองจีน ได้ชื่อว่า “ประตูสู่ปักกิ่ง” เพราะตำแหน่งเชิงยุทธศาสตร์ท่ามกลางขุนเขา","ขึ้นเดินบนกำแพงหินที่ทอดคดเคี้ยวตามสันเขา มีหอคอยโบราณเรียงราย เป็นช่วงที่เดินเที่ยวได้สะดวก เหมาะกับนักท่องเที่ยวทุกวัย ขึ้นไปชมวิวมุมสูงและถ่ายภาพได้","ขึ้นทะเบียนมรดกโลกจากยูเนสโก"],pics:[["pg07_69","กำแพงเมืองจีน ด่านจูหยงกวน"],["pg07_70","วิวกำแพงเมืองจีน"]],pm:"two",note:"พยากรณ์ 7 ธ.ค. (weather.com): สูงสุด 4° ต่ำสุด -4° หนาวที่สุดของทริป บนกำแพงจะหนาวและลมแรงกว่าตัวเมือง เตรียมลองจอน โอเวอร์โค้ท หมวก ที่ปิดหู และถุงมือ ดูหน้าเตรียมตัว"},
 {name:"อาหารกลางวัน · สุกี้มองโกล",tag:"อาหาร",tagc:"meal",p:["รับประทานอาหารกลางวัน ณ ภัตตาคาร (สุกี้มองโกล)"]},
 {name:"พระราชวังฤดูร้อน (Yi He Yuan)",p:["สวนจักรพรรดิที่งดงามที่สุดของจีน ทางตะวันตกของปักกิ่ง ห่างจากใจกลางเมือง 15 กม. สร้างสมัยราชวงศ์ชิง","ได้แรงบันดาลใจจากทะเลสาบตะวันตกของหางโจว สามในสี่ส่วนเป็นน้ำ มีเนินอายุยืนและทะเลสาบคุนหมิง เดินเล่นชมสถาปัตยกรรมโบราณ สะพาน ศาลา ได้รับการยกย่องเป็น “พิพิธภัณฑ์สวนหลวง” และเป็นมรดกโลก UNESCO"],pics:[["pg08_74","พระราชวังฤดูร้อน ปักกิ่ง"]],pm:"one"},
 {time:"17:00",name:"เดินทางไปสนามบินปักกิ่ง",p:["เช็กอินที่สนามบิน อาหารเย็นอิสระที่สนามบิน"],tag:"อิสระ",tagc:"opt"},
 {time:"20:00",name:"ออกเดินทางกลับกรุงเทพฯ",p:["Air China เที่ยวบิน CA 979 ใช้เวลาบินประมาณ 5 ชั่วโมง 10 นาที ถึงสุวรรณภูมิ 00:10 น. (เช้ามืดวันที่ 8 ธ.ค.)"],chips:["CA 979","PEK → BKK"]}
]}
];
var TITLE="ปักกิ่ง 4 วัน 2 คืน";
var ORDER=["home","trip","day1","day2","day3","day4","hotel","prep","express","end"];
var NAMES={home:"สารบัญ",trip:"ข้อมูลทริป",day1:"4 ธ.ค.",day2:"5 ธ.ค.",day3:"6 ธ.ค.",day4:"7 ธ.ค.",hotel:"ที่พัก",prep:"เตรียมตัว",express:"Express Pass",end:"ติดต่อทีมงาน"};
function pn(id){
  var i=ORDER.indexOf(id),p=ORDER[i-1],n=ORDER[i+1],h='<div class="wrap pn">';
  if(p)h+='<a class="btn ghost" href="#/'+p+'"><span><small>ก่อนหน้า</small>'+NAMES[p]+'</span></a>';
  if(n)h+='<a class="btn" href="#/'+n+'"><span><small>ถัดไป</small>'+NAMES[n]+'</span>'+ICON.arr+'</a>';
  return h+"</div>";
}
function dayPage(d){
  var h='<section class="hero'+(d.hero?'':' plain')+'">'+(d.hero?'<img src="'+I(d.hero)+'" alt="">':'')+'<div class="wrap"><div class="dn"><small>DAY</small>0'+d.n+'</div><h1>'+d.title.split(' · ').map(function(t){return t.length<24?'<span class="nw">'+t+'</span>':t}).join(' · ')+'</h1><div class="dt">'+d.dow+' · '+d.date+'</div></div></section>';
  h+='<div class="wrap tl">'+d.items.map(item).join("")+'</div>'+pn("day"+d.n);
  return h;
}
function home(){
  var h='<section class="cover"><img class="bg" src="'+I("pg01_14")+'" alt=""><div class="cover-top"><div class="wrap"><span class="kick">4 – 7 DEC 2026</span><span class="kick">ทริปคุณนิติพันธุ์และเพื่อนๆ</span></div></div>';
  h+='<div class="wrap"><div class="kick">BEIJING · 4 DAYS 2 NIGHTS</div><h1>ปักกิ่ง <em>4 วัน 2 คืน</em><br>กำแพงเมืองจีน · Universal</h1><p class="sub">พระราชวังต้องห้าม หอฟ้าเทียนถาน ซานลี่ถุน Universal Beijing Resort กำแพงเมืองจีนด่านจูหยงกวน และพระราชวังฤดูร้อน</p>';
  h+='<div class="facts"><span>4 – 7 ธ.ค. 2569</span><span>กรุงเทพฯ ⇄ ปักกิ่ง</span><span>Air China</span></div><a class="btn" href="#/trip">เริ่มดูข้อมูลทริป '+ICON.arr+'</a></div></section>';
  h+='<section class="toc"><div class="wrap"><div class="sec-k">Itinerary</div><h2 class="big">สารบัญการเดินทาง</h2><ul>';
  h+='<li><a href="#/trip"><span class="no"><small>INFO</small>00</span><span class="t">ข้อมูลทริปและเที่ยวบิน</span><span class="d">นัดพร้อม 22:30 · CA 980 / CA 979 · ผู้ประสานงาน</span><span class="ar">'+ICON.arr+'</span></a></li>';
  DAYS.forEach(function(d){h+='<li><a href="#/day'+d.n+'"><span class="no"><small>'+d.dow+' '+d.date.split(" ")[0]+'</small>0'+d.n+'</span><span class="t">'+d.title+'</span><span class="d">'+d.toc+'</span><span class="ar">'+ICON.arr+'</span></a></li>'});
  h+='<li><a href="#/hotel"><span class="no"><small>STAY</small>'+ICON.bed.replace("<svg","<svg style=\"width:30px;height:30px\"")+'</span><span class="t">Holiday Inn Beijing Daxing Movie Park</span><span class="d">ที่พัก 2 คืน · 5 และ 6 ธ.ค.</span><span class="ar">'+ICON.arr+'</span></a></li>';
  h+='<li><a href="#/prep"><span class="no"><small>PREP</small>'+ICON.chk.replace("<svg","<svg style=\"width:30px;height:30px\"")+'</span><span class="t">เตรียมตัวก่อนเดินทาง</span><span class="d">เช็กลิสต์ · เด็กเดินทางออกนอกประเทศ · ของห้ามเข้าจีน · อากาศ · เงิน · ซิม</span><span class="ar">'+ICON.arr+'</span></a></li>';
  h+='<li><a href="#/express"><span class="no"><small>RIDES</small>'+ICON.star.replace("<svg","<svg style=\"width:30px;height:30px\"")+'</span><span class="t">Universal Express Pass</span><span class="d">วิธีใช้บัตรและรายการเครื่องเล่น</span><span class="ar">'+ICON.arr+'</span></a></li>';
  h+='</ul></div></section>';
  return h;
}
function trip(){
  var h='<div class="wrap block"><div class="sec-k">Trip info</div><h2 class="big">ข้อมูลทริป</h2>';
  h+='<div class="cardl"><div class="fn">เที่ยวบินขาไป · CA 980</div><div class="flight"><div><b>01:30</b><span>สุวรรณภูมิ (BKK)<br>5 ธ.ค.</span></div><div class="mid">'+ICON.plane+'</div><div><b>07:10</b><span>สนามบินปักกิ่ง (PEK)<br>5 ธ.ค. เวลาจีน</span></div></div><p style="margin-top:12px;font-size:14.5px">นัดพร้อม <b style="font-weight:600">22:30 น. วันศุกร์ที่ 4 ธ.ค.</b> ที่สนามบินสุวรรณภูมิ อาคารผู้โดยสารระหว่างประเทศ ชั้น 4 ประตูทางเข้าเคาน์เตอร์ Air China (แอร์ไชน่าลิมิเต็ด)</p></div>';
  h+='<div class="cardl"><div class="fn">เที่ยวบินขากลับ · CA 979</div><div class="flight"><div><b>20:00</b><span>สนามบินปักกิ่ง (PEK)<br>7 ธ.ค.</span></div><div class="mid">'+ICON.plane+'</div><div><b>00:10</b><span>สุวรรณภูมิ (BKK)<br>8 ธ.ค.</span></div></div></div>';
  h+='<div class="cardl"><h3>ในโปรแกรมนี้รวม</h3><ul><li>ตั๋วเครื่องบิน กรุงเทพฯ – ปักกิ่ง – กรุงเทพฯ พร้อมภาษีสนามบินตามรายการ</li><li>ค่าพาหนะ อาหารและเครื่องดื่มตามรายการ ค่าเข้าชมสถานที่ตามรายการ</li><li>สัมภาระโหลด 1 ชิ้น ไม่เกิน 23 กก. และถือขึ้นเครื่องไม่เกิน 5 กก.</li><li>ประกันอุบัติเหตุระหว่างเดินทาง วงเงินท่านละ 3,000,000 บาท ค่ารักษาพยาบาลจากอุบัติเหตุ 500,000 บาท ตามเงื่อนไขกรมธรรม์</li><li>ทิปมัคคุเทศก์ท้องถิ่นและพนักงานขับรถ</li></ul></div>';
  h+='<div class="cardl"><h3>ไม่รวม</h3><ul><li>ค่าใช้จ่ายส่วนตัว เช่น โทรศัพท์ อาหารและเครื่องดื่มนอกรายการ</li><li>ค่าน้ำหนักสัมภาระส่วนที่เกินที่สายการบินกำหนด</li><li>ทิปหัวหน้าทัวร์ ตามความพึงพอใจ</li></ul></div>';
  h+='<div class="cardl"><h3>ผู้ประสานงานและหัวหน้าทัวร์</h3><div class="ct"><div><span>ผู้ประสานงานการเดินทาง</span><b>โบ</b></div><a class="btn" href="tel:0816393791">081 639 3791</a></div><div class="ct"><div><span>หัวหน้าทัวร์</span><b>ไมค์</b></div><a class="btn" href="tel:0839048686">083 904 8686</a></div></div>';
  h+='<div class="note">รายการทัวร์อาจเปลี่ยนแปลงได้ตามสภาพอากาศ การจราจร สายการบิน หรือสถานการณ์ โดยจะคำนึงถึงประโยชน์ของผู้เดินทางเป็นหลัก · รถนำเที่ยวให้บริการได้วันละ 10 ชั่วโมงตามกฎหมาย</div></div>';
  return h+pn("trip");
}
function hotel(){
  var h='<section class="hero"><img src="'+I("pg10_82")+'" alt=""><div class="wrap"><div class="dn"><small>STAY</small>2<small style="display:inline;margin-left:8px;color:#fff">คืน</small></div><h1>Holiday Inn Beijing Daxing Movie Park by IHG</h1><div class="dt">โรงแรม 4 ดาว · ปักกิ่ง</div></div></section>';
  h+='<div class="wrap block"><div class="cardl"><h3>ข้อมูลที่พัก</h3><ul><li>พักคืนวันที่ 5 และ 6 ธ.ค. (อาหารเช้าที่ห้องอาหารโรงแรมวันที่ 6 และ 7 ธ.ค.)</li><li>ห้องพักมาตรฐาน 2 ท่านต่อ 1 ห้องคู่</li><li>โรงแรมระดับ 4 ดาว ตามโปรแกรมระบุ “หรือเทียบเท่า”</li><li>ที่อยู่: EAST, 2 Beixing Rd, Beijing, จีน 100162</li><li>โทรศัพท์: +86 10 6029 9777</li></ul></div>';
  h+='<div class="cardl"><h3>ควรรู้เกี่ยวกับห้องพัก</h3><ul><li>บริษัทขอห้อง Non-Smoking ทุกครั้ง แต่ที่จีนยังพบกลิ่นบุหรี่ได้ หากพบ แจ้งไกด์ท้องถิ่นเพื่อเปลี่ยนห้อง</li><li>มินิบาร์ราคาสูง ซื้อของจากข้างนอกมารับประทานในห้องได้</li><li>ระวังการใช้โทรศัพท์ในห้องและช่องทีวีแบบเสียเงิน จะต้องชำระเองตอนเช็กเอาต์</li><li>ไกด์ท้องถิ่นช่วยอธิบายการใช้ทีวี แอร์ เครื่องทำน้ำอุ่น และประสานงานเมื่อมีปัญหาได้</li></ul></div>';
  h+='<div class="stack"><img src="'+I("pg10_81")+'" alt="Holiday Inn Beijing Daxing Movie Park" loading="lazy" decoding="async"><img src="'+I("pg10_82")+'" alt="ล็อบบี้และห้องพัก" loading="lazy" decoding="async"><img src="'+I("pg10_83")+'" alt="ห้องอาหารเช้า" loading="lazy" decoding="async"></div></div>';
  return h+pn("hotel");
}
var CHECK=[
 ["พาสปอร์ต (ตัวจริง) ตรวจวันหมดอายุให้เรียบร้อย","pp"],
 ["ปลั๊กแปลงอเนกประสงค์ (Universal Travel Adapter)","ad"],
 ["ชุดชั้นในกันหนาว (ลองจอน/ฮีทเทค) ทั้งท่อนบนและท่อนล่าง","lj"],
 ["เสื้อโอเวอร์โค้ท หรือแจ็คเก็ตเนื้อหนากันลม (ดาวน์/บุขน) และเสื้อไหมพรมหรือฟลีซสวมชั้นกลาง","cl"],
 ["หมวกไหมพรมหรือที่ปิดหู ผ้าพันคอ และถุงมือ (ถ้ามีแบบสัมผัสจอมือถือได้ จะสะดวก)","hg"],
 ["ถุงเท้าหนา (เตรียมเผื่อสลับ) และรองเท้าหุ้มข้อกันลื่น","sk"],
 ["รองเท้าที่ใส่สบายและเคยใส่เดินแล้ว (ไม่ใช่คู่ใหม่)","sh"],
 ["ร่มพับ (บางวันอาจมีฝน)","um"],
 ["ยาประจำตัว พร้อมฉลากยา ใส่กระเป๋าถือขึ้นเครื่อง","md"],
 ["เด็กอายุต่ำกว่า 18 ปี: สูติบัตร (ตัวจริง สำเนา หรือภาพถ่ายในมือถือ) และหนังสือยินยอมที่ออกโดยอำเภอ/สำนักงานเขต หากพ่อแม่ไม่ได้ไปด้วยกันทั้งคู่","kd"],
 ["ไม่พกเนื้อสัตว์ ผัก ผลไม้สด หรือของสดอื่นๆ เข้าจีน","fd"],
 ["พาวเวอร์แบงก์ (ไม่เกิน 20,000 mAh มีสัญลักษณ์ CCC ไม่เกิน 2 ก้อน) ถือขึ้นเครื่อง","pb"],
 ["ของเหลวบนเครื่อง ขวดละไม่เกิน 100 มล. ใส่ถุงใสแยก","lq"],
 ["เมมโมรี่การ์ดหรือพื้นที่เก็บไฟล์ให้เพียงพอสำหรับถ่ายรูป","mm"],
 ["ซิมหรือแพ็กเกจโรมมิ่งสำหรับใช้อินเทอร์เน็ตที่จีน","sm"],
 ["เงินหยวน บัตรเครดิต หรือบัตรทราเวลการ์ด · ติดตั้ง TrueMoney","mn"]
];
function prep(){
  var h='<div class="wrap block"><div class="sec-k">Before you go</div><h2 class="big">เตรียมตัวก่อนเดินทาง</h2>';
  h+='<div class="cardl"><h3>เช็กลิสต์ก่อนออกจากบ้าน</h3><p style="font-size:13.5px;color:var(--mute);margin-top:2px">แตะเพื่อติ๊ก ระบบจำให้ในเครื่องของท่าน</p><ul class="cl">'+CHECK.map(function(c){return '<li><label><input type="checkbox" data-k="'+c[1]+'"><span>'+c[0]+'</span></label></li>'}).join("")+'</ul></div>';
  h+='<div class="cardl" id="kids"><h3>เด็กและเยาวชนที่เดินทางออกนอกประเทศ</h3><p style="font-size:13.5px;color:var(--mute)">กฎใหม่ของด่านตรวจคนเข้าเมือง ใช้กับเด็กสัญชาติไทยอายุต่ำกว่า 18 ปีบริบูรณ์ ทุกเส้นทางที่ออกจากประเทศไทย</p><p style="margin-top:10px"><b style="font-weight:600">ต้องมีทุกกรณี</b></p><ul><li>หนังสือเดินทางของเด็กที่ยังไม่หมดอายุ</li><li>สูติบัตรของเด็ก ใช้ได้ทั้งฉบับจริง สำเนา หรือภาพถ่ายอิเล็กทรอนิกส์ในมือถือ</li></ul><p style="margin-top:10px"><b style="font-weight:600">เพิ่มตามกรณี</b></p><ul><li><b style="font-weight:600">เดินทางกับพ่อและแม่ทั้งสองคน:</b> หนังสือเดินทางและสูติบัตรก็เพียงพอ</li><li><b style="font-weight:600">เดินทางกับพ่อหรือแม่เพียงคนเดียว:</b> ต้องมีหนังสือยินยอมจากอีกฝ่าย ที่ออกโดยหน่วยงานรัฐ และถ้าพ่อแม่ไม่ได้จดทะเบียนสมรสหรือหย่าร้างแล้ว ต้องมีเอกสารแสดงอำนาจปกครองบุตรเพิ่ม</li><li><b style="font-weight:600">เดินทางกับผู้แทนโดยชอบธรรมที่ศาลแต่งตั้ง:</b> ต้องมีสำเนาคำสั่งศาลแต่งตั้ง</li><li><b style="font-weight:600">เดินทางกับบุคคลอื่น</b> (ปู่ย่าตายาย ญาติ เพื่อน หรือหัวหน้าทัวร์): ต้องมีหนังสือยินยอมจากทั้งพ่อและแม่ (หรือผู้แทนโดยชอบธรรม) ที่ออกโดยหน่วยงานรัฐ</li></ul><p style="margin-top:10px"><b style="font-weight:600">หนังสือยินยอม</b> ต้องทำต่อหน้าเจ้าหน้าที่ที่สำนักงานเขต ที่ว่าการอำเภอ หรือสถานทูต และมีอายุไม่เกิน 60 วัน ไม่ใช่กระดาษที่ผู้ปกครองเขียนเอง ควรไปทำล่วงหน้า ไม่รอวันสุดท้าย และนำเอกสารไปด้วย เช่น บัตรประชาชนหรือพาสปอร์ตของผู้ให้ความยินยอม สูติบัตรของเด็ก</p></div>';
  h+='<div class="note">ข้อมูลอ้างอิงจากประกาศของด่านตรวจคนเข้าเมืองท่าอากาศยานสุวรรณภูมิ (3 ส.ค. 2569) และการแถลงของสำนักงานตรวจคนเข้าเมือง (4 พ.ย. 2569) ตามที่สื่อรายงาน ข้อกำหนดอาจปรับเปลี่ยน ก่อนเดินทางควรสอบถามที่อำเภอ/สำนักงานเขต หรือทีมงานเที่ยวสนุก เพื่อยืนยันเอกสารของแต่ละครอบครัว</div>';
  h+='<div class="cardl"><h3>ห้ามนำเนื้อสัตว์ ผัก และผลไม้สดเข้าประเทศจีน</h3><p>ศุลกากรจีนห้ามพกหรือฝากส่งเข้าประเทศ ทั้งในกระเป๋าถือและกระเป๋าโหลด ตามบัญชีสิ่งของที่ห้ามนำเข้า (ประกาศกระทรวงเกษตรและกิจการชนบท กับกรมศุลกากรจีน ฉบับที่ 470 ปี 2021)</p><ul><li><b style="font-weight:600">เนื้อสัตว์ทุกชนิด</b> ทั้งดิบและสุก รวมเครื่องใน และผลิตภัณฑ์จากเนื้อสัตว์ เช่น หมูหยอง กุนเชียง เนื้อแห้ง</li><li><b style="font-weight:600">ผักและผลไม้สด</b></li><li>ดอกไม้สด เมล็ดพันธุ์ ต้นกล้า และพืชที่ขยายพันธุ์ได้</li><li>สัตว์มีชีวิต</li><li>นมสด เนย และผลิตภัณฑ์จากสัตว์บางอย่าง ต้องผ่านการอนุมัติตรวจกักกันก่อน (นมผงไม่อยู่ในรายการห้ามนี้)</li></ul><p style="margin-top:10px">ถ้าไม่แน่ใจว่าสิ่งของในกระเป๋าเข้าข่ายหรือไม่ ให้เลี่ยงไม่พกมา หรือเดินช่องสีแดง (Goods to Declare) และแจ้งเจ้าหน้าที่ศุลกากรเมื่อถึงปักกิ่ง อย่าเดินช่องเขียวแล้วปกปิด</p><p style="margin-top:10px">เผื่ออาหารระหว่างทางให้เลือกขนมหรืออาหารที่บรรจุซองมีฉลากชัดเจน และรับประทานหมดก่อนถึงด่านศุลกากร</p></div>';
  h+='<div class="note">แหล่งข้อมูล: เว็บไซต์ศุลกากรฉงชิ่ง (รายการสิ่งของต้องห้ามนำเข้า) และคำถามที่พบบ่อยของรัฐบาลนครเซี่ยงไฮ้ อ้างอิงประกาศฉบับที่ 470 ตรวจเมื่อ พ.ย. 2569 ระเบียบอาจเปลี่ยนแปลง</div>';
  h+='<div class="sec-k" style="margin-top:30px">Weather</div><h2 class="big" style="font-size:24px;margin-bottom:6px">พยากรณ์อากาศปักกิ่งรายวัน</h2><p style="font-size:13.5px;color:var(--mute);margin-bottom:14px">จาก weather.com (พยากรณ์ ณ วันที่ 30 พ.ย. 2569) อุณหภูมิแปลงจาก °F เป็น °C ปัดเป็นจำนวนเต็ม ใช้ตัวเลขของตัวเมืองปักกิ่ง</p>';
  [["5 ธ.ค.","เสาร์","ถึงปักกิ่ง · พระราชวังต้องห้าม · หอฟ้าเทียนถาน","6","3","57%","ฝนช่วงเช้า","อากาศเย็นและชื้น เดินกลางแจ้งนาน","ลมเหนือ ประมาณ 13 กม./ชม.",["สวมลองจอนหรือฮีทเทคตั้งแต่ขึ้นเครื่อง ถึงปักกิ่งตอนเช้าอากาศเย็นจัดเมื่อเทียบกับกรุงเทพฯ ควรเก็บโอเวอร์โค้ทไว้ในกระเป๋าถือและใส่ก่อนออกจากอาคารสนามบิน","เตรียมร่มพับหรือเสื้อกันฝนบางๆ (พระราชวังต้องห้ามเดินกลางแจ้งเกือบทั้งหมด)","รองเท้ากันน้ำหรือกันลื่น ถุงเท้าหนา เพราะพื้นหินเปียกจะลื่นและเย็นเท้า"]],
   ["6 ธ.ค.","อาทิตย์","Universal Beijing Resort เต็มวัน","5","-1","24%","เมฆมาก","เช้าเย็นจัดถึงจุดเยือกแข็ง ยืนต่อคิวกลางแจ้งนาน","ลมเหนือค่อนตะวันออก ประมาณ 13 กม./ชม.",["สวมลองจอนและกางเกงหนา ใส่เสื้อ 3 ชั้น (ชั้นใน ไหมพรม/ฟลีซ โอเวอร์โค้ท) ให้ถอดเพิ่มลดได้เมื่อเข้าอาคาร","ถุงมือ หมวกไหมพรมหรือที่ปิดหู ผ้าพันคอ ที่คิวนานๆ มือ หู และเท้าจะเย็นก่อนส่วนอื่น","แผ่นแปะให้ความอบอุ่น เป็นตัวช่วยสำหรับท่านที่ขี้หนาวหรือเด็ก","ชมโชว์ WaterWorld ถ้าเลือกที่นั่งโซนหน้าจะเปียกได้ ในอากาศแบบนี้ควรเลือกโซนหลังหรือเตรียมเสื้อกันฝนแบบคลุม"]],
   ["7 ธ.ค.","จันทร์","กำแพงเมืองจีน · พระราชวังฤดูร้อน · บินกลับ","4","-4","24%","เมฆมาก","หนาวที่สุดของทริป ลมแรงขึ้นเล็กน้อย","ลมเหนือค่อนตะวันตก ประมาณ 14 กม./ชม.",["เตรียมเต็มรูปแบบ: ลองจอนบนและล่าง เสื้อไหมพรมหรือฟลีซ โอเวอร์โค้ทหรือดาวน์เนื้อหนา ผ้าพันคอ หมวก ที่ปิดหู และถุงมือ","กำแพงเมืองจีนด่านจูหยงกวนอยู่ทางเหนือของตัวเมืองและอยู่บนที่สูง ปกติจะหนาวและลมแรงกว่าตัวเมือง (ข้อนี้เป็นคำแนะนำทั่วไป ไม่ได้มาจากตัวเลขของ weather.com) จึงควรสวมให้หนากว่าตัวเลขข้างบน","บันไดและทางเดินบนกำแพงอาจลื่น ใส่รองเท้ากันลื่นและเดินช้าๆ","พระราชวังฤดูร้อนมีทะเลสาบกว้าง ลมริมน้ำจะเย็นกว่าที่อื่น เก็บผ้าพันคอและถุงมือไว้ใช้ตลอดวัน"]]].forEach(function(d){
    h+='<div class="cardl wx"><div class="wx-h"><div><b>'+d[0]+'</b><span>'+d[1]+'</span></div><i>'+d[2]+'</i></div><div class="wx-t"><div><small>สูงสุด</small><b>'+d[3]+'°</b></div><div><small>ต่ำสุด</small><b>'+d[4]+'°</b></div><div><small>โอกาสฝน</small><b>'+d[5]+'</b></div></div><p style="font-size:14px;color:var(--mute);margin-top:8px">'+d[6]+' · '+d[7]+' · '+d[8]+'</p><ul>'+d[9].map(function(t){return '<li>'+t+'</li>'}).join("")+'</ul></div>'});
  h+='<div class="cardl"><h3>สวมใส่เป็นชั้นๆ (Layering)</h3><ul><li><b style="font-weight:600">ชั้นใน:</b> ลองจอนหรือเสื้อฮีทเทค ท่อนบนและล่าง</li><li><b style="font-weight:600">ชั้นกลาง:</b> เสื้อไหมพรม หรือฟลีซ ให้ความอุ่น</li><li><b style="font-weight:600">ชั้นนอก:</b> โอเวอร์โค้ท หรือแจ็คเก็ตดาวน์ ที่กันลมได้</li><li>อาคารและรถมีฮีตเตอร์ร้อน สวมแบบถอดออกได้เป็นชั้นๆ ดีกว่าสวมตัวหนาตัวเดียว เหงื่อออกแล้วเย็นเร็ว</li><li>ผิวและริมฝีปากจะแห้งมาก เตรียมครีมทาผิวและลิปมัน</li><li>เด็กและผู้สูงอายุ เพิ่มลองจอน ถุงเท้า และหมวกอีกชั้น</li></ul></div>';
  h+='<div class="note">พยากรณ์ล่วงหน้าเปลี่ยนได้ เพบ (ผู้ช่วยพี่ไมตี้) จะตรวจซ้ำก่อนเดินทางและอัปเดตหน้านี้ ตรวจเองได้ที่ weather.com ค้นหา Beijing เอกสารเตรียมตัวฉบับเดิมเขียนช่วง 0 ถึง -10 องศา ซึ่งเป็นค่าโดยประมาณของเดือนธันวาคม</div>';
  h+='<div class="cardl"><h3>ภาษาและเวลา</h3><ul><li>ภาษาที่ใช้คือภาษาจีนกลาง ไกด์ท้องถิ่นยินดีช่วยเหลือเมื่อจำเป็น</li><li>เวลาที่จีนเร็วกว่าไทย 1 ชั่วโมง เมื่อถึงแล้วปรับนาฬิกาให้ตรงกัน เวลานัดหมายตลอดทริปยึดเวลาท้องถิ่นของจีนเท่านั้น</li></ul></div>';
  h+='<div class="cardl"><h3>ไฟฟ้า</h3><p>220 โวลต์ 50 Hz เท่ากับไทย แต่ลักษณะเต้าเสียบต่างกันในแต่ละพื้นที่ ควรนำปลั๊กแปลงอเนกประสงค์ไปด้วย</p><div class="stack one"><img src="'+I("plug")+'" alt="ตัวอย่างเต้าปลั๊กไฟที่จีน" loading="lazy" decoding="async" style="aspect-ratio:auto"></div></div>';
  h+='<div class="cardl"><h3>เงินหยวนและการชำระเงิน</h3><ul><li>สกุลเงินคือ เหรินหมินปี้ หรือ หยวน (RMB) แลกได้ที่ธนาคารพาณิชย์และเคาน์เตอร์แลกเงินในสนามบิน</li><li>อัตราอ้างอิงในเอกสารเตรียมตัว: 1 หยวน ประมาณ 5.21 บาท (ธนาคารกสิกรไทย วันที่ 4 พ.ย. 2569) อัตราจริงเปลี่ยนทุกวัน ตรวจก่อนแลก</li><li><b style="font-weight:600">TrueMoney</b> จ่ายผ่าน Alipay+ ได้: ถ้าร้านมี QR Code ของ Alipay+ ให้สแกนในแอป TrueMoney ได้เลย ถ้าไม่มี ให้เลือกเมนู “จ่ายเงินร้านค้า” แล้วเลือกแท็บ Alipay+ และประเทศจีน ยอดจะถูกแปลงเป็นหยวนให้ นำ QR ไปสแกนที่ร้านได้</li></ul><div class="stack one"><img src="'+I("truemoney")+'" alt="ตัวอย่างหน้าแอป TrueMoney" loading="lazy" decoding="async" style="aspect-ratio:auto;max-width:260px;margin:0 auto"></div></div>';
  h+='<div class="cardl"><h3>บัตรเครดิต เดบิต และทราเวลการ์ด</h3><ul><li>บัตรเครดิต/เดบิตแบบปกติใช้ได้ทั่วไป แนะนำใช้ในร้านที่น่าเชื่อถือ เช่น สนามบิน ห้างสรรพสินค้า เอาท์เล็ต ร้านแบรนด์เนม ค่าธรรมเนียมใช้ต่างสกุลประมาณ 2.5% ของยอด และอัตราแลกเปลี่ยนมักสูงกว่าทราเวลการ์ด</li><li>ทราเวลการ์ดใช้กดเงินสดและรูดจ่ายได้ อัตราแลกเปลี่ยนดูได้ในแอปของบัตรแต่ละธนาคาร กดเงินสดที่ตู้ ATM มีค่าธรรมเนียมครั้งละประมาณ 100 บาท และแตะจ่ายที่ร้านสะดวกซื้อหรือตลาดได้</li></ul></div>';
  h+='<div class="cardl"><h3>โทรศัพท์และอินเทอร์เน็ต</h3><ul><li><b style="font-weight:600">โรมมิ่งเบอร์ไทย:</b> ต้องซื้อแพ็กเกจโรมมิ่งจากเครือข่ายของท่าน (เริ่มต้นประมาณ 400 บาท) การเปิดโรมมิ่งเฉยๆ โดยไม่ซื้อแพ็กเกจ ค่าบริการสูงมาก และระวังการรับสายจากไทยที่คิดเป็นนาที</li><li><b style="font-weight:600">ซิมสำหรับต่างประเทศ:</b> เช่น Sim2Fly ราคา 399 บาท ใช้เน็ตสูงสุด 6GB ภายใน 10 วัน (ตัวอย่างในเอกสาร แต่ละเครือข่ายใกล้เคียงกัน) ไม่เผลอรับสายจากไทยที่คิดค่าบริการสูง</li><li><b style="font-weight:600">ซิมหรือ eSIM ของจีน:</b> ทางเลือกสำหรับผู้ใช้เน็ตเยอะ มีแพ็กเกจให้เลือกมาก</li><li>โทรกลับไทยให้กด +66 แล้วตามด้วยเบอร์ปลายทางโดยตัด 0 หน้าออก เช่น +6681-9876543 สำหรับมือถือ 081-9876543</li></ul></div>';
  h+='<div class="cardl"><h3>ความปลอดภัยบนเครื่องบิน</h3><ul><li>ของเหลวทุกชนิด เช่น น้ำหอม น้ำยาล้างคอนแทคเลนส์ ที่ติดตัวขึ้นห้องโดยสาร ต้องไม่เกิน 100 มล. ต่อภาชนะ และแยกใส่ถุงพลาสติกใสให้เจ้าหน้าที่เห็นก่อนเอกซเรย์</li><li>มีดพับ ของมีคม หรือวัสดุที่อาจใช้ก่อเหตุ ให้เก็บในกระเป๋าใบใหญ่ที่ฝากใต้ท้องเครื่อง หากพบในห้องโดยสารอาจถูกยึดโดยไม่คืน</li><li>พาวเวอร์แบงก์ความจุไม่เกิน 20,000 mAh และต้องมีสัญลักษณ์ CCC นำขึ้นได้ไม่เกินคนละ 2 ก้อน ถือติดตัวในห้องโดยสารเท่านั้น ห้ามใส่กระเป๋าโหลดโดยเด็ดขาด</li></ul></div>';
  h+='<div class="cardl"><h3>กระเป๋าเดินทาง</h3><ul><li>กระเป๋าโหลดใต้ท้องเครื่อง ท่านละ 1 ชิ้น น้ำหนักไม่เกิน 23 กก. ถ้าเกิน สายการบินเก็บค่าน้ำหนักเพิ่มจากเจ้าของกระเป๋า</li><li>กระเป๋าถือขึ้นเครื่องท่านละ 1 ใบ ตามน้ำหนักที่สายการบินกำหนด (โปรแกรมระบุไม่เกิน 5 กก.) และขนาดต้องใส่ที่เก็บของเหนือศีรษะได้</li></ul></div>';
  h+='<div class="cardl"><h3>สิ่งของต้องห้าม</h3><ul><li>ห้ามนำเข้าอาวุธปืน กระสุน วัตถุระเบิด อุปกรณ์ขุดเจาะ สื่อลามกอนาจาร และยาเสพติดร้ายแรง</li><li>ห้ามนำเข้าอาหาร เครื่องดื่ม หรือยาที่มีส่วนผสมจากกัญชา ซึ่งผิดกฎหมายในจีน ตรวจให้ดีก่อนจัดกระเป๋า</li></ul></div>';
  h+='<div class="cardl"><h3>ยาประจำตัว</h3><p>ผู้ที่มีโรคประจำตัวควรนำยาไปเอง พร้อมฉลากกำกับ ไม่ควรซื้อยาที่จีนเพราะชนิดและคุณภาพอาจต่างจากที่ใช้ประจำ ยาประจำหรือยาฉุกเฉินให้ถือขึ้นเครื่องในห้องโดยสาร</p></div>';
  h+='<div class="cardl"><h3>อาหารระหว่างทริป</h3><p>เป็นอาหารท้องถิ่น เช่น อาหารจีนและผักพื้นบ้าน เมนูอาหารจีนที่ถูกปากคนไทยมีไม่กี่ชนิด บางมื้ออาจมีเมนูซ้ำกันบ้าง จึงขออภัยล่วงหน้า</p></div>';
  h+='<div class="cardl"><h3>ระหว่างเดินทางกับกรุ๊ป</h3><ul><li>รถนำเที่ยวจอดที่จุดจอดรถเพื่อส่งผู้โดยสาร แล้ววนมารับที่จุดนัดหมาย ไกด์จะนัดเวลาและสถานที่ทุกครั้ง</li><li>หากพลัดหลงกลุ่มและไม่มีอุปกรณ์สื่อสาร ให้หยุดยืนอยู่กับที่ ไกด์จะย้อนกลับมาหา</li><li>ห้องน้ำตามสถานที่ท่องเที่ยวอาจไม่สะอาดเท่าที่ควร ควรทำธุระที่โรงแรมหรือภัตตาคารให้เรียบร้อย ผู้ที่นั่งยองไม่ได้ควรเตรียมผ้าอ้อมผู้ใหญ่</li><li>ค่าทิปไกด์ท้องถิ่นและคนขับรวมในทริปแล้ว ส่วนบริการอื่น เช่น โรงแรม ร้านอาหาร ให้เพิ่มได้ตามความพอใจ ทิปหัวหน้าทัวร์ไม่ได้รวมไว้</li></ul></div>';
  h+='<div class="cardl"><h3>สถานทูตไทยในกรุงปักกิ่ง</h3><p>Royal Thai Embassy, Beijing<br>เลขที่ 21 ถนนกวงหวา เขตฉาวหยาง กรุงปักกิ่ง 100600</p><ul style="padding-left:0;list-style:none;margin-top:8px"><li>โทร <a href="tel:+861085318700">(86-10) 8531-8700</a></li><li>ฝ่ายกงสุล <a href="tel:+861085318767">(86-10) 8531-8767</a></li></ul></div></div>';
  return h+pn("prep");
}
function express(){
  var h='<section class="hero plain"><div class="wrap"><div class="dn"><small>UNIVERSAL</small>Express</div><h1>บัตร Express Pass แบบ 5 เครื่องเล่น</h1><div class="dt">UNIVERSAL BEIJING RESORT</div></div></section>';
  h+='<div class="wrap block"><div class="cardl"><h3>ใช้อย่างไร</h3><ul><li>เลือก 2 จาก 3 เครื่องเล่นกลุ่มที่ 1 และ 3 จาก 6 เครื่องเล่นกลุ่มที่ 2 รวมเป็น 5 เครื่องเล่น เครื่องละ 1 ครั้ง</li><li>เลือกเครื่องเล่นในวันเข้าสวน ขึ้นกับจำนวนที่เหลือ ใช้ได้เฉพาะวันที่เลือกไว้ (6 ธ.ค.)</li><li>สิทธิ์ผูกกับพาสปอร์ตของผู้ซื้อแต่ละคน โอนให้คนอื่นไม่ได้ ผ่านประตูสวนแล้วบัตรเปิดใช้อัตโนมัติ</li><li>เครื่องยอดนิยมบางตัวในวันที่คนมากอาจกำหนดช่วงเวลาเข้าเล่น (Time Slot) ในบัตร</li><li>บัตร Express ส่วนใหญ่ซื้อแล้วคืนเงินไม่ได้ เว้นกรณีเครื่องเล่นงดให้บริการกะทันหันตามเงื่อนไขของสวน</li></ul></div>';
  h+='<div class="cardl"><h3>กลุ่มที่ 1 · เลือก 2 จาก 3</h3><ul><li>Harry Potter and the Forbidden Journey™</li><li>Jurassic World Adventure</li><li>Transformers: Battle for the AllSpark</li></ul></div>';
  h+='<div class="cardl"><h3>กลุ่มที่ 2 · เลือก 3 จาก 6</h3><ul><li>Decepticoaster (รถไฟเหาะ)</li><li>Despicable Me Minion Mayhem</li><li>Kung Fu Panda: Journey of the Dragon Warrior</li><li>Lights, Camera, Action!</li><li>Carousel of Kung Fu Heroes</li><li>Super Swirly</li></ul></div>';
  h+='<div class="note">รายการเครื่องเล่นจัดทำจากข้อมูลเว็บไซต์ทางการของ Universal Beijing Resort ที่ตรวจเมื่อต้นเดือนพฤศจิกายน 2569 รายการจริงอาจเปลี่ยนตามวันที่และสวนสนุก ตรวจอีกครั้งในแอปก่อนเข้าสวน</div></div>';
  return h+pn("express");
}
function end(){
  return '<section class="end"><div class="wrap"><img class="grp" src="img/teaw_logo.png" alt="เที่ยวสนุก ทราเวลเซ็นเตอร์ Teawsanook Travel Center" style="width:min(70vw,300px)"><div class="kick" style="margin-top:20px">BEIJING · 4 – 7 DEC 2026</div><h1>'+TITLE+'</h1>'
  +'<dl class="meta"><div><dt>วันเดินทาง</dt><dd>4 – 7 ธ.ค. 2569 · 4 วัน 2 คืน</dd></div><div><dt>สายการบิน</dt><dd>Air China · CA 980 / CA 979</dd></div><div><dt>ที่พัก</dt><dd>Holiday Inn Beijing Daxing Movie Park by IHG</dd></div><div><dt>ผู้ประสานงาน</dt><dd>โบ · <a href="tel:0816393791">081 639 3791</a></dd></div><div><dt>หัวหน้าทัวร์</dt><dd>ไมค์ · <a href="tel:0839048686">083 904 8686</a></dd></div></dl>'
  +'<div class="site">TEAWSANOOK.COM</div><a class="btn" style="margin-top:28px" href="#/home">กลับไปสารบัญ</a></div></section>';
}
var VIEWS={home:home,trip:trip,hotel:hotel,prep:prep,express:express,end:end,day1:function(){return dayPage(DAYS[0])},day2:function(){return dayPage(DAYS[1])},day3:function(){return dayPage(DAYS[2])},day4:function(){return dayPage(DAYS[3])}};
var root=document.getElementById("app"),tabs=document.getElementById("tabs");
ORDER.forEach(function(id){var s=document.createElement("div");s.className="page";s.id="pg-"+id;s.innerHTML=VIEWS[id]();root.appendChild(s)});
var TAB=[["home",ICON.home,"สารบัญ"],["day1","<b>4</b>","4 ธ.ค."],["day2","<b>5</b>","5 ธ.ค."],["day3","<b>6</b>","6 ธ.ค."],["day4","<b>7</b>","7 ธ.ค."],["prep",ICON.chk,"เตรียมตัว"]];
tabs.innerHTML='<div class="tabs-in">'+TAB.map(function(t){return '<a href="#/'+t[0]+'" data-t="'+t[0]+'" aria-label="'+t[2]+'">'+t[1]+'<span>'+t[2]+'</span></a>'}).join("")+"</div>";
var KEY="op26-064-chk";
try{var saved=JSON.parse(localStorage.getItem(KEY)||"{}");Array.prototype.forEach.call(document.querySelectorAll(".cl input"),function(c){c.checked=!!saved[c.getAttribute("data-k")]})}catch(e){}
document.addEventListener("change",function(e){var c=e.target;if(c.matches&&c.matches(".cl input")){try{var s=JSON.parse(localStorage.getItem(KEY)||"{}");s[c.getAttribute("data-k")]=c.checked;localStorage.setItem(KEY,JSON.stringify(s))}catch(x){}}});
function route(){
  var id=(location.hash||"").replace(/^#\/?/,"")||"home";
  if(ORDER.indexOf(id)<0)id="home";
  var tabId=({hotel:"day2",express:"day3",trip:"home",end:"home"})[id]||id;
  Array.prototype.forEach.call(document.querySelectorAll(".page"),function(p){p.classList.toggle("on",p.id==="pg-"+id)});
  Array.prototype.forEach.call(tabs.querySelectorAll("a"),function(a){a.classList.toggle("on",a.getAttribute("data-t")===tabId);if(a.classList.contains("on"))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  var tt=id=="home"?"ปักกิ่ง 4 วัน 2 คืน · 4-7 ธ.ค. 2569":NAMES[id]+" · ปักกิ่ง 4-7 ธ.ค.";
  document.title=tt;window.scrollTo(0,0);
}
var lb=document.createElement("div");lb.className="lb";lb.hidden=true;lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");lb.setAttribute("aria-label","ดูรูปขยาย");
lb.innerHTML='<button class="lb-x" aria-label="ปิด">&times;</button><button class="lb-p" aria-label="รูปก่อนหน้า">&#8249;</button><img alt=""><button class="lb-n" aria-label="รูปถัดไป">&#8250;</button><div class="lb-c"></div>';
document.body.appendChild(lb);
var lbImg=lb.querySelector("img"),lbC=lb.querySelector(".lb-c"),grp=[],cur=0,pushed=false,sx=0;
function show(i){cur=(i+grp.length)%grp.length;lbImg.src=grp[cur].src;lbImg.alt=grp[cur].alt;lbC.textContent=grp.length>1?(cur+1)+" / "+grp.length:"";lb.classList.toggle("single",grp.length<2)}
function openLb(img){var box=img.closest(".pics,.stack");grp=Array.prototype.slice.call(box?box.querySelectorAll("img"):[img]);show(grp.indexOf(img));lb.hidden=false;document.body.style.overflow="hidden";if(!pushed){history.pushState({lb:1},"");pushed=true}lb.querySelector(".lb-x").focus()}
function closeLb(fromPop){if(lb.hidden)return;lb.hidden=true;lbImg.removeAttribute("src");document.body.style.overflow="";if(pushed&&!fromPop){pushed=false;history.back()}else pushed=false}
document.addEventListener("click",function(e){var im=e.target.closest(".pics img,.stack img");if(im){openLb(im);return}
 if(lb.hidden)return;if(e.target.closest(".lb-x")||e.target===lb)closeLb();else if(e.target.closest(".lb-p"))show(cur-1);else if(e.target.closest(".lb-n"))show(cur+1)});
document.addEventListener("keydown",function(e){if(lb.hidden)return;if(e.key==="Escape")closeLb();else if(e.key==="ArrowLeft")show(cur-1);else if(e.key==="ArrowRight")show(cur+1)});
lb.addEventListener("touchstart",function(e){sx=e.changedTouches[0].clientX},{passive:true});
lb.addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50&&grp.length>1)show(cur+(d<0?1:-1))},{passive:true});
window.addEventListener("popstate",function(){closeLb(true)});
window.addEventListener("hashchange",function(){if(!lb.hidden)closeLb(true);route()});route();
})();
