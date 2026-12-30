import {ArrowUpRight} from 'lucide-react'
import {Shell} from './Shell'

const questions = [
  [
    'Nahitaji tovuti ya kawaida au duka la mtandaoni?',
    'Kama bei inategemea mahitaji ya kila mteja, unaweza kuanza na maelezo ya huduma, mifano ya kazi na fomu ya kuomba bei. Kama unauza bidhaa zenye bei maalumu, duka la mtandaoni linaweza kumwezesha mteja kuchagua bidhaa, kulipia na kupanga jinsi ya kuzipokea.'
  ],
  [
    'Je, mteja anaweza kuagiza kwa WhatsApp?',
    'Ndiyo. Tunaweza kuweka kitufe kwenye ukurasa wa kila bidhaa. Mteja akikibonyeza, WhatsApp inafunguka na ujumbe wenye jina la bidhaa. Anaweza kuongeza idadi na eneo la kufikishiwa kabla ya kutuma ujumbe.'
  ],
  [
    'Tovuti itakuwaje kwenye simu?',
    'Tunapunguza ukubwa wa picha ili ukurasa ufunguke hata intaneti ikiwa ya kasi ndogo. Kisha tunajaribu hatua za mteja kwenye simu, kuanzia kutafuta huduma hadi kujaza fomu au kupiga simu.'
  ],
  [
    'Naweza kutumia Kiswahili na Kiingereza?',
    'Ndiyo. Tunaweza kuandaa tovuti kwa lugha moja au zote mbili. Tukitumia lugha mbili, mteja anaweza kubadili lugha na kuendelea kusoma kuhusu huduma ileile bila kurudi ukurasa wa mwanzo.'
  ],
  [
    'Kutengeneza tovuti kunagharimu kiasi gani?',
    'Bei inategemea idadi na aina ya kurasa, maandalizi ya picha na maandishi, na kazi ambazo tovuti itafanya. Kwa mfano, kupokea ombi la nafasi kwa fomu ni rahisi kuliko kuonyesha nafasi zilizobaki na kupokea malipo papo hapo. Tunatenganisha gharama ya kutengeneza tovuti na ada zinazojirudia za kumiliki jina la tovuti na kuihifadhi mtandaoni.'
  ],
  [
    'Nitumie nini ili nipate makadirio ya bei?',
    'Tuambie unauza nini, wateja wako ni kina nani na ungependa wafanye nini wakifungua tovuti. Taja lini ungependa ianze kutumika. Kama una tovuti tayari, tutumie kiungo chake na utuambie sehemu gani ungependa kuboresha.'
  ]
]

export default function SwahiliWeb() {
  return <Shell sw>
    <article className="folio folio-services" lang="sw">
      <div className="folio-width">
        <div className="folio-index">
          <span>Dar es Salaam, Tanzania</span>
          <a href="/services/websites/" lang="en" hrefLang="en">English <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
        <div className="folio-hero">
          <div className="folio-intro">
            <span className="folio-label">KB Softwares</span>
            <h1>Tovuti za <em>biashara</em></h1>
            <p>KB Softwares inatengeneza tovuti na maduka ya mtandaoni kwa biashara za Dar es Salaam na maeneo mengine ya Tanzania. Tunamsaidia mteja wako kuona unachouza, kuuliza bei na kuagiza kwa simu.</p>
            <a className="folio-action" href="https://wa.me/255759340243">Omba bei kwa WhatsApp <ArrowUpRight size={18} aria-hidden="true"/></a>
          </div>
          <div className="folio-cover" aria-hidden="true"><div className="folio-code"/></div>
        </div>
      </div>
      <div className="folio-paper">
        <div className="folio-width">
          <div className="folio-spread">
            <div className="folio-aside">
              <span className="folio-label">Kabla ya kuanza</span>
              <h2>Mteja akifungua tovuti, <em>afanye nini?</em></h2>
              <p>Fikiria ujumbe unaopokea mara nyingi kwenye WhatsApp. Kama wateja huuliza “Mnafanya kazi maeneo gani?” au “Ninawezaje kupata bei?”, majibu hayo yanatupa pa kuanzia tunapopanga ukurasa wa kwanza.</p>
              <a className="folio-textlink" href="mailto:info@kbsoftwares.site">info@kbsoftwares.site <ArrowUpRight size={16} aria-hidden="true"/></a>
            </div>
            <div className="folio-notes">
              {questions.map(([question,answer],i)=><section key={question}>
                <span aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
                <div><h3>{question}</h3><p>{answer}</p></div>
              </section>)}
            </div>
          </div>
          <a className="folio-project folio-featured" href="/work/albastini/" hrefLang="en">
            <div className="folio-frame">
              <img src="/albastini.jpg" alt="Wachezaji wa Albastini wakiwa mezani" loading="lazy" width="1280" height="853" style={{width:'100%',height:'auto'}}/>
            </div>
            <div>
              <span className="folio-label">Mfano wa kazi yetu</span>
              <h3>Albastini <ArrowUpRight aria-hidden="true"/></h3>
              <p>Albastini ni mchezo wa karata wa Tanzania unaoweza kuchezwa mezani au kwenye simu. Tulitengeneza tovuti inayomsaidia mchezaji kujifunza sheria, kupata taarifa za mashindano na kuchagua kati ya kununua karata na kupakua programu.</p>
              <span className="folio-textlink">Soma kuhusu mradi huu kwa Kiingereza</span>
            </div>
          </a>
        </div>
      </div>
    </article>
  </Shell>
}
