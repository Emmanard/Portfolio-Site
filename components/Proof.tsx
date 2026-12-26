import { openSource, proof } from "@/data";
import Reveal from "./Reveal";

const Proof = () => (
  <section id="proof" className="bg-[#0a0a0a] text-white">
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <Reveal>
        <p className="text-sm uppercase tracking-[0.2em] text-[#8b9099]">
          Proof beyond the code
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-4xl sm:text-5xl">
          Numbers from production, and pull requests anyone can read.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {proof.map((item) => (
          <div key={item.label} className="bg-[#0a0a0a] p-7">
            <p className="font-serif text-5xl text-[#c3c7cf]">{item.value}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#9aa0a9]">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <Reveal className="mt-20">
        <h3 className="font-serif text-4xl">Open source</h3>
        <p className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-sm text-[#9aa0a9]">
          {openSource.stats.map((s, i) => (
            <span key={s.label}>
              <span className="font-medium text-white">{s.value}</span>{" "}
              {s.label}
              {i < openSource.stats.length - 1 && (
                <span className="ml-2 text-[#6b7079]">·</span>
              )}
            </span>
          ))}
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9aa0a9]">
          Merged work on payments, security, compliance and real-time systems,
          mostly in fintech and Stellar projects. A selection is below, and every one
          links to its pull request.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {openSource.groups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 2) * 0.08}>
            <section className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#8b9099]">
                {group.title}
              </h4>
              <ul className="mt-4 divide-y divide-white/10">
                {group.items.map((item) => (
                  <li key={item.url} className="py-4 first:pt-0 last:pb-0">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block transition-colors hover:text-white"
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className="font-medium">{item.title}</span>
                        <span className="shrink-0 text-xs text-[#6b7079] group-hover:text-[#c3c7cf]">
                          {item.repo} ↗
                        </span>
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-[#9aa0a9]">
                        {item.description}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
        <Reveal delay={0.08} className="md:col-span-2">
          <a
            href={openSource.allUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full min-h-[10rem] flex-col justify-between rounded-2xl border border-white/25 p-6 transition-colors hover:bg-white hover:text-black"
          >
            <span className="text-xs uppercase tracking-[0.2em] opacity-60">
              Everything, not just a selection
            </span>
            <span>
              <span className="block font-serif text-4xl">
                See all merged pull requests
              </span>
              <span className="mt-2 block text-sm opacity-60">
                Every one is public on GitHub ↗
              </span>
            </span>
          </a>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Proof;
