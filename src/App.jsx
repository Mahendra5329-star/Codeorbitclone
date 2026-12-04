import { useMemo, useState } from 'react'
import {
  ArrowRight, ArrowUpRight, Menu, X, Code2, BrainCircuit, Database,
  Palette, BriefcaseBusiness, Clock3, ChevronDown, Play, Star,
  CheckCircle2, Search, Sparkles, GraduationCap, Laptop, Trophy,
  Github, Linkedin, Instagram, Mail, Plus, Minus, Rocket, BookOpen,
  Users, MessageCircle, Zap
} from 'lucide-react'

const paths = [
  { title: 'Full Stack Web Development', category: 'Development', duration: '6 months', level: 'Beginner to advanced', description: 'Build modern websites and full-stack applications with hands-on projects.', icon: Code2, tone: 'from-indigo-100 to-blue-200', symbol: '</>' },
  { title: 'Data Science & Machine Learning', category: 'Data & AI', duration: '5 months', level: 'Beginner friendly', description: 'Work with data, Python and machine learning to solve real-world problems.', icon: BrainCircuit, tone: 'from-violet-100 to-fuchsia-200', symbol: 'AI' },
  { title: 'Data Analytics', category: 'Data & AI', duration: '4 months', level: 'Beginner friendly', description: 'Turn raw information into clear insights, dashboards and decisions.', icon: Database, tone: 'from-emerald-100 to-teal-200', symbol: '▥' },
  { title: 'Product Design & UI/UX', category: 'Design', duration: '3 months', level: 'All levels', description: 'Research, prototype and design intuitive digital experiences.', icon: Palette, tone: 'from-rose-100 to-orange-200', symbol: '✳' },
  { title: 'Java & Problem Solving', category: 'Development', duration: '3 months', level: 'Core foundations', description: 'Build strong programming fundamentals and sharpen your logic.', icon: Code2, tone: 'from-amber-100 to-orange-200', symbol: '☕' },
  { title: 'Career Readiness', category: 'Career', duration: '4 weeks', level: 'All levels', description: 'Prepare for interviews, communicate clearly and present your work.', icon: BriefcaseBusiness, tone: 'from-slate-200 to-indigo-200', symbol: '↗' },
]

const faqs = [
  ['Do I need prior coding experience?', 'No. Several learning paths are designed for beginners and start with the fundamentals. Check the level listed on each path before choosing.'],
  ['Can I learn at my own pace?', 'This demo presents a self-paced learning experience. A production learning platform would connect course progress to a student account.'],
  ['Will I build projects?', 'Yes, the learning paths are designed around practical exercises and portfolio-style projects so you can apply what you learn.'],
  ['Does this website process enrollments?', 'Not yet. This is a front-end portfolio project. Enrollment, authentication, payments and course delivery would need a secure backend.'],
]

function Brand() {
  return <a href="#home" className="flex items-center gap-2 font-display text-[23px] font-extrabold tracking-tight text-ink"><span className="grid h-8 w-8 place-items-center rounded-xl bg-violet text-lg text-white">C</span>code<span className="-ml-2 text-violet">orbit</span></a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Programs', '#programs'], ['Why CodeOrbit', '#why'], ['Projects', '#projects'], ['Reviews', '#reviews'], ['FAQs', '#faqs']]
  return <>
    <div className="bg-ink px-4 py-2 text-center text-xs font-medium text-white">Build skills that move you forward <a className="ml-2 font-bold text-violet-200 underline underline-offset-4" href="#programs">Explore learning paths ↗</a></div>
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Brand />
        <nav className="hidden items-center gap-8 text-[13px] font-semibold text-slate-600 lg:flex">
          {links.map(([label, href]) => <a key={label} className="transition hover:text-violet" href={href}>{label}</a>)}
          <a href="#programs" className="flex items-center gap-1">Explore <ChevronDown size={14}/></a>
        </nav>
        <div className="hidden items-center gap-5 lg:flex"><a href="#contact" className="text-sm font-bold text-ink">Log in</a><a href="#programs" className="rounded-lg bg-ink px-5 py-3 text-xs font-bold text-white transition hover:bg-violet">Explore programs <ArrowUpRight className="ml-2 inline" size={14}/></a></div>
        <button onClick={() => setOpen(!open)} className="rounded-lg border border-slate-200 p-2 lg:hidden" aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <nav className="border-t border-slate-100 bg-white px-6 py-5 shadow-soft lg:hidden">{links.map(([label, href]) => <a onClick={() => setOpen(false)} className="block border-b border-slate-100 py-3 text-sm font-semibold" key={label} href={href}>{label}</a>)}<a onClick={() => setOpen(false)} className="mt-4 inline-flex rounded-lg bg-violet px-5 py-3 text-sm font-bold text-white" href="#programs">Explore programs</a></nav>}
    </header>
  </>
}

function Hero() {
  return <section id="home" className="hero-bg overflow-hidden">
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
      <div className="relative z-10">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white/80 px-3 py-2 text-[10px] font-extrabold tracking-[.18em] text-violet"><span className="h-2 w-2 rounded-full bg-emerald-400"/> LEARN • BUILD • GROW</div>
        <h1 className="max-w-2xl font-display text-[42px] font-extrabold leading-[1.08] tracking-[-.055em] text-ink sm:text-5xl lg:text-[64px]">Your ambition deserves a <span className="text-gradient">bigger playground.</span></h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">Learn in-demand tech skills with structured programs, practical projects and a community that helps you keep moving forward.</p>
        <div className="mt-8 flex flex-wrap items-center gap-4"><a href="#programs" className="rounded-xl bg-violet px-6 py-4 text-sm font-bold text-white shadow-lg shadow-violet/20 transition hover:-translate-y-1">Explore learning paths <ArrowRight className="ml-5 inline" size={17}/></a><a href="#why" className="flex items-center gap-3 text-sm font-bold text-ink"><span className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-violet"><Play size={14} fill="currentColor"/></span> See how it works</a></div>
        <div className="mt-12 flex items-center gap-4"><div className="flex -space-x-2">{['A','R','M','+'].map((x,i)=><span key={i} className={`grid h-9 w-9 place-items-center rounded-full border-2 border-white text-[10px] font-bold ${['bg-violet-100 text-violet','bg-orange-100 text-orange-700','bg-emerald-100 text-emerald-700','bg-ink text-white'][i]}`}>{x}</span>)}</div><div><p className="text-xs font-bold text-ink">Small steps. Real progress.</p><p className="mt-1 text-[11px] text-slate-500">Build skills one project at a time</p></div></div>
      </div>

      <div className="relative mx-auto flex min-h-[380px] w-full max-w-[540px] items-center justify-center sm:min-h-[460px]">
        <div className="absolute h-[340px] w-[340px] rounded-full border border-violet-100 sm:h-[430px] sm:w-[430px]"/><div className="absolute h-[280px] w-[420px] rotate-[-25deg] rounded-[50%] border border-violet-100"/>
        <div className="relative z-10 w-[88%] max-w-[420px] -rotate-2 overflow-hidden rounded-2xl bg-[#1d1c34] shadow-2xl shadow-indigo-950/25">
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/[.06] px-5 py-4"><span className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-rose-400"/><i className="h-2 w-2 rounded-full bg-amber-300"/><i className="h-2 w-2 rounded-full bg-emerald-400"/></span><span className="ml-2 text-[10px] text-slate-400">your_next_chapter.js</span><span className="ml-auto text-[9px] font-bold text-emerald-300">● LIVE</span></div>
          <div className="space-y-3 px-6 py-7 font-mono text-[11px] leading-5 sm:text-xs"><p><span className="mr-5 text-slate-600">01</span><span className="text-violet-300">const</span> future = {'{}'}</p><p><span className="mr-5 text-slate-600">02</span>future.skills = [</p><p><span className="mr-5 text-slate-600">03</span><span className="ml-6 text-emerald-300">'Problem Solving',</span></p><p><span className="mr-5 text-slate-600">04</span><span className="ml-6 text-emerald-300">'Web Development',</span></p><p><span className="mr-5 text-slate-600">05</span><span className="ml-6 text-emerald-300">'Creative Thinking'</span></p><p><span className="mr-5 text-slate-600">06</span>]</p><p><span className="mr-5 text-slate-600">07</span><span className="text-violet-300">return</span> future.build()</p><div className="mt-5 rounded-lg bg-emerald-400/10 px-4 py-3 text-[10px] text-emerald-300">✓ Your next project is waiting to happen</div></div>
        </div>
        <div className="absolute right-0 top-10 z-20 flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-soft sm:-right-2"><span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-50 text-emerald-600"><Zap size={18}/></span><div><p className="text-[11px] font-extrabold">You're progressing!</p><p className="mt-1 text-[9px] text-slate-500">One step at a time</p></div><span className="text-xs font-bold text-emerald-600">+1</span></div>
        <div className="absolute bottom-8 left-0 z-20 flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-soft sm:-left-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-orange-50 text-orange-500"><Sparkles size={18}/></span><div><p className="text-[11px] font-extrabold">Make it real</p><p className="mt-1 text-[9px] text-slate-500">Learn by building projects</p></div></div>
        <span className="absolute bottom-16 right-7 text-4xl text-violet-300">✳</span>
      </div>
    </div>
  </section>
}

function Stats() {
  const stats = [['01','Choose a direction'],['02','Learn by doing'],['03','Build your portfolio'],['04','Keep growing']]
  return <div className="mx-auto grid max-w-7xl grid-cols-2 border-y border-slate-100 px-5 py-7 sm:grid-cols-4 lg:px-8">{stats.map(([n,t])=><div key={n} className="px-4 py-2 first:pl-0"><p className="font-display text-2xl font-extrabold text-violet">{n}</p><p className="mt-1 text-xs text-slate-500">{t}</p></div>)}</div>
}
function Programs() {
  const [filter, setFilter] = useState('All paths')
  const [query, setQuery] = useState('')
  const filters = ['All paths','Development','Data & AI','Design','Career']
  const shown = useMemo(() => paths.filter(p => (filter === 'All paths' || p.category === filter) && `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(query.toLowerCase())), [filter, query])
  return <section id="programs" className="bg-[#faf9fd] py-24">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow">FIND YOUR DIRECTION</p><h2 className="section-title mt-4 max-w-2xl">A learning path for <span className="text-gradient">what's next.</span></h2></div><p className="max-w-sm text-sm leading-7 text-slate-500">Explore practical learning tracks designed to help you go from curious beginner to confident builder.</p></div>
      <div className="mt-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={`rounded-lg border px-4 py-2.5 text-xs font-bold transition ${filter===f?'border-ink bg-ink text-white':'border-slate-200 bg-white text-slate-600 hover:border-violet hover:text-violet'}`}>{f}</button>)}</div>
        <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-slate-400"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search programs..." className="w-full bg-transparent py-3 text-xs text-ink outline-none md:w-48"/></label>
      </div>
      <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((p,i)=>{const Icon=p.icon;return <article key={p.title} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-soft"><div className={`relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br ${p.tone}`}><span className="absolute left-5 top-5 text-[9px] font-extrabold tracking-[.15em] text-slate-600">{i===0?'FEATURED PATH':p.category.toUpperCase()}</span><div className="absolute h-44 w-44 translate-x-20 translate-y-12 rounded-full border border-white/70"/><div className="absolute h-32 w-32 -translate-x-24 -translate-y-10 rounded-full border border-white/70"/><span className="relative font-display text-5xl font-extrabold text-slate-700/80">{p.symbol}</span><span className="absolute bottom-4 right-5 rounded-xl bg-white/70 p-2 text-slate-700"><Icon size={20}/></span></div><div className="p-6"><div className="flex items-center justify-between text-[9px] font-extrabold tracking-wider text-slate-400"><span>{p.category.toUpperCase()}</span><span className="flex items-center gap-1"><Clock3 size={12}/>{p.duration}</span></div><h3 className="mt-3 font-display text-lg font-extrabold tracking-tight text-ink">{p.title}</h3><p className="mt-2 min-h-[48px] text-xs leading-6 text-slate-500">{p.description}</p><div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-[10px] text-slate-400">{p.level}</span><a href="#contact" className="flex items-center gap-1 text-xs font-extrabold text-violet">Explore <ArrowUpRight size={14}/></a></div></div></article>})}
      </div>
      {shown.length===0 && <p className="py-14 text-center text-sm text-slate-500">No programs found. Try another search.</p>}
    </div>
  </section>
}

function Why() {
  const items = [
    [Laptop,'Learn by building','Turn concepts into practice with guided challenges and portfolio-ready projects.'],
    [BookOpen,'Follow a clear roadmap','Move through topics in a thoughtful order and know what to focus on next.'],
    [Users,'Grow with a community','Share progress, exchange ideas and stay motivated alongside other learners.'],
    [Trophy,'Celebrate real progress','Track milestones and build confidence with every new skill you develop.'],
  ]
  return <section id="why" className="py-24"><div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:items-center lg:px-8"><div><p className="eyebrow">A BETTER WAY TO LEARN</p><h2 className="section-title mt-4">Don't just study it.<br/><span className="text-gradient">Make it yours.</span></h2><p className="mt-6 max-w-lg text-sm leading-8 text-slate-500">Real progress comes from doing. CodeOrbit brings structured learning and hands-on practice together, helping you turn new knowledge into skills you can demonstrate.</p><a href="#projects" className="mt-8 inline-flex items-center gap-4 rounded-lg bg-ink px-5 py-4 text-xs font-bold text-white">Discover the project approach <ArrowRight size={16}/></a></div><div className="divide-y divide-slate-100 border-y border-slate-100">{items.map(([Icon,title,desc],i)=><div key={title} className="grid grid-cols-[48px_1fr_24px] items-center gap-4 py-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-lilac text-violet"><Icon size={20}/></span><div><h3 className="font-display text-base font-extrabold">{title}</h3><p className="mt-1 text-xs leading-6 text-slate-500">{desc}</p></div><span className="text-[10px] text-slate-300">0{i+1}</span></div>)}</div></div></section>
}

function Projects() {
  const projects = ['Personal portfolio website','Weather dashboard','Task manager application']
  return <section id="projects" className="bg-[#f8f7fb] py-24"><div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8"><div className="overflow-hidden rounded-2xl bg-[#211f3a] text-white shadow-soft"><div className="flex justify-between border-b border-white/10 px-6 py-4 text-[9px] tracking-[.15em] text-violet-200"><span>CODEORBIT / PROJECT LAB</span><span className="text-emerald-300">● READY</span></div><div className="p-8 sm:p-10"><p className="text-[9px] font-bold tracking-[.2em] text-violet-200">YOUR IDEAS, IN ACTION</p><h3 className="mt-3 font-display text-4xl font-extrabold leading-none tracking-tight">Build. Break.<br/>Learn. Repeat.</h3><div className="mt-8 space-y-2">{projects.map((p,i)=><div key={p} className="rounded-lg border border-white/10 bg-white/[.06] px-4 py-3 text-xs text-slate-200"><span className="mr-4 text-violet-200">0{i+1}</span>{p}</div>)}</div></div><div className="flex justify-between border-t border-white/10 px-6 py-4 text-[9px] tracking-widest text-slate-400"><span>PROJECT STATUS</span><span className="font-bold text-emerald-300">READY TO CREATE ↗</span></div></div><div><p className="eyebrow">FROM THEORY TO PRACTICE</p><h2 className="section-title mt-4">Let your projects tell <span className="text-gradient">your story.</span></h2><p className="mt-6 text-sm leading-8 text-slate-500">Every project is a chance to experiment, solve a problem and show what you can do. Start small, keep improving and make your progress visible.</p><a href="#programs" className="mt-7 inline-flex items-center gap-3 text-sm font-extrabold text-ink">Find a path to get started <ArrowRight size={17} className="text-violet"/></a></div></div></section>
}

function Reviews() {
  const quotes = [
    ['“The best way to learn is to keep building. Every small project taught me something new.”','A learner mindset'],
    ['“A clear roadmap makes a big goal feel like a set of achievable steps.”','A builder mindset'],
    ['“Progress is not about knowing everything. It is about staying curious.”','A growth mindset'],
  ]
  return <section id="reviews" className="py-24"><div className="mx-auto max-w-7xl px-5 text-center lg:px-8"><p className="eyebrow justify-center">THE LEARNER MINDSET</p><h2 className="section-title mx-auto mt-4 max-w-2xl">A little inspiration for <span className="text-gradient">the journey.</span></h2><div className="mt-12 grid gap-5 text-left md:grid-cols-3">{quotes.map(([q,a])=><div key={a} className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm"><div className="flex gap-1 text-amber-400">{[1,2,3,4,5].map(n=><Star key={n} size={13} fill="currentColor"/>)}</div><p className="mt-5 font-display text-lg font-bold leading-7 text-ink">{q}</p><p className="mt-6 text-[10px] font-extrabold uppercase tracking-widest text-violet">{a}</p></div>)}</div><p className="mt-5 text-[10px] text-slate-400">Illustrative quotes for this demo, not verified student testimonials.</p></div></section>
}

function FAQ() {
  const [active,setActive] = useState(0)
  return <section id="faqs" className="bg-[#faf9fd] py-24"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-8"><div><p className="eyebrow">GOOD QUESTIONS</p><h2 className="section-title mt-4">A few things you <span className="text-gradient">might wonder.</span></h2><p className="mt-5 text-sm leading-7 text-slate-500">Need more information? Reach out and we'll help point you in the right direction.</p><a href="mailto:hello@codeorbit.example" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-violet">Contact the team <ArrowUpRight size={15}/></a></div><div className="divide-y divide-slate-200 border-y border-slate-200">{faqs.map(([q,a],i)=><div key={q} className="py-5"><button onClick={()=>setActive(active===i?-1:i)} className="flex w-full items-center justify-between gap-4 text-left font-display text-sm font-extrabold text-ink">{q}<span className="text-violet">{active===i?<Minus size={17}/>:<Plus size={17}/>}</span></button>{active===i&&<p className="max-w-2xl pt-4 text-xs leading-7 text-slate-500">{a}</p>}</div>)}</div></div></section>
}

function Footer() {
  return <><section id="contact" className="overflow-hidden bg-violet text-white"><div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 py-16 md:flex-row md:items-center lg:px-8"><div className="relative z-10"><p className="text-[10px] font-extrabold tracking-[.2em] text-violet-100">YOUR NEXT STEP STARTS HERE</p><h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Ready to make<br/>something <span className="text-violet-200">awesome?</span></h2><p className="mt-4 text-sm text-violet-100">Pick a learning path and take your first step today.</p></div><a href="#programs" className="relative z-10 inline-flex w-fit items-center gap-6 rounded-xl bg-white px-6 py-4 text-xs font-extrabold text-ink transition hover:-translate-y-1">Explore programs <ArrowUpRight size={17}/></a><span className="absolute right-[28%] top-0 text-[180px] text-white/[.08]">✳</span></div></section><footer className="bg-ink text-white"><div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-2 lg:px-8"><div><Brand/><p className="mt-4 max-w-xs text-xs leading-6 text-slate-400">Learn with purpose. Build with confidence. A learning platform concept for curious minds.</p><div className="mt-6 flex gap-3">{[[Github,'GitHub'],[Linkedin,'LinkedIn'],[Instagram,'Instagram'],[Mail,'Email']].map(([Icon,label])=><a aria-label={label} key={label} href="#contact" className="rounded-lg border border-white/10 p-2.5 text-slate-300 transition hover:bg-white/10 hover:text-white"><Icon size={16}/></a>)}</div></div><div className="grid grid-cols-2 gap-8 sm:grid-cols-3"><div><p className="text-xs font-extrabold">Explore</p><a className="footer-link" href="#programs">Learning paths</a><a className="footer-link" href="#projects">Projects</a></div><div><p className="text-xs font-extrabold">CodeOrbit</p><a className="footer-link" href="#why">Why CodeOrbit</a><a className="footer-link" href="#reviews">Learner mindset</a></div><div><p className="text-xs font-extrabold">Support</p><a className="footer-link" href="#faqs">FAQs</a><a className="footer-link" href="mailto:hello@codeorbit.example">Contact</a></div></div></div><div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 border-t border-white/10 px-5 py-5 text-[10px] text-slate-500 sm:flex-row lg:px-8"><span>© {new Date().getFullYear()} CodeOrbit. Built as a learning project.</span><span>Independent demo · Not affiliated with Coding Ninjas</span></div></footer></>
}

export default function App() {
  return <><Header/><main><Hero/><Stats/><Programs/><Why/><Projects/><Reviews/><FAQ/><Footer/></main></>
}
