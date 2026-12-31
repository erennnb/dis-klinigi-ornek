/* Yalnızca örnek sürüm için: iletişim düğmesi, klinik adıyla gösterim ve gizli giriş.
   Müşteri kopyasında bu dosya ve sayfanın başındaki <script src="...ortak.js"> satırı silinir. */
{
const ILETISIM='';   // WhatsApp numarası: başında 90, boşluksuz (örnek: 905xxxxxxxxx). Boşken düğme görünmez.

const ben=document.currentScript,kok=ben.src.replace(/ortak\.js.*$/,''),koyuZemin=ben.dataset.zemin=='koyu',tasarim=ben.dataset.ad;

/* Klinik adıyla gösterim: bilgi yalnızca bu cihazda durur, 12 saat sonra kendiliğinden biter */
let g=null;try{g=JSON.parse(localStorage.getItem('gosterim'));if(!g||!g.ad||Date.now()-g.t>432e5){g=null;localStorage.removeItem('gosterim')}}catch{g=null}

// renk yardımcıları: seçilen renk, yazıların okunacağı tona çekilir
const oku=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),yaz=c=>'#'+c.map(x=>Math.round(Math.min(1,Math.max(0,x))*255).toString(16).padStart(2,'0')).join('');
const isik=c=>{const[r,g,b]=c.map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b},karsit=(a,b)=>{const x=isik(a),y=isik(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const karis=(c,d,o)=>c.map((x,i)=>x+(d[i]-x)*o);
if(g){
 let c=oku(/^#[0-9a-f]{6}$/i.test(g.renk)?g.renk:'#17616e');const S=[0,0,0],B=[1,1,1],z=koyuZemin?oku(ben.dataset.renk):B;
 for(let i=0;i<60&&karsit(c,z)<(koyuZemin?5:5.2);i++)c=karis(c,koyuZemin?B:S,.05);
 window.GOSTERIM={ad:g.ad,renk:yaz(c)};if(g.slogan)window.GOSTERIM.slogan=g.slogan;
 const r=document.documentElement.style;r.setProperty('--ana-ust',koyuZemin?'#10131a':'#ffffff');
 if(ben.dataset.boya!=null){let d=c;for(let i=0;i<60&&karsit(d,B)<12.5;i++)d=karis(d,S,.05);r.setProperty('--koyu',yaz(d));r.setProperty('--ink',yaz(d))}
}

addEventListener('DOMContentLoaded',()=>{
 const serit=document.querySelector('.demo'),s=document.createElement('style');
 s.textContent='.demo .iste,.demo button{font:700 13.5px/1.3 inherit;font-family:inherit;border:0;border-radius:99px;padding:7px 15px;background:#ffd166;color:#14242c;text-decoration:none;cursor:pointer;min-height:32px}.demo{align-items:center}footer .iste{justify-self:start;margin-top:10px;display:inline-block;padding:12px 20px;border-radius:12px;background:#ffd166;color:#14242c;font-weight:700;text-decoration:none}@media(max-width:760px){.demo .etk{display:none}}';document.head.append(s);
 if(g){serit.firstElementChild.textContent='Gösterim: yalnızca bu cihazda görünür, yayınlanmadı. Hekimler ve iletişim bilgileri temsilidir.';
  const b=document.createElement('button');b.type='button';b.textContent='Gösterimi bitir';b.onclick=()=>{localStorage.removeItem('gosterim');location.reload()};serit.append(b)}
 else if(ILETISIM){const a=()=>{const x=document.createElement('a');x.className='iste';x.textContent='Bu tasarımı kliniğim için istiyorum';x.target='_blank';x.rel='noopener';x.href='https://wa.me/'+ILETISIM+'?text='+encodeURIComponent(`Merhaba, "${tasarim}" tasarımını kliniğim için istiyorum.`);return x};
  serit.append(a());document.querySelector('footer .in').append(a())}
 // gizli giriş: en alttaki klinik adına 3 saniye içinde 5 dokunuş
 const f=document.querySelector('footer b');let z=[];f.style.cssText='justify-self:start;user-select:none;-webkit-user-select:none;touch-action:manipulation;padding:10px 20px 10px 0;cursor:default';
 f.onclick=()=>{const n=Date.now();z=z.filter(x=>n-x<3000);z.push(n);if(z.length>4){z=[];location.href=kok+'ekstra/index.html'}}
});
}
