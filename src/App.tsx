import { useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { Slime } from './components/Slime'
import experience from './data/experience.json'
import projects from './data/projects.json'
import tools from './data/tools.json'
import { isSoundOn, setSound } from './lib/sound'
import type { Thing } from './lib/things'

const row = 'grid w-full gap-x-6 gap-y-1 border-t py-3.5 text-left md:grid-cols-[1fr_1.6fr_9rem]'

function Project({ project, open, onOpen, onLook }: {
  project: (typeof projects)[number]
  open: boolean
  onOpen: () => void
  onLook: (looking: boolean) => void
}) {
  const id = `${project.slug}-details`
  return (
    <li id={project.slug}>
      <h2>
        <button
          type="button"
          data-ledge
          aria-expanded={open}
          aria-controls={id}
          onClick={onOpen}
          onPointerEnter={(event) => { if (event.pointerType === 'mouse') onLook(true) }}
          onFocus={() => onLook(true)}
          onBlur={() => onLook(false)}
          className={`group relative cursor-pointer ${row} border-transparent`}
        >
          <svg data-line aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-px h-px w-full overflow-visible fill-none stroke-ink">
            <line x2="100%" y1=".5" y2=".5" />
            <path />
          </svg>
          <span className="font-medium underline-offset-4 group-hover:underline">{project.name}</span>
          <span className="text-soft">{project.summary}</span>
          <span className="text-soft md:text-right">{project.year}</span>
        </button>
      </h2>
      <div id={id} inert={!open} className={`grid transition-[grid-template-rows] duration-500 ease-(--ease-slide) motion-reduce:transition-none ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <div className={`grid gap-x-6 pb-10 pt-2 transition duration-500 ease-(--ease-slide) motion-reduce:transition-none md:grid-cols-[1fr_1.6fr_9rem] ${open ? 'delay-75' : '-translate-y-3 opacity-0'}`}>
            <p className="mb-5 max-w-[34ch]">{project.description}</p>
            <div>
              <ul className="max-w-[52ch] list-disc space-y-2 pl-5">
                {project.built.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="mt-5 text-soft">{project.tech.join(', ')}</p>
              <p className="mt-4 flex flex-wrap gap-x-7">
                {project.links.map(({ label, href }) => <a key={href} href={href} className="py-2 underline decoration-slime decoration-[3px] underline-offset-[6px] hover:decoration-ink">{label}</a>)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

export default function App() {
  const stage = useRef<HTMLElement>(null)
  const [looking, setLooking] = useState<number | null>(null)
  const [open, setOpen] = useState<number | null>(null)
  const [sound, setSoundOn] = useState(isSoundOn)
  const current = looking ?? open

  return (
    <div className="px-[6vw] pb-16">
      <main ref={stage} className="relative">
        <div className="pt-9">
          {/* Fills the first screen, less the closed list, so that opening a project only moves what is below it. */}
          <div className="min-h-[calc(100svh-21.75rem)] pb-44">
            <header className="flex flex-wrap justify-between gap-x-8 gap-y-1">
              <p>Adrian Nnaobi, graduate cloud &amp; platform engineer</p>
              <nav aria-label="Contact" className="flex gap-7">
                <a href="mailto:nnaobiadrian@gmail.com" className="link">Email</a>
                <a href="https://github.com/Adriany2kx" className="link">GitHub</a>
                <a href="https://linkedin.com/in/adrian-nnaobi" className="link">LinkedIn</a>
                <button type="button" onClick={() => { setSound(!sound); setSoundOn(!sound) }} className="link cursor-pointer text-soft">{sound ? 'Mute' : 'Unmute'}</button>
              </nav>
            </header>
            <h1 className="mt-[9vh] max-w-[17ch] text-[clamp(2.125rem,4.6vw,4.25rem)] font-medium leading-[1.08] tracking-[-0.035em]">
              I build cloud infrastructure and the software that runs <span data-perch className="whitespace-nowrap">on it.</span>
            </h1>
          </div>
          <ul aria-label="Projects" className="pb-9" onPointerLeave={() => setLooking(null)}>
            {projects.map((project, i) => (
              <Project
                key={project.slug}
                project={project}
                open={open === i}
                onOpen={() => setOpen(open === i ? null : i)}
                onLook={(on) => setLooking(on ? i : null)}
              />
            ))}
          </ul>
        </div>
        <Slime stage={stage} row={current} shape={current === null ? null : projects[current].shape as Thing} />
      </main>

      <section className="mt-20">
        <h2 className="mb-5 text-3xl font-medium tracking-[-0.03em]">Experience</h2>
        {experience.map((item) => (
          <div key={item.role} className={`${row} border-ink`}>
            <h3 className="font-medium">{item.role}<span className="block font-normal text-soft">{item.place}</span></h3>
            <p className="max-w-[52ch] text-soft">{item.description}</p>
            <p className="text-soft md:text-right">{item.dates}</p>
          </div>
        ))}
      </section>

      <section className="mt-20">
        <h2 className="mb-5 text-3xl font-medium tracking-[-0.03em]">Tools</h2>
        {Object.entries(tools).map(([group, items]) => (
          <div key={group} className={`${row} border-ink`}>
            <h3 className="font-medium">{group}</h3>
            <p className="text-soft md:col-span-2">{items.join(', ')}</p>
          </div>
        ))}
      </section>

      <footer className="mt-20 border-t border-ink pt-4">
        <a href="mailto:nnaobiadrian@gmail.com" className="link">nnaobiadrian@gmail.com</a>
      </footer>
      <Analytics />
    </div>
  )
}
