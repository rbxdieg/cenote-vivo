import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Droplets, Skull, Fish, HeartPulse, Mountain, Lightbulb, Pipette, Trash2, Users, ShowerHead, Sun, Recycle, Gauge, GraduationCap, ArrowDown, Presentation, Waves, ShieldCheck, Smartphone } from 'lucide-react'

const fade = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.7 } }

const zones = [
  { id: 'fosa', icon: Pipette, title: 'Fosas sépticas y tuberías rotas', where: 'Superficie · casas y hoteles',
    cause: 'Fosas mal construidas y drenajes de PVC agrietados dejan escapar aguas negras sin tratar.',
    effect: 'La roca caliza no filtra: el líquido gotea por el techo de la bóveda y entra directo al manto freático con bacterias fecales y nitratos.' },
  { id: 'turismo', icon: Users, title: 'Turismo masivo y químicos', where: 'Dentro del cenote',
    cause: 'Cientos de nadadores al día con bloqueador, repelente, desodorante y perfume.',
    effect: 'Una película aceitosa cubre el agua, intoxica a la fauna y altera la química de un ecosistema que estuvo aislado miles de años.' },
  { id: 'luz', icon: Lightbulb, title: 'Reflectores y estructuras', where: 'Paredes y bóveda',
    cause: 'Luz artificial intensa, escaleras de concreto y plataformas de madera podrida.',
    effect: 'Crece lampenflora —algas verdes que recubren la roca—, el calor seca las formaciones y la madera descompuesta libera materia orgánica.' },
  { id: 'basura', icon: Trash2, title: 'Basura y agroquímicos', where: 'Suelo sobre la cúpula',
    cause: 'Plásticos, basureros a cielo abierto, fertilizantes y plaguicidas.',
    effect: 'Con cada lluvia, los lixiviados bajan por las grietas y viajan kilómetros por los ríos subterráneos.' },
]

const consequences = [
  { icon: Fish, color: 'from-amber-500/30', title: 'Pérdida de flora y fauna', text: 'El exceso de nutrientes roba el oxígeno (eutrofización). La dama blanca, el camarón ciego y los murciélagos no tienen a dónde huir.' },
  { icon: Skull, color: 'from-lime-500/30', title: 'Agua tóxica', text: 'El turquesa cristalino se vuelve turbio, ácido y sin vida. Lo que tardó milenios en formarse se disuelve en décadas.' },
  { icon: HeartPulse, color: 'from-red-500/30', title: 'Riesgo para la salud', text: 'El acuífero está interconectado: contaminar un cenote envenena el agua de comunidades, ciudades y hasta el arrecife.' },
  { icon: Mountain, color: 'from-orange-500/30', title: 'Daño geológico irreversible', text: 'Agua acidificada, calor y luz destruyen estalactitas y estalagmitas de miles de años. No hay forma de devolverlas.' },
]

const plan = [
  { who: 'Comunidades', icon: Recycle, steps: ['Reemplazar fosas con fugas por biodigestores certificados o baños secos ecológicos.', 'Sellar drenajes y alejar todo tratamiento de aguas de las bóvedas kársticas.', 'Cero basura y cero agroquímicos sobre la cúpula de la cueva.'] },
  { who: 'Administradores de cenotes', icon: Gauge, steps: ['Regadera obligatoria sin jabón antes de entrar.', 'Límite de visitantes por día y por hora.', 'Iluminación LED fría de bajo impacto y sin construcciones invasivas.', 'Monitoreo constante de la calidad del agua.'] },
  { who: 'Turistas', icon: ShowerHead, steps: ['Nada de bloqueador, repelente ni perfume: usa ropa con protección UV.', 'No toques las formaciones ni dejes nada atrás.', 'Elige cenotes que cumplan reglas de conservación.'] },
]

export default function Site() {
  const [zone, setZone] = useState(zones[0])
  const [polluted, setPolluted] = useState(false)
  const [tab, setTab] = useState(0)
  return (
    <main className="cave min-h-screen overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }} className="absolute inset-0 bg-[url('/img/ui_04_hud_vista3_limpio.png')] bg-cover bg-center opacity-20 [mask-image:radial-gradient(ellipse,black,transparent_70%)]" />
        <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="relative tracking-[0.4em] text-cyan-300 text-sm mb-4">CENOTEVIVO</motion.p>
        <motion.h1 initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="relative font-display text-6xl md:text-9xl leading-none glow">El costo oculto de<br />contaminar el inframundo</motion.h1>
        <p className="relative mt-6 max-w-2xl text-lg text-slate-300">Bajo tus pies corre el agua que bebes. Cada cenote es una ventana a un río subterráneo vivo, frágil e interconectado. Y lo estamos envenenando.</p>
        <div className="relative mt-10 flex flex-col sm:flex-row gap-4">
          <a href="#realidad" className="px-8 py-4 rounded-full bg-cyan-400 text-slate-950 font-bold flex items-center gap-2 hover:bg-cyan-300 transition"><ArrowDown size={20} /> Explorar el Impacto</a>
          <a href="/presentacion" className="px-8 py-4 rounded-full border border-cyan-400/60 text-cyan-200 font-bold flex items-center gap-2 hover:bg-cyan-400/10 transition"><Presentation size={20} /> Ver Presentación Interactiva</a>
        </div>
      </section>

      {/* PILAR 1 */}
      <section id="realidad" className="max-w-6xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-12 items-center">
        <motion.div {...fade}>
          <p className="text-emerald-300 tracking-widest text-sm">EL PULMÓN SUBTERRÁNEO</p>
          <h2 className="font-display text-5xl md:text-7xl mt-2">No es una alberca.<br />Es una arteria.</h2>
          <p className="mt-6 text-slate-300 text-lg">Un cenote cerrado de bóveda es la entrada a un sistema de ríos subterráneos que recorre toda la península: el acuífero kárstico. En Yucatán no hay ríos en la superficie; esta red es nuestra principal fuente de agua dulce.</p>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[['0', 'ríos superficiales'], ['1', 'acuífero conectado'], ['∞', 'años para formarse']].map(([n, l]) => (
              <div key={l} className="rounded-2xl bg-white/5 p-4"><div className="font-display text-5xl text-cyan-300">{n}</div><div className="text-xs text-slate-400">{l}</div></div>))}
          </div>
        </motion.div>
        <motion.img {...fade} src="/img/ui_03_hud_vista2_limpio.png" alt="Agua cristalina de un cenote" className="rounded-3xl shadow-2xl shadow-cyan-500/20 object-cover h-80 w-full object-[50%_70%]" />
      </section>

      {/* CAUSA Y EFECTO */}
      <section className="max-w-6xl mx-auto px-6 py-28">
        <motion.div {...fade} className="text-center">
          <p className="text-amber-300 tracking-widest text-sm">CÓMO ENVENENAMOS EL INFRAMUNDO</p>
          <h2 className="font-display text-5xl md:text-7xl mt-2">Lo que haces arriba, llega abajo</h2>
          <p className="mt-4 text-slate-400">Toca cada zona del cenote para ver la causa y su efecto.</p>
        </motion.div>
        <div className="mt-12 grid lg:grid-cols-[1fr_1.2fr] gap-8">
          <div className="grid gap-3">
            {zones.map(z => (
              <button key={z.id} onClick={() => setZone(z)} className={`text-left rounded-2xl p-5 flex gap-4 items-center border transition ${zone.id === z.id ? 'bg-amber-400/15 border-amber-400' : 'bg-white/5 border-white/10 hover:border-white/30'}`}>
                <z.icon className={zone.id === z.id ? 'text-amber-300' : 'text-slate-400'} />
                <div><div className="font-bold">{z.title}</div><div className="text-xs text-slate-400">{z.where}</div></div>
              </button>))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={zone.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="rounded-3xl bg-gradient-to-br from-slate-800/80 to-slate-950 p-8 border border-white/10">
              <div className="text-amber-300 text-sm tracking-widest">CAUSA</div>
              <p className="text-2xl font-semibold mt-2">{zone.cause}</p>
              <div className="my-6 h-px bg-gradient-to-r from-amber-400 to-lime-400" />
              <div className="text-lime-300 text-sm tracking-widest">EFECTO EN EL AGUA</div>
              <p className="text-lg text-slate-300 mt-2">{zone.effect}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Antes / después */}
        <motion.div {...fade} className="mt-20 text-center">
          <div className="inline-flex rounded-full bg-white/5 p-1">
            <button onClick={() => setPolluted(false)} className={`px-6 py-2 rounded-full font-bold transition ${!polluted ? 'bg-cyan-400 text-slate-950' : 'text-slate-400'}`}>Cenote sano</button>
            <button onClick={() => setPolluted(true)} className={`px-6 py-2 rounded-full font-bold transition ${polluted ? 'bg-lime-500 text-slate-950' : 'text-slate-400'}`}>Cenote contaminado</button>
          </div>
          <div className="relative mt-8 rounded-3xl overflow-hidden aspect-video max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.img key={polluted ? 'p' : 'c'} src={polluted ? '/img/ui_06_hud_vista2_contaminado.png' : '/img/ui_03_hud_vista2_limpio.png'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .6 }} className="absolute inset-0 w-full h-full object-cover object-[50%_35%] scale-110" alt="" />
            </AnimatePresence>
            <div className={`absolute bottom-0 inset-x-0 p-6 text-left bg-gradient-to-t ${polluted ? 'from-lime-950' : 'from-cyan-950'} to-transparent`}>
              <p className="text-xl font-bold">{polluted ? 'Turbio, sin oxígeno y sin vida visible.' : 'Agua cristalina: la luz atraviesa hasta el fondo.'}</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CONSECUENCIAS */}
      <section className="max-w-6xl mx-auto px-6 py-28">
        <motion.h2 {...fade} className="font-display text-5xl md:text-7xl text-center">La reacción en cadena</motion.h2>
        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {consequences.map((c, i) => (
            <motion.div key={c.title} {...fade} transition={{ duration: .6, delay: i * .1 }} className={`rounded-3xl p-8 bg-gradient-to-br ${c.color} to-slate-950 border border-white/10`}>
              <c.icon size={40} className="text-amber-200" />
              <h3 className="font-display text-4xl mt-4">{c.title}</h3>
              <p className="mt-3 text-slate-300">{c.text}</p>
            </motion.div>))}
        </div>
      </section>

      {/* PREVENCIÓN */}
      <section className="max-w-6xl mx-auto px-6 py-28">
        <motion.div {...fade} className="text-center">
          <p className="text-emerald-300 tracking-widest text-sm">PLAN MAESTRO DE PREVENCIÓN</p>
          <h2 className="font-display text-5xl md:text-7xl mt-2">Cómo detenerlo</h2>
        </motion.div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {plan.map((p, i) => (
            <button key={p.who} onClick={() => setTab(i)} className={`px-6 py-3 rounded-full flex items-center gap-2 font-bold transition ${tab === i ? 'bg-emerald-400 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}><p.icon size={18} />{p.who}</button>))}
        </div>
        <AnimatePresence mode="wait">
          <motion.ol key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-10 max-w-3xl mx-auto grid gap-4">
            {plan[tab].steps.map((s, i) => (
              <li key={s} className="flex gap-5 items-start rounded-2xl bg-emerald-400/5 border border-emerald-400/20 p-5">
                <span className="font-display text-4xl text-emerald-300 leading-none">{i + 1}</span><span className="text-lg">{s}</span>
              </li>))}
          </motion.ol>
        </AnimatePresence>
      </section>

      {/* EXPERIENCIA */}
      <section className="max-w-6xl mx-auto px-6 py-28">
        <motion.div {...fade} className="rounded-3xl p-10 md:p-16 bg-gradient-to-br from-cyan-900/40 to-slate-950 border border-cyan-400/20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <Smartphone className="text-cyan-300" size={40} />
            <h2 className="font-display text-5xl mt-4">Vívelo en primera persona</h2>
            <p className="mt-4 text-slate-300">CenoteVivo también es una experiencia interactiva de concientización para Android: recorre un cenote, desciende bajo el agua y mira con tus propios ojos cómo un cenote sano se transforma en uno contaminado, de día y de noche.</p>
            <a href="https://github.com/rbxdieg/cenote-vivo" className="inline-flex mt-6 px-6 py-3 rounded-full bg-cyan-400 text-slate-950 font-bold">Conocer la experiencia</a>
          </div>
          <img src="/img/ui_09_hud_noche_limpio.png" alt="Cenote de noche" className="rounded-2xl" />
        </motion.div>
      </section>

      <footer className="text-center py-16 px-6 border-t border-white/10">
        <Waves className="mx-auto text-cyan-300" />
        <p className="font-display text-4xl mt-4">Un cenote limpio es vida.<br />Uno contaminado es una advertencia.</p>
        <p className="mt-6 text-slate-500 text-sm">CenoteVivo · Diego Mora Márquez · Universidad Marista de Mérida</p>
      </footer>
    </main>
  )
}
