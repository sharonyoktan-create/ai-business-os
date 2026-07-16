import { useEffect, useRef } from 'react';
import type { Route } from '../App';

const sources = [
  ['Google Ads','#4285f4'],['Meta','#1877f2'],['Instagram','#e1306c'],
  ['TikTok','#ffffff'],['WhatsApp','#25d366'],['Shopify','#95bf47'],
  ['Gmail','#ea4335'],['CRM','#00c8ff'],['GA4','#f9ab00']
];

function Brain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current;if(!canvas)return;
    const ctx=canvas.getContext('2d');if(!ctx)return;
    let raf=0,w=0,h=0,nodes:any[]=[],particles:any[]=[];
    const resize=()=>{const r=canvas.getBoundingClientRect();w=canvas.width=r.width*devicePixelRatio;h=canvas.height=r.height*devicePixelRatio;
      const cx=w*.5,cy=h*.53;
      nodes=Array.from({length:800},(_,i)=>{const side=Math.random()<.5?-1:1,a=Math.random()*Math.PI*2,rx=(150+30*Math.sin(i*.4))*devicePixelRatio,ry=(110+24*Math.cos(i*.6))*devicePixelRatio;return{x:cx+side*50*devicePixelRatio+Math.cos(a)*rx*.68,y:cy+Math.sin(a)*ry,p:Math.random()*6.28,c:i%17===0?'#ff9d45':i%11===0?'#e65cff':'#65e8ff'}});
      particles=Array.from({length:320},(_,i)=>({a:Math.random()*6.28,r:(180+Math.random()*350)*devicePixelRatio,v:.002+Math.random()*.006,c:sources[i%sources.length][1]}));
    };
    resize();const ro=new ResizeObserver(resize);ro.observe(canvas);
    const draw=(t:number)=>{const cx=w*.5,cy=h*.53;ctx.clearRect(0,0,w,h);
      particles.forEach(p=>{p.a+=p.v;p.r-=.8*devicePixelRatio;if(p.r<120*devicePixelRatio)p.r=(430+Math.random()*170)*devicePixelRatio;const x=cx+Math.cos(p.a)*p.r,y=cy+Math.sin(p.a)*p.r*.58;ctx.beginPath();ctx.arc(x,y,2*devicePixelRatio,0,7);ctx.fillStyle=p.c;ctx.shadowColor=p.c;ctx.shadowBlur=12*devicePixelRatio;ctx.fill()});
      for(let i=0;i<nodes.length;i+=4){const a=nodes[i],b=nodes[(i+51)%nodes.length];ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle='rgba(82,192,255,.10)';ctx.lineWidth=.7*devicePixelRatio;ctx.stroke()}
      nodes.forEach((n,i)=>{const p=.5+.5*Math.sin(t/420+n.p),r=(i%47===0?4.6:1.5)*devicePixelRatio*(.75+.5*p);ctx.beginPath();ctx.arc(n.x,n.y,r,0,7);ctx.fillStyle=n.c;ctx.shadowColor=n.c;ctx.shadowBlur=10*devicePixelRatio;ctx.fill()});
      const beat=.5+.5*Math.sin(t/300),radius=(26+18*Math.max(0,beat))*devicePixelRatio,g=ctx.createRadialGradient(cx,cy,0,cx,cy,radius*3.5);g.addColorStop(0,'#fff');g.addColorStop(.2,'#cfffff');g.addColorStop(.45,'#58dcff');g.addColorStop(.7,'rgba(117,77,255,.8)');g.addColorStop(1,'rgba(117,77,255,0)');ctx.beginPath();ctx.arc(cx,cy,radius*3.5,0,7);ctx.fillStyle=g;ctx.fill();
      raf=requestAnimationFrame(draw)};
    raf=requestAnimationFrame(draw);return()=>{cancelAnimationFrame(raf);ro.disconnect()};
  },[]);
  return <canvas className="brain-canvas" ref={ref}/>;
}

export function HomePage({onNavigate}:{onNavigate:(route:Route)=>void}) {
  return (
    <main className="home">
      <section className="hero-card panel">
        <div><span>✦ מערכת AI לשיווק, מכירות וצמיחה עסקית</span><h1>בינה אחת. <em>עסק חכם יותר.</em></h1><p>מערכת אחת שמחברת AI, שיווק, מכירות, שירות לקוחות, אוטומציות, מלאי, הזמנות ואנליטיקה — כדי לייצר צמיחה אמיתית לעסק שלך.</p></div>
        <aside><b>🔒 אבטחה ארגונית</b><b>🌍 כל השפות והמטבעות</b><b>⚡ נתונים בזמן אמת</b></aside>
      </section>
      <section className="sources panel"><header><b>מקורות נתונים פעילים</b><span>● LIVE</span></header>{sources.map(([n,c])=><article style={{'--c':c} as any} key={n}><i>{n[0]}</i><div><b>{n}</b><small>מחובר בלייב</small></div><em>+18.7%</em></article>)}</section>
      <section className="brain panel"><div className="brain-title"><h2>מוח AI חי</h2><p>לומד, מנתח, ממליץ ומבצע</p></div><Brain/><div className="learning"><span>AI LEARNING MODE</span><i><b/></i><em>89%</em></div></section>
      <aside className="recommendation panel"><header><b>המלצת AI מובילה</b><span>ביטחון 92%</span></header><h2>להגדיל את תקציב Instagram ב־12%</h2><p>המערכת זיהתה ROAS גבוה, מלאי זמין ועלייה בהמרות.</p><strong>₪187,420</strong><button className="primary">יישם המלצה</button></aside>
      <section className="modules panel">{['שיווק','מכירות','שירות לקוחות AI','מלאי והזמנות','רימרקטינג','תשלומים','סוכני AI','אנליטיקה'].map((m,i)=><button key={m} onClick={()=>m.includes('שירות')&&onNavigate('service')}><i>{['📣','👥','🎧','📦','🎯','💳','🧠','📈'][i]}</i><b>{m}</b><span>כניסה ←</span></button>)}</section>
    </main>
  );
}
