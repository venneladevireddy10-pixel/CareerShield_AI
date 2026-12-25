import React from 'react';
import {ShieldCheck,LogOut} from 'lucide-react';

/** Reusable Mouritech-branded application shell and page templates. */
export function SidebarTemplate({menus,active,onNavigate,name,onLogout}){
 return <aside className="sidebar"><div className="brand"><img src="/mouritech-logo.png" alt="Mouritech logo"/><div className="product"><ShieldCheck size={23}/> CareerShield AI</div><small>RECRUITMENT THREAT INTELLIGENCE</small></div><nav aria-label="Main navigation">{menus.map(([label,Icon])=><button key={label} type="button" className={active===label?'active':''} onClick={()=>onNavigate(label)}><Icon size={18}/>{label}</button>)}</nav><div className="sideBottom"><span>Signed in as<br/><strong>{name}</strong></span><button type="button" onClick={onLogout}><LogOut size={17}/> Logout</button></div></aside>
}
export function PageHeaderTemplate({title,subtitle='Evidence-based recruitment warning-sign assessment'}){
 return <header><div><span className="eyebrow">MOURITECH • CAREERSHIELD AI</span><h1>{title}</h1><p>{subtitle}</p></div><div className="status"><span className="dot"/> Secure session</div></header>
}
export function PanelTemplate({title,children,className=''}){
 return <section className={'panel '+className}><h2>{title}</h2>{children}</section>
}
export function MetricTemplate({label,value,description,tone=''}){
 return <div className="metric"><span>{label}</span><strong className={tone}>{value}</strong><small>{description}</small></div>
}
export function RiskBadgeTemplate({level}){
 const safe=['Low','Medium','High'].includes(level)?level:'Low';
 return <span className={'pill '+safe.toLowerCase()}>{safe} risk</span>
}
export function EmptyStateTemplate({children='No records available yet'}){
 return <div className="empty" role="status">{children}</div>
}
