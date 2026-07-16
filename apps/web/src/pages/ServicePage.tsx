import { useState } from 'react';

export function ServicePage() {
  const [message,setMessage]=useState('');
  const answer='ההזמנה יצאה מהמחסן ונמצאת אצל חברת השליחויות. זמן הגעה משוער: מחר בין 10:00 ל־14:00.';
  const speak=()=>{const u=new SpeechSynthesisUtterance(answer);u.lang='he-IL';speechSynthesis.speak(u)};
  return <main className="service-page">
    <header><span>Customer Service AI</span><h1>שירות לקוחות חכם בכתב ובקול בתוך הערוצים הדיגיטליים</h1><p>ללא שיחות טלפון — צ׳אט, אפליקציה, WhatsApp, Instagram, Messenger ואימייל.</p></header>
    <section className="capabilities panel">{['צ׳אט באתר ובאפליקציה','WhatsApp, Messenger, Instagram ואימייל','הודעות טקסט והודעות קוליות','זיהוי שפה ותגובה באותה שפה','מלאי, הזמנות ומשלוחים','חשבוניות וקריאות שירות','המלצות מוצרים ורימרקטינג','העברה לנציג אנושי'].map((x,i)=><article key={x}><i>{['💬','🟢','🎙','🌍','📦','🧾','🎯','👨‍💼'][i]}</i><b>{x}</b></article>)}</section>
    <section className="service-grid">
      <article className="panel conversation"><header><b>שיחה חיה</b><span>AUTO LANGUAGE • VOICE</span></header><div className="chat"><p className="customer">איפה ההזמנה שלי?</p><p className="ai">{answer}<button onClick={speak}>🔊 השמע תשובה</button></p></div><footer><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="כתוב הודעה…"/><button>שלח</button></footer></article>
      <article className="panel"><header><b>Customer 360°</b><span>LIVE</span></header><div className="info"><p>Order <b>#HM-20481</b></p><p>Status <b>In transit</b></p><p>Intent <b>High</b></p><p>Language <b>עברית</b></p></div><button className="handoff">העבר לנציג אנושי עם כל ההיסטוריה</button></article>
      <article className="panel channels"><header><b>ערוצים מחוברים</b><span>LIVE</span></header>{['Website Chat','Mobile App','WhatsApp','Instagram','Messenger','Email'].map(x=><p key={x}><i/> {x}<b>CONNECTED</b></p>)}</article>
    </section>
  </main>
}
