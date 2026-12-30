/* 서랍 하나를 주소에 담고 꺼내는 규칙. index.html과 make.html이 같이 써요.
   ?d=1~제목~앨범~앨범…   앨범 = 애플 뮤직 번호(36진수).칸.칸
   칸 첫 글자: p 유튜브 공식 앨범(OLAK5uy_ 뒤), l 그 밖의 재생목록, v 영상 하나, n 앨범 이름, a 가수, s 별표 */
const Drawer={
 e64:s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),
 d64:s=>{try{return new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt()))}catch{return ''}},
 write:(title,list)=>['1',Drawer.e64(title),...list.map(a=>[(a.c||0).toString(36),
   a.yt?(/^OLAK5uy_/.test(a.yt)?'p'+a.yt.slice(8):(a.yt.length===11?'v':'l')+a.yt):'',a.n?'n'+Drawer.e64(a.n):'',a.a?'a'+Drawer.e64(a.a):'',a.fav?'s':''].filter(Boolean).join('.'))].join('~'),
 read:d=>{const p=String(d||'').split('~');if(p[0]!=='1')return null;
  return{title:Drawer.d64(p[1]||'').slice(0,40),list:p.slice(2,302).filter(Boolean).map(s=>{const[id,...f]=s.split('.'),a={c:/^[0-9a-z]{1,9}$/.test(id)?parseInt(id,36):0,yt:'',n:'',a:'',fav:false};
   for(const x of f){const v=x.slice(1),safe=/^[\w-]{8,64}$/.test(v);if(x[0]==='p'&&safe)a.yt='OLAK5uy_'+v;else if((x[0]==='l'||x[0]==='v')&&safe)a.yt=v;else if(x[0]==='n')a.n=Drawer.d64(v).slice(0,120);else if(x[0]==='a')a.a=Drawer.d64(v).slice(0,80);else if(x==='s')a.fav=true}return a})}},
 /* 붙여넣은 주소에서 유튜브 번호 찾기 */
 yt:s=>{const m=String(s).match(/[?&]list=([\w-]{10,64})/)||String(s).match(/(?:[?&]v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);return m?m[1]:''}
};
