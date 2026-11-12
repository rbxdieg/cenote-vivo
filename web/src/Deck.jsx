import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Droplets, Pipette, Users, Lightbulb, Skull, Fish, HeartPulse, Recycle, ShowerHead, Sun, Ban, Gauge, Home, Mountain } from 'lucide-react'

const Point = ({ icon: Icon, children, c = 'text-cyan-300' }) => (
  <div className="flex items-start gap-4 text-left"><Icon className={`${c} shrink-0 mt-1`} size={34} /><span className="text-2xl md:text-3xl">{children}</span></div>
)

const slides = [
  { bg: 'from-cyan-950', body: <>
    <p className="tracking-[0.4em] text-cyan-300">CENOTEVIVO</p>
    <h1 className="font-display text-7xl md:text-[10rem] leading-none glow mt-4">El costo oculto de contaminar el inframundo</h1></> },
  { bg: 'from-slate-900', body: <>
    <h2 className="font-display text-6xl md:text-8xl">La ilusión vs. la realidad</h2>
    <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-5xl mx-auto">
      <div className="rounded-3xl bg-white/5 p-8"><p className="text-slate-400 tracking-widest">LO QUE VE EL TURISTA</p><p className="text-4xl mt-3">Un lugar bonito para nadar</p></div>
      <div className="rounded-3xl bg-cyan-400/10 border border-cyan-400/40 p-8"><p className="text-cyan-300 tracking-widest">LO QUE REALMENTE ES</p><p className="text-4xl mt-3">Una arteria viva y frágil de agua dulce</p></div>
    </div></> },
  { bg: 'from-stone-900', body: <>
    <h2 className="font-display text-6xl md:text-8xl">La roca es una esponja</h2>
    <div className="grid gap-6 mt-12 max-w-3xl mx-auto">
      <Point icon={Mountain}>La caliza está llena de poros y grietas</Point>
      <Point icon={Droplets}>La lluvia se infiltra casi de inmediato</Point>
      <Point icon={Skull} c="text-amber-300">Todo lo que se tira arriba termina en la cueva</Point>
    </div></> },
  { bg: 'from-amber-950', body: <>
    <p className="text-amber-300 tracking-widest">VENENO SILENCIOSO #1</p>
    <h2 className="font-display text-6xl md:text-8xl">Fugas en el subsuelo</h2>
    <div className="grid gap-6 mt-12 max-w-3xl mx-auto">
      <Point icon={Pipette} c="text-amber-300">Tuberías de drenaje rotas y agrietadas</Point>
      <Point icon={Pipette} c="text-amber-300">Fosas sépticas mal construidas</Point>
      <Point icon={Droplets} c="text-amber-300">Aguas negras goteando por el techo de la bóveda</Point>
    </div></> },
  { bg: 'from-orange-950', body: <>
    <p className="text-orange-300 tracking-widest">VENENO SILENCIOSO #2</p>
    <h2 className="font-display text-6xl md:text-8xl">Turismo descontrolado</h2>
    <div className="grid gap-6 mt-12 max-w-3xl mx-auto">
      <Point icon={Users} c="text-orange-300">Bloqueador, repelente y perfume en el agua</Point>
      <Point icon={Mountain} c="text-orange-300">Concreto y madera podrida invadiendo la cueva</Point>
      <Point icon={Lightbulb} c="text-orange-300">Reflectores que hacen crecer algas sobre la roca</Point>
    </div></> },
  { bg: 'from-lime-950', body: <>
    <h2 className="font-display text-6xl md:text-8xl">Qué le pasa al agua</h2>
    <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12 text-3xl">
      <span className="px-6 py-4 rounded-2xl bg-cyan-400/20 text-cyan-200">Cristalina</span><ChevronRight />
      <span className="px-6 py-4 rounded-2xl bg-amber-400/20 text-amber-200">Sin oxígeno</span><ChevronRight />
      <span className="px-6 py-4 rounded-2xl bg-lime-500/20 text-lime-200">Bacterias y químicos</span><ChevronRight />
      <span className="px-6 py-4 rounded-2xl bg-red-500/20 text-red-200">Trampa sin vida</span>
    </div></> },
  { bg: 'from-red-950', body: <>
    <h2 className="font-display text-6xl md:text-8xl">Quién paga el precio</h2>
    <div className="grid gap-6 mt-12 max-w-3xl mx-auto">
      <Point icon={Fish} c="text-red-300">La dama blanca y el camarón ciego, especies que solo existen aquí</Point>
      <Point icon={HeartPulse} c="text-red-300">Las comunidades que beben de este acuífero</Point>
      <Point icon={Droplets} c="text-red-300">El arrecife, a donde fluye el agua subterránea</Point>
    </div></> },
  { bg: 'from-emerald-950', body: <>
    <p className="text-emerald-300 tracking-widest">PREVENCIÓN DESDE LA RAÍZ</p>
    <h2 className="font-display text-6xl md:text-8xl">Infraestructura</h2>
    <div className="grid gap-6 mt-12 max-w-3xl mx-auto">
      <Point icon={Recycle} c="text-emerald-300">Biodigestores certificados y baños secos</Point>
      <Point icon={Pipette} c="text-emerald-300">Drenajes sellados y con mantenimiento</Point>
      <Point icon={Ban} c="text-emerald-300">Cero aguas residuales en el acuífero</Point>
    </div></> },
  { bg: 'from-teal-950', body: <>
    <p className="text-teal-300 tracking-widest">PREVENCIÓN EN LA PRÁCTICA</p>
    <h2 className="font-display text-6xl md:text-8xl">Las reglas de oro</h2>
    <div className="grid gap-6 mt-12 max-w-3xl mx-auto">
      <Point icon={ShowerHead} c="text-teal-300">Regadera sin jabón antes de entrar</Point>
      <Point icon={Sun} c="text-teal-300">Sin bloqueador ni repelente: ropa con protección UV</Point>
      <Point icon={Gauge} c="text-teal-300">Pocos visitantes y luz LED fría y tenue</Point>
    </div></> },
  { bg: 'from-cyan-950', body: <>
    <h2 className="font-display text-6xl md:text-9xl leading-none glow">El agua que no ves<br />es el agua que bebes</h2>
    <p className="text-2xl text-slate-300 mt-8">Un cenote limpio es vida. Uno contaminado es una advertencia.</p>
    <a href="/" className="inline-flex items-center gap-2 mt-10 px-8 py-4 rounded-full bg-cyan-400 text-slate-950 font-bold text-xl"><Home /> Volver a CenoteVivo</a></> },
]

export default function Deck() {
  const [i, setI] = useState(0)
  const go = useCallback(d => setI(v => Math.min(slides.length - 1, Math.max(0, v + d))), [])
  useEffect(() => {
    const k = e => { if (['ArrowRight', ' ', 'PageDown'].includes(e.key)) { e.preventDefault(); go(1) } if (['ArrowLeft', 'PageUp'].includes(e.key)) go(-1) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [go])
  const s = slides[i]
  return (
    <div className={`fixed inset-0 bg-gradient-to-b ${s.bg} to-[#07090c] transition-colors duration-700 overflow-hidden`}>
      <div className="absolute top-0 inset-x-0 h-1 bg-white/10"><motion.div className="h-full bg-cyan-400" animate={{ width: `${((i + 1) / slides.length) * 100}%` }} /></div>
      <AnimatePresence mode="wait">
        <motion.section key={i} initial={{ opacity: 0, y: 40, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: .5 }}
          className="h-full flex flex-col items-center justify-center text-center px-8 overflow-y-auto">{s.body}</motion.section>
      </AnimatePresence>
      <div className="absolute bottom-6 inset-x-0 flex items-center justify-center gap-6 text-slate-400">
        <button onClick={() => go(-1)} aria-label="Anterior" className="p-3 rounded-full bg-white/5 hover:bg-white/15"><ChevronLeft /></button>
        <span className="tabular-nums">{i + 1} / {slides.length}</span>
        <button onClick={() => go(1)} aria-label="Siguiente" className="p-3 rounded-full bg-white/5 hover:bg-white/15"><ChevronRight /></button>
      </div>
    </div>
  )
}
