export default function ContactV2() {
  return (
    <>
      <section className="border-b border-surface-300 bg-white pb-20 pt-32">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-6 text-xs font-semibold uppercase tracking-wide text-brand-green">Let&apos;s Talk</p>
          <h1 className="mb-8 text-5xl font-black leading-[1.05] tracking-tight text-text-900 md:text-7xl">
            Tell us what is
            <br />
            <span className="text-brand-green">breaking down.</span>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-text-500">
            No sales calls. No NDAs before we talk. Tell us what you are dealing with and we will give you a straight answer about whether we can help.
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-20 md:grid-cols-2">
            <div className="min-w-0">
              <iframe
                title="BTTY website inquiry"
                src="https://link.btty.ai/widget/form/2UyGBvYa8nJEOxXP3Aba"
                className="h-[690px] w-full border-0 sm:h-[650px]"
              />
              <p className="mt-4 text-sm leading-relaxed text-text-500">
                If the form doesn&apos;t load,{' '}
                <a
                  href="https://link.btty.ai/widget/form/2UyGBvYa8nJEOxXP3Aba"
                  className="font-semibold text-brand-green underline"
                >
                  open it in its own page
                </a>
                .
              </p>
            </div>

            <div className="flex flex-col gap-10">
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-brand-green">What Happens Next</p>
                <div className="flex flex-col gap-6">
                  {[
                    { step: '01', title: 'We Read It', body: 'Tony or the BTTY team reads your submission the same day. No VA. No bot.' },
                    { step: '02', title: 'Straight Answer', body: 'We will tell you within 24 hours if we can help and what we would recommend.' },
                    { step: '03', title: '15-Minute Call', body: 'If it makes sense, we hop on a quick call to scope the work. No pitch deck.' },
                    { step: '04', title: 'We Get to Work', body: 'If we agree to move forward, we move fast. First delivery within 2 weeks.' },
                  ].map(({ step, title, body }) => (
                    <div key={step} className="flex gap-6">
                      <div className="pt-1 text-xs font-bold text-brand-green">{step}</div>
                      <div>
                        <div className="mb-1 text-sm font-semibold text-text-900">{title}</div>
                        <div className="text-sm leading-relaxed text-text-500">{body}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-surface-300 pt-10">
                <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-brand-green">Direct Contact</p>
                <p className="mb-4 text-sm leading-relaxed text-text-500">Prefer email?</p>
                <a href="mailto:tcase@btownrolypoly.com" className="text-sm font-semibold text-text-900 transition-colors hover:text-brand-green">
                  tcase@btownrolypoly.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
