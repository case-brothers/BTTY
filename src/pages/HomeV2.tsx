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



const readinessAreas = [["Operations","How often can routine work move forward without someone re-entering information?","Can a manager see today’s open work without asking several people for updates?","Is there a clear person and next step when a job moves between teams?","Map one job from intake to completion. Remove one duplicate entry and set an owner at each handoff."],["Sales & marketing","Does every new inquiry reach a named person who can act on it?","Are calls, emails, and web leads captured in the same place?","Can you tell which activity turns into qualified conversations or booked work?","Track one lead source from first contact to a human reply. Measure response time and inquiries with no owner."],["Customer service","Do you know who answers calls during and after business hours?","Does your team follow up on missed calls and unanswered customer emails?","Can staff find an approved answer to a common customer question without asking around?","Map staff, agent, and voicemail coverage by hour. Measure cost, missed calls and time to callback before a pilot."],["Finance","Can invoices be matched to orders without copying information between systems?","Can you see overdue payments without assembling a separate report?","Is there a documented review step before money moves or records change?","Choose a finance task that can be prepared without moving money. Keep approval with the person accountable."],["People & training","Can staff tell what AI tools they’re allowed to use in their role?","Do people get practice on their real workflows rather than only a general demo?","Is there a named person to help when someone gets stuck?","Train one team on an approved tool using a redacted example from its daily work. Check whether people can repeat it unaided."],["IT & data","Do employees have the access they need without access to information they shouldn’t see?","Do you know which apps hold customer or employee information?","Is there a documented process for reviewing and approving a new integration?","List the tools, owners, and permissions for the first pilot. Get those approved before connecting anything."],["Leadership","Has a leader named one specific business result they want from AI this quarter?","Does each pilot have an owner, time to do the work, and a definition of success?","Does leadership review results and decide what to keep, change, or stop?","Choose one sponsor, one pilot, and one baseline metric. Review the evidence before funding a wider rollout."],["AI in daily work","Are approved AI workflows used on recurring work rather than just tried once?","Do people review AI output where accuracy or judgment matters?","Do you track whether an AI workflow still helps after the initial rollout?","Pick one recurring task and agree who approves the output. Check quality, time and actual use before expanding."]] as const

const readinessChoices = ['Not in place', 'Occasional', 'Sometimes', 'Usually', 'Consistent'] as const
const bookingUrl = 'https://link.btty.ai/widget/booking/ANIqkqlsUOfycji0w2QZ'
const exampleScores = [75, 50, 25, 75, 50, 75, 50, 25]

function OperationsAssessment() {
  const [step, setStep] = useState(-1)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const questionCount = readinessAreas.length * 3
  const complete = step === readinessAreas.length
  const answered = Object.keys(answers).length
  const area = step >= 0 && !complete ? readinessAreas[step] : undefined
  const scores = readinessAreas.map(([label,,,, action], i) => {
    const responses = [answers[i * 3], answers[i * 3 + 1], answers[i * 3 + 2]].filter(v => typeof v === 'number' && v >= 0)
    return { label, action, responses, score: responses.length ? Math.round(responses.reduce((a, b) => a + b, 0) * 25 / responses.length) : null }
  })
  const rated = scores.flatMap(s => s.responses)
  const overall = rated.length ? Math.round(rated.reduce((a, b) => a + b, 0) * 25 / rated.length) : null
  const hasCompanyBaseline = scores.every(s => s.responses.length >= 2)
  const gaps = scores.filter(s => s.score !== null && s.score < 75).sort((a, b) => (a.score ?? 0) - (b.score ?? 0)).slice(0, 3)
  const unknown = scores.filter(s => s.responses.length < 3).map(s => s.label)
  const ready = area && [0, 1, 2].every(i => answers[step * 3 + i] !== undefined)

  return (
    <section id="assessment" aria-labelledby="assessment-title" className="scroll-mt-24 border-b border-[#dfe8db] bg-white py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">BTTY AI Readiness Assessment</p>
        <h2 id="assessment-title" className="mt-3 text-3xl font-black tracking-tight text-text-900 md:text-5xl">See where your company stands.</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-500">Get an overall score, see how each team is doing, and find the first changes worth making. No sign-in or email required. Answers stay in this browser tab.</p>

        {step < 0 && <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
          <div className="rounded-[1.8rem] border border-[#dfe8db] bg-[#f7fbf5] p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-text-900">24 questions across 8 areas</h3>
            <p className="mt-3 leading-relaxed text-text-500">Answer based on how work actually gets done today. If you don’t know, say so. The report will show where to check instead of treating missing information as a failure.</p>
            <button onClick={() => setStep(0)} className="mt-6 rounded-full bg-brand-green px-6 py-3 font-semibold text-white hover:bg-brand-green-light">Start the free assessment</button>
          </div>
          <div className="rounded-[1.8rem] border border-[#dfe8db] bg-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-green">Sample report · illustrative</p>
            <h3 className="mt-2 text-2xl font-bold text-text-900">53 / 100 overall</h3>
            <div className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">{readinessAreas.map(([label], i) => <p key={label} className="flex justify-between gap-3 text-sm text-text-700"><span>{label}</span><strong>{exampleScores[i]}</strong></p>)}</div>
            <p className="mt-5 text-text-500"><strong>First move:</strong> Give every missed call a callback owner. Compare the response time before and after one week.</p>
          </div>
        </div>}

        {area && <div className="mt-8 max-w-3xl rounded-[1.8rem] border border-[#dfe8db] bg-[#f7fbf5] p-5 sm:p-8">
          <div className="flex flex-wrap justify-between gap-2 text-sm text-text-700"><p>Area {step + 1} of {readinessAreas.length}</p><p>{answered} of {questionCount} answered</p></div>
          <progress className="mt-2 h-2 w-full accent-brand-green" value={answered} max={questionCount} aria-label="Questions answered" />
          <h3 className="mt-4 text-2xl font-bold text-text-900">{area[0]}</h3>
          <div className="mt-5 space-y-5">
            {[area[1], area[2], area[3]].map((q, i) => {
              const key = step * 3 + i
              return <label key={key} className="block font-semibold text-text-900">{q}
                <select className="mt-2 block w-full rounded-xl border border-[#dfe8db] bg-white p-3" value={answers[key] ?? ''} onChange={e => { const value = Number(e.target.value); setAnswers(prev => ({ ...prev, [key]: value })) }}>
                  <option value="" disabled>Choose an answer</option>
                  {readinessChoices.map((choice, value) => <option key={choice} value={value}>{choice}</option>)}
                  <option value="-1">Not sure / not applicable</option>
                </select>
              </label>
            })}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => setStep(step - 1)} className="rounded-full border border-[#d9e8d5] bg-white px-6 py-3 font-semibold text-text-700">Back</button>
            <button onClick={() => setStep(step + 1)} disabled={!ready} className="rounded-full bg-brand-green px-6 py-3 font-semibold text-white disabled:opacity-50">{step === readinessAreas.length - 1 ? 'See my report' : 'Next area'}</button>
          </div>
        </div>}

        {complete && <div aria-live="polite" className="mt-8 rounded-[1.8rem] border border-[#dfe8db] bg-[#f7fbf5] p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-green">Your AI readiness report</p>
          <h3 className="mt-2 text-3xl font-bold text-text-900">{overall === null ? 'Not enough information to score' : hasCompanyBaseline ? overall + ' / 100 overall' : 'Preliminary results'}</h3>
          <p className="mt-3 text-text-500">Based on {rated.length} rated answers out of {questionCount}. This is a self-reported baseline, not a benchmark or a certification. Unknowns aren’t counted as zero. A company-wide score needs at least two rated answers in each area.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">{scores.map(s => <div key={s.label} className="rounded-xl border border-[#dfe8db] bg-white p-4"><div className="flex justify-between gap-3 font-semibold"><span>{s.label}</span><span>{s.score === null ? 'Not scored' : s.score + ' / 100'}</span></div>{s.score !== null && <progress className="mt-2 h-2 w-full accent-brand-green" value={s.score} max="100" aria-label={s.label + ' score'} />}<p className="mt-1 text-sm text-text-500">{s.responses.length} of 3 rated</p></div>)}</div>
          <h4 className="mt-7 text-xl font-bold text-text-900">What to do first</h4>
          {gaps.length ? <ol className="mt-3 list-decimal space-y-3 pl-5 text-text-700">{gaps.map(s => <li key={s.label}><strong>{s.label}:</strong> {s.action}</li>)}</ol> : <p className="mt-3 text-text-700">{rated.length ? 'Verify what’s working. Pick a process you rated highly, check real examples for a week, and document it so another team can repeat it.' : 'Review one recent job or inquiry with the person who handled it. Then come back and rate the steps you can verify.'}</p>}
          {unknown.length > 0 && <p className="mt-4 text-sm text-text-500"><strong>Check with your team:</strong> {unknown.join(', ')}.</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={bookingUrl} className="rounded-full bg-brand-green px-6 py-3 font-semibold text-white">Book a walkthrough</a>
            <button onClick={() => setStep(readinessAreas.length - 1)} className="rounded-full border border-[#d9e8d5] bg-white px-6 py-3 font-semibold text-text-700">Review answers</button>
            <button onClick={() => { setAnswers({}); setStep(-1) }} className="rounded-full border border-[#d9e8d5] bg-white px-6 py-3 font-semibold text-text-700">Start over</button>
          </div>
          <details className="mt-5 text-sm text-text-500"><summary className="cursor-pointer font-semibold">How scoring works</summary><p className="mt-2">The five choices are worth 0, 25, 50, 75 or 100 points. Each result is the rounded average of its rated answers. The first three recommendations come from the lowest-scoring areas below 75.</p></details>
        </div>}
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

      <section id="team-certification" aria-labelledby="team-certification-title" className="scroll-mt-24 border-b border-[#dfe8db] bg-[#f7fbf5] py-14 md:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">Team training &amp; certification prep</p>
            <h2 id="team-certification-title" className="mt-3 text-3xl font-black tracking-tight text-text-900 md:text-4xl">Get your team ready for AI certification.</h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-500">Your company assessment tells you where to start. Then we train your people on the work they do, give them hands-on practice, and check what they can do on their own.</p>
            <p className="mt-3 max-w-3xl text-text-500">If a formal credential matters to you, we’ll agree on the certification and its requirements before training starts. The company assessment doesn’t award a credential.</p>
          </div>
          <a href={bookingUrl} className="justify-self-start rounded-full bg-brand-green px-6 py-3 text-center font-semibold text-white hover:bg-brand-green-light">Talk about team certification</a>
        </div>
      </section>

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
