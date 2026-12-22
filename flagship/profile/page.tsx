import {Shell,Start} from '../Shell'
import {projects,services,processSteps,email} from '../content'
import Print from './Print'
export const metadata={title:'Company profile'}
export default function Profile(){return <Shell><div className="wrap detail profile"><span className="tag">Company profile</span>
<h1>KB Softwares<em>.</em></h1><p className="lead">Software design and engineering · Dar es Salaam, Tanzania</p>
<div className="linebar"><Print/><Start/></div>
<div className="profilebody"><section><h3>Company</h3><p>Founded by Dustan Kibaja, KB Softwares builds custom software, websites and mobile applications. Our creative work covers product design, branding, motion and social media.</p><a href={'mailto:'+email}>{email}</a></section>
<section><h3>Selected experience</h3>{projects.map(p=><p key={p.slug}><a href={'/work/'+p.slug}>{p.name}</a> · {p.role}<br/>{p.summary}</p>)}</section>
<section><h3>Capabilities</h3>{services.map(s=><p key={s.slug}><a href={'/services/'+s.slug}>{s.title}</a> · {s.summary}</p>)}</section>
<section><h3>Delivery & ownership</h3>{processSteps.map(([h,,output])=><p key={h}><b>{h}</b> · {output}</p>)}</section></div></div></Shell>}
