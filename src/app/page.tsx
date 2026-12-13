"use client";

import { useEffect, useMemo, useState } from "react";

type Entry = { id: string; kind: "source" | "interview" | "planner"; label: string; text: string; date: string; analysis?: unknown };
type Tab = "overview" | "sources" | "interviews" | "planner" | "evidence";
const nav: { id: Tab; icon: string; name: string }[] = [
  { id: "overview", icon: "◫", name: "Overview" }, { id: "sources", icon: "◎", name: "Discovery engine" },
  { id: "interviews", icon: "◌", name: "Interview synthesis" }, { id: "planner", icon: "⌂", name: "Home reflection" },
  { id: "evidence", icon: "▤", name: "Evidence log" },
];
const seed: Entry[] = [];
const samples = [
  { category: "Deep cleaning", source: "Reddit · public conversation", text: "The cleaner did a good job, but I only think about a deep clean when the house starts feeling messy again. I don't really know how often it makes sense." },
  { category: "AC service", source: "App review · public review", text: "Service was fine. I usually ask my apartment group for a technician when the AC starts making noise. I forget about maintenance until summer." },
  { category: "Plumbing", source: "Public forum · customer post", text: "For a small leak I first ask the building handyman. If it is a bigger repair I compare a few options and ask my family who they used." },
];

export default function Home() {
  const [tab, setTab] = useState<Tab>("overview");
  const [entries, setEntries] = useState<Entry[]>(seed);
  const [ready, setReady] = useState(false);
  const [category, setCategory] = useState("Deep cleaning");
  const [source, setSource] = useState("Public conversation · URL or platform");
  const [draft, setDraft] = useState("");
  const [interview, setInterview] = useState("");
  const [interviewLabel, setInterviewLabel] = useState("");
  const [planner, setPlanner] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [result, setResult] = useState<{task:string; data:Record<string, unknown>} | null>(null);
  const [period, setPeriod] = useState("October 2026");

  useEffect(() => { try { const saved = localStorage.getItem("return-lab-v1"); if (saved) { const data = JSON.parse(saved); setEntries(data.entries || []); setPeriod(data.period || "October 2026"); } } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem("return-lab-v1", JSON.stringify({ entries, period })); }, [entries, period, ready]);
  const counts = useMemo(() => ({ sources: entries.filter(e => e.kind === "source").length, interviews: entries.filter(e => e.kind === "interview").length }), [entries]);

  async function analyze(task: string, content: string, context: string, label: string, kind: Entry["kind"]) {
    setNotice(""); setBusy(true); setResult(null);
    try {
      const response = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ task, content, context }) });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Analysis failed.");
      setResult({ task, data: body.result });
      setEntries(prev => [{ id: crypto.randomUUID(), kind, label, text: content, date: new Date().toISOString(), analysis: body.result }, ...prev]);
      if (kind === "source") setDraft(""); if (kind === "interview") setInterview(""); if (kind === "planner") setPlanner("");
    } catch (e) { setNotice(e instanceof Error ? e.message : "Something went wrong."); }
    finally { setBusy(false); }
  }

  function addSample(item: typeof samples[number]) { setCategory(item.category); setSource(item.source); setDraft(item.text); setNotice("Sample added for workflow demonstration. These are illustrative examples, not research findings."); }
  function exportLog() { const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), period, entries }, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "return-lab-evidence.json"; a.click(); URL.revokeObjectURL(url); }

  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">uc</span><span><b>RETURN LAB</b><small>CONSUMER GROWTH</small></span></div>
      <div className="side-label">WORKSPACE</div>
      <nav>{nav.map(item => <button key={item.id} className={`nav-item ${tab===item.id?"active":""}`} onClick={()=>{setTab(item.id);setResult(null);}}><span className="nav-icon">{item.icon}</span>{item.name}{item.id==="sources"&&counts.sources>0&&<span className="nav-count">{counts.sources}</span>}</button>)}</nav>
      <div className="side-bottom"><div className="status-dot"/> Local workspace <span>•</span> private on this device</div>
    </aside>
    <section className="main-area">
      <header className="topbar"><div className="crumb">Urban Company <span>/</span> Consumer Growth <span>/</span> <b>{nav.find(n=>n.id===tab)?.name}</b></div><div className="period"><span>COHORT MONTH</span><select value={period} onChange={e=>setPeriod(e.target.value)}><option>October 2026</option><option>September 2026</option><option>August 2026</option><option>July 2026</option></select></div></header>
      <div className="content">
        {tab==="overview"&&<>
          <div className="eyebrow"><span className="eyebrow-line"/> STRATEGY → EVIDENCE → OPPORTUNITY</div>
          <div className="hero-row"><div><h1>What brings a<br/><em>customer home again?</em></h1><p className="hero-copy">A discovery workspace for the moments between a completed service and the next need at home.</p></div><div className="hero-stamp"><strong>90</strong><span>DAY<br/>RETURN WINDOW</span><i>↗</i></div></div>
          <div className="metric-card"><div className="metric-top"><div><span className="tiny-label">NORTH STAR</span><h2>90-day repeat booking rate</h2></div><div className="metric-badge">CORE CATEGORIES <span>↗</span></div></div><div className="equation"><div className="eq-part"><b>Customers with a repeat</b><span>Later completed booking ≤ 90 days</span></div><div className="slash">÷</div><div className="eq-part"><b>Eligible anchor customers</b><span>First completed core service in month</span></div></div><div className="metric-foot"><span><i className="mini-dot green"/> Count once per customer</span><span><i className="mini-dot coral"/> Exclude InstaHelp, redos, warranty & refunds</span><span className="metric-note">Outcome is observed; customer-side levers are hypotheses.</span></div></div>
          <div className="section-heading"><div><span className="tiny-label">THE WORKBENCH</span><h2>Move from signal to a sharper question.</h2></div><span className="tag-outline">NO PROMO-LED RETENTION</span></div>
          <div className="work-grid">{[
            {n:"01",title:"Listen at scale",text:"Bring public, permitted conversations into one evidence trail.",tab:"sources" as Tab,icon:"◎",count:counts.sources?`${counts.sources} analyzed`:"Start with a source"},
            {n:"02",title:"Compare real stories",text:"Keep repeaters and non-repeaters in view across categories.",tab:"interviews" as Tab,icon:"◌",count:counts.interviews?`${counts.interviews} synthesized`:"Add interview notes"},
            {n:"03",title:"Check the need",text:"A neutral home reflection agent; no urgency, no booking action.",tab:"planner" as Tab,icon:"⌂",count:"Customer-side MVP"},
          ].map(card=><button className="work-card" key={card.n} onClick={()=>setTab(card.tab)}><span className="card-num">{card.n} <i>{card.icon}</i></span><strong>{card.title}</strong><p>{card.text}</p><span className="card-foot">{card.count}<b>↗</b></span></button>)}</div>
          <div className="flow-strip"><span className="flow-title">EVIDENCE PATH</span>{["Business metric","Product outcomes","AI discovery","User research","Problem definition"].map((x,i)=><span className="flow-step" key={x}><i>0{i+1}</i>{x}{i<4&&<b>→</b>}</span>)}</div>
          <div className="bias-note"><span>!</span><div><b>Keep the silence visible.</b> Public posts over-index on negative experiences; customers who never return may leave no public trace. Pair conversation signals with interviews from both repeaters and non-repeaters.</div></div>
        </>}
        {tab==="sources"&&<>
          <div className="eyebrow"><span className="eyebrow-line"/> PART 01 · AI DISCOVERY ENGINE</div><h1 className="page-title">Listen for the <em>why.</em></h1><p className="page-intro">Paste excerpts from sources you are allowed to access. The agent extracts behavioral themes, preserves counterevidence, and makes uncertainty explicit. It does not scrape websites.</p>
          <div className="two-col"><div className="panel input-panel"><div className="panel-top"><span className="tiny-label">ADD A PUBLIC SIGNAL</span><span className="step-chip">01 / INTAKE</span></div><label>Service category<select value={category} onChange={e=>setCategory(e.target.value)}><option>Deep cleaning</option><option>AC service</option><option>Plumbing</option><option>Salon at home</option><option>Appliance repair</option><option>Other core category</option></select></label><label>Where did this come from?<input value={source} onChange={e=>setSource(e.target.value)}/></label><label>Customer's words<textarea rows={7} value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Paste a public review, forum post, or excerpt here…"/></label><div className="form-foot"><span>Up to 16,000 characters · sent to OpenAI for analysis</span><button className="primary-btn" disabled={busy||draft.trim().length<5} onClick={()=>analyze("sources",draft,`Category: ${category}. Source: ${source}.`,`${category} · ${source}`,"source")}>{busy?"Analyzing…":"Analyze signal ↗"}</button></div><div className="sample-row"><span>TRY A SAMPLE</span>{samples.map((s,i)=><button key={i} onClick={()=>addSample(s)}>{s.category}</button>)}</div></div><div className="side-panel"><div className="panel-top"><span className="tiny-label">ANALYSIS LENS</span><span className="step-chip green-chip">EVIDENCE FIRST</span></div><div className="lens-item"><b>01</b><div><strong>Behavior over sentiment</strong><p>What triggers the need? What happens instead of booking?</p></div></div><div className="lens-item"><b>02</b><div><strong>Opportunity, with caveats</strong><p>Signals are compared; sample counts are not treated as prevalence.</p></div></div><div className="lens-item"><b>03</b><div><strong>Counterevidence stays visible</strong><p>Contradictions and next questions travel with each analysis.</p></div></div><div className="source-warning"><span>↗</span><div><b>Source responsibly</b><br/>Use public material you can access. No logged-in UC pages, app scraping, or personal identifiers.</div></div></div></div>
          {notice&&<div className="notice">{notice}</div>}{result?.task==="sources"&&<Analysis data={result.data}/>}<SavedList entries={entries.filter(e=>e.kind==="source")} onOpen={e=>setResult({task:"sources",data:(e.analysis||{}) as Record<string,unknown>})}/>
        </>}
        {tab==="interviews"&&<>
          <div className="eyebrow"><span className="eyebrow-line"/> PART 03 · PRIMARY RESEARCH</div><h1 className="page-title">Let people <em>complicate it.</em></h1><p className="page-intro">Synthesize notes from 5–6 interviews. Include people who did and did not repeat within 90 days, more than one service category, and total bookings. Keep identifying details out.</p>
          <div className="interview-layout"><div className="panel input-panel"><div className="panel-top"><span className="tiny-label">INTERVIEW NOTES</span><span className="step-chip">SENT TO OPENAI ON ANALYSIS</span></div><label>Participant label<input value={interviewLabel} onChange={e=>setInterviewLabel(e.target.value)} placeholder="e.g. P03 · non-repeater · AC service · 2 bookings"/></label><label>Notes<textarea rows={11} value={interview} onChange={e=>setInterview(e.target.value)} placeholder="How did the need arise? What happened after the service? What other needs came up? What did they do? What influenced repeat or non-repeat?"/></label><div className="form-foot"><span>Do not include names, addresses, contact details or booking documents.</span><button className="primary-btn" disabled={busy||interview.trim().length<10} onClick={()=>analyze("interviews",interview,interviewLabel,interviewLabel||"Interview note","interview")}>{busy?"Synthesizing…":"Synthesize notes ↗"}</button></div></div><div className="interview-guide"><span className="tiny-label">RESEARCH CHECKLIST</span>{["Recent UC booking (within 6 months)","Repeat within 90 days? Record either way","Total bookings + service category","Need discovery & source of provider","After-service expectations","Workarounds outside the app","Planned, reactive, or avoided?"].map((x,i)=><div key={x}><span>{i<3?"□":"·"}</span>{x}</div>)}<p>Research notes should be anonymized before pasting. The model separates participant statements from interpretation.</p></div></div>
          {notice&&<div className="notice">{notice}</div>}{result?.task==="interviews"&&<Analysis data={result.data}/>}<SavedList entries={entries.filter(e=>e.kind==="interview")} onOpen={e=>setResult({task:"interviews",data:(e.analysis||{}) as Record<string,unknown>})}/>
        </>}
        {tab==="planner"&&<>
          <div className="eyebrow"><span className="eyebrow-line"/> PART 05 · CUSTOMER-SIDE MVP</div><h1 className="page-title">A calmer way to <em>notice.</em></h1><p className="page-intro">Describe what is happening at home. The reflection agent can help you think through options, including waiting or handling it yourself. It will not book, message a provider, or invent a need.</p>
          <div className="planner-shell"><div className="planner-head"><div className="home-icon">⌂</div><div><span className="tiny-label">HOME CARE REFLECTION</span><h2>What has your attention today?</h2></div><span className="private-pill">SENT TO OPENAI ON ANALYSIS</span></div><textarea className="planner-input" rows={5} value={planner} onChange={e=>setPlanner(e.target.value)} placeholder="For example: My AC has been making a rattling sound for a week, but it's still cooling. Or: I can't think of anything that needs attention right now."/><div className="planner-bottom"><span>Only share what you choose. No address or booking details.</span><button className="primary-btn" disabled={busy||planner.trim().length<5} onClick={()=>analyze("planner",planner,"Help the customer reason about their stated home need without creating demand.","Home reflection","planner")}>{busy?"Thinking…":"Reflect together ↗"}</button></div>{notice&&<div className="notice">{notice}</div>}{result?.task==="planner"&&<Analysis data={result.data}/>}</div>
          <div className="guardrail-row"><div><b>01</b><span>Need comes from you</span></div><div><b>02</b><span>“Wait” is a valid option</span></div><div><b>03</b><span>No booking or account actions</span></div></div>
        </>}
        {tab==="evidence"&&<>
          <div className="eyebrow"><span className="eyebrow-line"/> AUDIT TRAIL · LOCAL STORAGE</div><h1 className="page-title">Keep the <em>receipts.</em></h1><p className="page-intro">Every analysis is saved in this browser on this device. Export the log to continue your AI Evidence Log; add human labels and corrections before sharing findings.</p>
          <div className="evidence-stats"><div><span className="tiny-label">PUBLIC SIGNALS</span><b>{counts.sources}</b><small>manually provided</small></div><div><span className="tiny-label">INTERVIEW NOTES</span><b>{counts.interviews}</b><small>locally stored</small></div><div><span className="tiny-label">PERSISTENCE</span><b>Browser</b><small>localStorage · no database</small></div></div>
          <div className="evidence-actions"><div><b>Golden set check</b><p>Hand-label ~20 items and compare the engine’s themes with your labels. Record agreement rate and failure types in your final evidence log; this prototype does not claim model accuracy without those labels.</p></div><button className="secondary-btn" onClick={exportLog} disabled={!entries.length}>Export JSON ↓</button></div>
          <div className="table-head"><span>ITEM</span><span>TYPE</span><span>ADDED</span><span>ANALYSIS</span></div>{entries.length===0?<div className="empty-state">No evidence saved yet. Start in Discovery Engine or Interview Synthesis.</div>:entries.map(e=><div className="table-row" key={e.id}><b>{e.label}</b><span className="type-pill">{e.kind}</span><span>{new Date(e.date).toLocaleDateString()}</span><button onClick={()=>{setTab(e.kind==="source"?"sources":e.kind==="interview"?"interviews":"planner");setResult({task:e.kind==="source"?"sources":e.kind==="interview"?"interviews":"planner",data:(e.analysis||{}) as Record<string,unknown>});}}>View ↗</button></div>)}
          <div className="delete-row"><span>All notes live on this device. Clearing them cannot be undone.</span><button onClick={()=>{if(confirm("Clear all locally saved material? This cannot be undone.")){setEntries([]);setResult(null);}}}>Clear workspace</button></div>
        </>}
      </div>
      <footer><span>RETURN LAB <i>·</i> URBAN COMPANY CONSUMER GROWTH</span><span>Research prototype <i>·</i> {ready?"Autosaved locally":"Loading workspace…"}</span></footer>
    </section>
  </main>;
}

function Analysis({data}:{data:Record<string,unknown>}) {
  const fields = Object.entries(data).filter(([,value])=>Array.isArray(value)&&value.length>0);
  return <div className="analysis-result"><div className="analysis-head"><span className="tiny-label">AGENT OUTPUT · REVIEW BEFORE USE</span><span className="step-chip green-chip">UNCERTAINTY QUALIFIED</span></div>{typeof data.summary==="string"&&<p className="analysis-summary">{data.summary}</p>}{typeof data.assessment==="string"&&<p className="analysis-summary">{data.assessment}</p>}{fields.map(([key,value])=><section className="result-section" key={key}><h3>{key.replace(/([A-Z])/g," $1")}</h3>{(value as unknown[]).map((item,i)=><div className="result-item" key={i}>{typeof item==="string"?<p>{item}</p>:<><b>{String((item as Record<string,unknown>).name||`Item ${i+1}`)}</b>{Object.entries(item as Record<string,unknown>).filter(([k,v])=>k!=="name"&&typeof v==="string").map(([k,v])=><p key={k}><strong>{k.replace(/([A-Z])/g," $1")}: </strong>{String(v)}</p>)}</>}</div>)}</section>)}{typeof data.problemHypothesis==="string"&&<div className="hypothesis"><span>WORKING HYPOTHESIS</span><p>{data.problemHypothesis}</p></div>}{Boolean(data.options)&&<div className="result-item"><b>Options to consider</b><p>{Array.isArray(data.options)?(data.options as unknown[]).join(" · "):String(data.options)}</p></div>}{typeof data.whyThisMayHelp==="string"&&<p className="analysis-summary">{data.whyThisMayHelp}</p>}</div>;
}

function SavedList({entries,onOpen}:{entries:Entry[];onOpen:(entry:Entry)=>void}) { if(!entries.length)return null; return <div className="saved-strip"><span className="tiny-label">RECENTLY SAVED</span>{entries.slice(0,3).map(e=><button key={e.id} onClick={()=>onOpen(e)}>{e.label}<span>↗</span></button>)}</div>; }
