import type { Route } from '../App';

export function Header({onNavigate}:{onNavigate:(route:Route)=>void}) {
  return (
    <header className="topbar">
      <button className="brand" onClick={()=>onNavigate('home')}>
        <strong>AI</strong><span>BUSINESS OS<small>SMART BUSINESS OPERATING SYSTEM</small></span>
      </button>
      <nav>
        <button onClick={()=>onNavigate('home')}>מרכז שליטה</button>
        <button>שיווק</button>
        <button>מכירות</button>
        <button onClick={()=>onNavigate('service')}>שירות לקוחות AI</button>
        <button>מלאי והזמנות</button>
        <button>כספים</button>
      </nav>
      <div className="header-actions"><span>● כל המערכות פעילות</span><button>עברית⌄</button><button className="primary">כניסה למערכת</button></div>
    </header>
  );
}
