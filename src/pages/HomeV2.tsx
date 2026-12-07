import { useState } from 'react'
import MeetTheTeam from '../components/MeetTheTeam'

const services = [
  { number: '01', title: 'Follow up. Win more work.', body: 'Help missed calls, estimate requests, and good conversations turn into next steps. Keep leads organized so people do not get forgotten.' },
  { number: '02', title: 'Take the repeat work off your plate.', body: 'Connect the forms, inboxes, paperwork, and reminders you use every day. Less copying things twice. More time for the work only you can do.' },
  { number: '03', title: 'Get that stuck project moving.', body: 'The useful idea you keep putting off might not need another app. It might need someone to listen, figure it out with you, and build it.' },
]

function IntroVideo() {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className="mx-auto w-full max-w-[340px]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] border border-[#dfe8db] bg-brand-dark shadow-[0_24px_80px_rgba(29,107,67,0.15)]">
        {playing ? (
          <iframe className="absolute inset-0 h-full w-full" src="https://www.youtube-nocookie.com/embed/Yt0kXfPP-Cc?playsinline=1&rel=0" title="Tony Case introduces BTTY: Tell me what to get off your plate" allow="encrypted-media; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full text-white focus-visible:outline-4 focus-visible:outline-offset-[-6px] focus-visible:outline-white" aria-label="Load Tony’s BTTY introduction video">
            <img src="https://i.ytimg.com/vi/Yt0kXfPP-Cc/hqdefault.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
            <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl text-brand-green shadow-xl group-hover:scale-105 motion-reduce:transform-none" aria-hidden="true">▶</span>
            <span className="absolute inset-x-5 bottom-8 text-center text-lg font-bold">Meet Tony. Meet BTTY.</span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 text-center text-sm text-text-500">A quick introduction, in Tony’s words.<br /><a href="https://www.youtube.com/shorts/Yt0kXfPP-Cc" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold text-brand-green underline underline-offset-4">Watch on YouTube</a></figcaption>
    </figure>
  )
}


const assessmentAreas = [
  { label: 'Email and shared inboxes', question: 'Does every request in the shared inbox have an owner and a due date?', pilot: 'Give one shared inbox a clear owner for each request and a daily follow-up list.', measure: 'Count requests still unassigned at the end of each day.' },
  { label: 'Phone coverage', question: 'Do you know who answers during and after hours, and who calls back when nobody picks up?', pilot: 'Map who answers by hour (staff, agent, or voicemail), what coverage costs, and who owns callbacks.', measure: 'Track missed calls, callback time, and the cost of your current coverage.' },
  { label: 'Handoffs and repeat work', question: 'Can the next person tell what’s been done and what they need to do without asking around?', pilot: 'Pick one handoff and give the receiving team a named owner, a checklist, and a clear next step.', measure: 'Track the time from handoff to acceptance and how often work gets sent back.' },
] as const

function OperationsAssessment() {
  const [area, setArea] = useState(0)
  const [practice, setPractice] = useState('unknown')
  const [result, setResult] = useState<{ area: number; practice: string; hours: number | null } | null>(null)
  const item = result ? assessmentAreas[result.area] : null

  return (
    <section id="assessment" aria-labelledby="assessment-title" className="scroll-mt-24 border-b border-[#dfe8db] bg-white py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">BTTY Operations Assessment</p>
        <h2 id="assessment-title" className="mt-3 text-3xl font-black tracking-tight text-text-900 md:text-5xl">Where is your team losing time?</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-500">Pick one area. Get a practical next step and a way to measure it. No email required. Your answers aren’t sent or saved.</p>
        <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
          <form className="space-y-5 rounded-[1.8rem] border border-[#dfe8db] bg-[#f7fbf5] p-6" onSubmit={e => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            const people = Number(data.get('people'))
            const minutes = Number(data.get('minutes'))
            setResult({ area, practice, hours: area === 0 && people > 0 && minutes > 0 ? people * minutes * 5 / 60 : null })
          }}>
            <label className="block font-semibold text-text-900">Where should we start?
              <select className="mt-2 block w-full rounded-xl border border-[#dfe8db] bg-white p-3" value={area} onChange={e => { setArea(Number(e.target.value)); setPractice('unknown'); setResult(null) }}>
                {assessmentAreas.map((a, i) => <option key={a.label} value={i}>{a.label}</option>)}
              </select>
            </label>
            <label className="block font-semibold text-text-900">{assessmentAreas[area].question}
              <select className="mt-2 block w-full rounded-xl border border-[#dfe8db] bg-white p-3" value={practice} onChange={e => { setPractice(e.target.value); setResult(null) }}>
                <option value="unknown">Not sure yet</option><option value="no">Not consistently</option><option value="yes">Yes, consistently</option>
              </select>
            </label>
            {area === 0 && <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-text-900">People doing inbox triage (optional)
                <input name="people" type="number" min="1" max="10000" inputMode="numeric" className="mt-2 block w-full rounded-xl border border-[#dfe8db] bg-white p-3" onChange={() => setResult(null)} />
              </label>
              <label className="block text-sm font-semibold text-text-900">Minutes per person per day (optional)
                <input name="minutes" type="number" min="1" max="1440" inputMode="numeric" className="mt-2 block w-full rounded-xl border border-[#dfe8db] bg-white p-3" onChange={() => setResult(null)} />
              </label>
            </div>}
            <button type="submit" className="rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white hover:bg-brand-green-light">Show my result</button>
          </form>
          <div aria-live="polite" className="rounded-[1.8rem] border border-[#dfe8db] bg-white p-6">
            {item && result ? <>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green">Your assessment result</p>
              <h3 className="mt-3 text-2xl font-bold text-text-900">{result.practice === 'yes' ? 'Verify what’s working' : result.practice === 'unknown' ? 'Start by measuring' : 'Fix one gap first'}</h3>
              <p className="mt-4 text-text-500">{result.practice === 'yes' ? 'Don’t replace a process that already works. Check the numbers for a week and look for exceptions.' : result.practice === 'unknown' ? 'Watch a few real requests from start to finish before changing tools.' : item.pilot}</p>
              <p className="mt-4 text-text-500"><strong>What to measure:</strong> {item.measure}</p>
              {result.hours !== null && <p className="mt-4 text-text-500"><strong>{Number(result.hours.toFixed(1)).toLocaleString()} team-hours per five-day week</strong> on inbox triage at the pace you entered. This is current time, not a savings estimate.</p>}
            </> : <>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green">Sample result · illustrative</p>
              <h3 className="mt-3 text-2xl font-bold text-text-900">4 people. 30 minutes a day each.</h3>
              <p className="mt-4 text-text-500">That’s <strong>10 team-hours a week</strong> sorting email, over five workdays. That’s the starting point, not a promise of savings.</p>
              <p className="mt-4 text-text-500"><strong>First change:</strong> Give every new request a named owner. <strong>What it looks like on the other side:</strong> Staff see who has the next step and a manager can spot what’s still waiting.</p>
              <p className="mt-4 text-text-500"><strong>Measure it:</strong> Compare unassigned requests and time to first reply before and after the pilot.</p>
            </>}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function HomeV2() {
  return (
    <>
      <section className="border-b border-[#dfe8db] bg-[linear-gradient(150deg,#edf7e9_0%,#ffffff_70%)] pb-16 pt-32 md:pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="mb-6 text-sm font-bold uppercase tracking-[0.18em] text-brand-green">Faith First!</p>
            <p className="mb-3 text-sm font-semibold text-brand-green">Your AI Operations Partner</p>
            <h1 className="text-4xl font-black leading-[1.02] tracking-[-0.045em] text-text-900 sm:text-5xl lg:text-6xl">Give your team more time to do the work you hired them to do.</h1>
            <blockquote className="mt-7 border-l-4 border-brand-green pl-5">
              <p className="text-xl font-semibold leading-relaxed text-text-900">“I belong to Jesus Christ, and so does this business.”</p>
              <footer className="mt-2 text-sm text-text-500">Tony Case, founder of BTTY</footer>
            </blockquote>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-500">See where requests stall, who owns the next step, and which change is worth making first. We build around the systems you already use, train the people doing the work, and check what improved before we expand.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#assessment" className="rounded-full bg-brand-green px-7 py-4 text-sm font-semibold text-white hover:bg-brand-green-light">Take the operations assessment</a>
              <a href="#examples" className="rounded-full border border-[#d9e8d5] bg-white px-7 py-4 text-sm font-semibold text-text-700 hover:text-brand-green">See the agent at work</a>
            </div>
          </div>
          <IntroVideo />
        </div>
      </section>

      <OperationsAssessment />

      <section id="ai-operations" aria-labelledby="ai-operations-heading" className="scroll-mt-24 border-b border-[#e4ece1] bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">Better Today Than Yesterday</p>
            <h2 id="ai-operations-heading" className="mt-3 text-3xl font-black tracking-tight text-text-900 md:text-5xl">Your AI Operations Partner</h2>
            <p className="mt-5 text-lg leading-relaxed text-text-500">Give your team more time to do the work you hired them to do. We work with leadership and staff to choose what to improve, build it around the systems that already work, and train the people who will use it.</p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            <article className="flex flex-col rounded-2xl border border-[#dfe8db] bg-[#f7fbf5] p-6">
              <h3 className="text-xl font-bold text-text-900">Workflow Pilot</h3>
              <p className="mt-3 grow leading-relaxed text-text-500">Start with one process and one team. Measure how it works today, test the improvement, and review what changed. You get a defined scope and price before we start.</p>
              <a href="/contact" className="mt-5 font-semibold text-brand-green underline underline-offset-4">Discuss a pilot</a>
            </article>
            <article className="flex flex-col rounded-2xl border border-[#dfe8db] bg-white p-6">
              <h3 className="text-xl font-bold text-text-900">Ongoing AI Operations</h3>
              <p className="mt-3 grow leading-relaxed text-text-500">Work with us to choose priorities, implement approved changes, train staff by role, and review results together. We agree up front on what we’ll own and support.</p>
              <a href="/contact" className="mt-5 font-semibold text-brand-green underline underline-offset-4">Talk about ongoing support</a>
            </article>
            <article className="flex flex-col rounded-2xl border border-[#dfe8db] bg-white p-6">
              <h3 className="text-xl font-bold text-text-900">Custom Engagement</h3>
              <p className="mt-3 grow leading-relaxed text-text-500">Need company-wide AI training, a website refresh, or work across multiple teams or locations? We’ll scope the pieces you need, in the order that makes sense, and quote them separately.</p>
              <a href="mailto:tony@btty.ai?subject=BTTY%20custom%20engagement" className="mt-5 font-semibold text-brand-green underline underline-offset-4">Request a custom proposal</a>
            </article>
          </div>
        </div>
      </section>

      <MeetTheTeam />

      <section id="services" className="scroll-mt-24 border-b border-[#e4ece1] bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">What we do</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-black tracking-tight text-text-900 md:text-5xl">Start with the problem.<br />Build what actually helps.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">{services.map(({ number, title, body }) => <article key={number} className="rounded-[1.8rem] border border-[#e4ece1] bg-[#f8fbf7] p-7"><span className="text-sm font-bold text-brand-green">{number}</span><h3 className="mt-5 text-2xl font-bold leading-tight text-text-900">{title}</h3><p className="mt-4 leading-relaxed text-text-500">{body}</p></article>)}</div>
        </div>
      </section>

      <section id="examples" className="scroll-mt-24 border-b border-[#e4ece1] bg-[#f7fbf5] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">Examples, not buzzwords</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-text-900 md:text-5xl">Here’s what that can look like.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-[1.8rem] border border-[#dfe8db] bg-white p-7 md:col-span-2 md:p-9">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green">Live voice demo</p>
              <h3 className="mt-4 text-3xl font-bold text-text-900">Talk to the BTTY Agent</h3>
              <p className="mt-4 max-w-2xl leading-relaxed text-text-500">Tell it your business and your town, then ask a question one of your customers would ask.</p>
              <a href="https://agent.btty.ai/try" className="mt-6 inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white hover:bg-brand-green-light">Try the voice agent</a>
            </article>
            <article className="rounded-[1.8rem] border border-[#dfe8db] bg-white p-7"><p className="text-xs font-bold uppercase tracking-wider text-brand-green">A project we built</p><h3 className="mt-4 text-2xl font-bold text-text-900">Church bells, with a simpler way to run them.</h3><p className="mt-4 leading-relaxed text-text-500">For Trafalgar Community Church, we helped restore the bell system and built scheduling and remote controls. A practical project for a real community.</p><a href="https://www.youtube.com/watch?v=FAKrOf4Tjfk" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block font-semibold text-brand-green underline underline-offset-4">Watch the bell project</a></article>
            <article className="rounded-[1.8rem] border border-[#dfe8db] bg-white p-7"><p className="text-xs font-bold uppercase tracking-wider text-brand-green">An example workflow</p><h3 className="mt-4 text-2xl font-bold text-text-900">A missed call gets a next step.</h3><ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-text-500"><li>A customer calls while you’re busy.</li><li>A text gives them a way to request an estimate.</li><li>The request and a reminder help you follow up.</li></ol><p className="mt-5 text-sm text-text-500">We fit the workflow to how your business works.</p><a href="/evenings" className="mt-4 inline-block font-semibold text-brand-green underline underline-offset-4">See what happens when you miss a call</a></article>
          </div>
        </div>
      </section>

      <section id="how" className="scroll-mt-24 border-b border-[#e4ece1] bg-white py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 md:grid-cols-[1.4fr_1fr]">
          <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">Your online presence matters, too</p><h2 className="mt-4 text-3xl font-black tracking-tight text-text-900">Websites are part of the picture.</h2><p className="mt-4 leading-relaxed text-text-500">Need a clearer website or want to know how your business looks online? Start with our free business grader, or explore our website services. They’re part of what we do, not the whole story.</p></div>
          <div className="flex flex-wrap gap-4"><a href="/scan" className="rounded-full border border-[#d9e8d5] px-6 py-4 text-sm font-semibold text-brand-green hover:bg-[#f7fbf5]">Grade my business free</a><a href="/websites" className="rounded-full border border-[#d9e8d5] px-6 py-4 text-sm font-semibold text-text-700 hover:bg-[#f7fbf5]">Explore websites</a></div>
        </div>
      </section>

      <section className="bg-brand-dark py-20">
        <div className="mx-auto max-w-3xl px-6 text-center"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Let’s start with one thing</p><h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white md:text-5xl">What would you love to get off your plate?</h2><p className="mt-6 text-lg leading-relaxed text-white/85">Tell me the one thing you’d love to take off your plate, and that’s where we’ll start.</p><a href="/contact" className="mt-8 inline-block rounded-full bg-white px-8 py-4 text-sm font-semibold text-brand-dark hover:bg-surface-200">Talk with Tony</a><a href="https://link.btty.ai/widget/booking/ANIqkqlsUOfycji0w2QZ" className="mt-4 inline-block rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white hover:bg-white/10 sm:ml-4 sm:mt-8">Book a call</a></div>
      </section>
    </>
  )
}
