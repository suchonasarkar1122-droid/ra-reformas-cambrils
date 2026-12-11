import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Grietas en paredes: cuándo preocuparse",
  description:
    "Grietas en paredes de pisos y casas de Cambrils: cómo distinguir una fisura estética de un problema serio, causas habituales en la costa y qué cuesta repararlas.",
  alternates: { canonical: "/blog/grietas-paredes-cuando-preocuparse" },
  openGraph: {
    title: "Grietas en paredes: cuándo preocuparse",
    description: "Guía para leer las grietas de casa: cuáles son solo estéticas, cuáles conviene vigilar y cuándo llamar a un técnico en Cambrils.",
    url: "/blog/grietas-paredes-cuando-preocuparse",
    type: "article",
    images: ["/images/blog/grietas-paredes-cuando-preocuparse.webp"],
  },
};

const h2 = "font-display font-extrabold text-[24px] md:text-[32px] uppercase text-dark mt-12 mb-4";
const lnk = "text-accent font-semibold underline underline-offset-2 hover:text-dark";

const faqs = [
  {
    q: "¿Es normal que salgan fisuras en un piso recién reformado?",
    a: "Durante los primeros meses pueden aparecer fisuras finas en uniones entre materiales distintos o en yesos nuevos, porque los materiales terminan de secar y asentarse. Si son rectas, finas y no crecen, se repasan con masilla y pintura. Si se abren o reaparecen en el mismo punto, hay que mirar qué se mueve detrás.",
  },
  {
    q: "¿Puedo tapar una grieta con masilla y pintar?",
    a: "Solo si es una fisura superficial y estable. En ese caso se abre un poco, se rellena con una masilla flexible, se arma con una venda y se pinta. Tapar una grieta que sigue activa no arregla nada: volverá a marcarse en pocas semanas y además borra las pistas que necesita el técnico.",
  },
  {
    q: "¿Quién paga la reparación en un edificio, yo o la comunidad?",
    a: "Depende de dónde esté el origen. Si la grieta viene de la estructura, la fachada, la cubierta u otro elemento común, lo habitual es que corresponda a la comunidad de propietarios. Si es un tabique o un revestimiento interior de tu vivienda, es cosa tuya. Un informe técnico ayuda a dejarlo claro ante la junta.",
  },
  {
    q: "¿Cubre el seguro de hogar las grietas?",
    a: "Varía según la póliza y la causa. Algunas cubren daños derivados de una fuga de agua o de una obra colindante, y muchas excluyen los defectos de construcción o la falta de mantenimiento. Lo razonable es dar parte con fotos fechadas y leer las condiciones antes de reparar.",
  },
];

export default function BlogGrietasParedes() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Grietas en paredes: cuándo preocuparse y cuándo no",
    description: "Cómo distinguir fisuras estéticas de grietas que requieren un técnico en viviendas de Cambrils, causas frecuentes en la costa y reparación.",
    image: "https://rareformascambrils.es/images/blog/grietas-paredes-cuando-preocuparse.webp",
    author: { "@type": "Organization", name: "R.A Reformas Cambrils" },
    publisher: {
      "@type": "Organization",
      name: "R.A Reformas Cambrils",
      logo: { "@type": "ImageObject", url: "https://rareformascambrils.es/images/hero-reforma-mediterranea-cambrils.webp" },
    },
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Inicio", url: "/" }, { name: "Blog", url: "/blog" }, { name: "Grietas en paredes: cuándo preocuparse", url: "/blog/grietas-paredes-cuando-preocuparse" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="relative h-[400px] md:h-[480px] w-full overflow-hidden">
        <Image src="/images/blog/grietas-paredes-cuando-preocuparse.webp" alt="Grietas en paredes de una vivienda en Cambrils: cuándo preocuparse" fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5">
          <div className="max-w-[820px] flex flex-col items-center gap-4">
            <span className="bg-accent text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider">Patologías</span>
            <h1 className="font-display font-extrabold text-[28px] md:text-[44px] lg:text-[56px] text-white uppercase leading-[1]">Grietas en paredes: cuándo preocuparse y cuándo no</h1>
            <p className="text-white/60 text-sm">11 diciembre 2026 &middot; 8 min de lectura</p>
          </div>
        </div>
      </section>

      <article className="bg-beige px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[780px]">
          <div className="prose prose-lg max-w-none font-body text-dark">
            <p className="text-lg text-subtitle leading-relaxed">
              Ante unas grietas en paredes, cuándo preocuparse es la primera pregunta, y la respuesta rápida es esta: la mayoría son fisuras finas del revestimiento que solo afean, pero conviene llamar a un técnico cuando la grieta es inclinada o escalonada, cuando crece de un mes a otro, cuando atraviesa el muro de lado a lado o cuando viene acompañada de puertas que rozan, suelos que se levantan o manchas de óxido. En Cambrils, además, el ambiente marino añade un tipo de grieta muy concreto que no hay que dejar pasar. Te explicamos cómo leer cada caso antes de coger la espátula.
            </p>

            <h2 className={h2}>Fisura o grieta: no es lo mismo</h2>
            <p className="text-subtitle leading-relaxed">
              En obra llamamos fisura a la raya fina que afecta solo a la pintura, el yeso o el enlucido: tiene el grosor de un cabello, no deja pasar la luz ni el aire y al picar un poco se ve que el ladrillo de detrás está entero. La grieta es otra cosa: rompe el propio tabique o muro, suele verse por las dos caras y a menudo tiene los bordes a distinta altura, como un pequeño escalón que se nota al pasar el dedo.
            </p>
            <p className="text-subtitle leading-relaxed">
              La anchura da una pista, pero no lo decide todo. Una fisura fina que sigue una línea a 45 grados desde la esquina de una ventana puede decir más que una raya ancha y recta en la unión entre un pilar y un tabique. Por eso miramos siempre tres cosas a la vez: forma, posición y evolución.
            </p>

            <h2 className={h2}>Causas de las grietas en la pared que casi nunca son graves</h2>
            <ul className="list-disc pl-6 space-y-2 text-subtitle">
              <li><strong>Retracción de yesos y morteros:</strong> un dibujo de rayas finas en forma de mapa, típico de revestimientos que secaron deprisa. Es estético.</li>
              <li><strong>Unión entre materiales distintos:</strong> la raya vertical donde un tabique de ladrillo toca un pilar de hormigón, o la horizontal bajo el techo. Cada material se mueve a su ritmo con la temperatura.</li>
              <li><strong>Rozas mal rematadas:</strong> una línea recta que sigue el recorrido de un tubo eléctrico o de una tubería tapada sin malla.</li>
              <li><strong>Juntas de placas de yeso laminado:</strong> rayas rectas en techos o trasdosados cuando la cinta de junta se ha despegado.</li>
              <li><strong>Dilatación en paredes muy soleadas:</strong> fisuras finas en estancias orientadas a sur o poniente, que se abren y se cierran con las estaciones.</li>
            </ul>
            <p className="text-subtitle leading-relaxed">
              Todas se reparan dentro de un trabajo de pintura bien hecho y no suelen volver si se arman con venda.
            </p>

            <h2 className={h2}>Señales que sí merecen una visita técnica</h2>
            <ul className="list-disc pl-6 space-y-2 text-subtitle">
              <li><strong>Grietas inclinadas o en escalera</strong> que siguen las juntas de los ladrillos, sobre todo cerca de esquinas, puertas y ventanas. Suelen indicar que una parte del edificio ha bajado más que otra.</li>
              <li><strong>Grietas más anchas en un extremo que en el otro,</strong> señal de que algo ha girado.</li>
              <li><strong>Grietas horizontales a media altura</strong> en un tabique bajo una viga o un forjado, o tabiques que se abomban: puede haber un forjado que ha cedido y carga sobre la pared.</li>
              <li><strong>Grietas que crecen</strong> o que reaparecen poco después de repararlas.</li>
              <li><strong>Síntomas que las acompañan:</strong> puertas y ventanas que de pronto rozan, baldosas que se levantan, rodapiés que se separan del suelo.</li>
              <li><strong>Grietas con manchas de óxido</strong> o trozos de hormigón que se desprenden en vigas, pilares y cantos de balcón.</li>
            </ul>
            <p className="text-subtitle leading-relaxed">
              Ninguna de estas señales significa por sí sola que el edificio esté en peligro, pero sí que hace falta que un arquitecto o un arquitecto técnico lo valore antes de reparar.
            </p>

            <h2 className={h2}>Lo que vemos en Cambrils según el tipo de casa</h2>
            <p className="text-subtitle leading-relaxed">
              <strong>Bloques del Port, el Regueral y Vilafortuny.</strong> El problema más propio de la costa es la corrosión de las armaduras. El salitre y la humedad llegan con los años hasta el acero del hormigón, que al oxidarse aumenta de volumen y revienta el recubrimiento. Se ve como una grieta recta que sigue la línea de la barra, con cercos de óxido, en frentes de forjado, voladizos de balcón y pilares de planta baja. No conviene taparla con mortero sin más: hay que sanear, tratar el acero y reconstruir.
            </p>
            <p className="text-subtitle leading-relaxed">
              <strong>Casas de la Vila.</strong> En el casco antiguo los muros son de piedra y tapial, con vigas de madera, y llevan generaciones moviéndose un poco. Muchas grietas son viejas y están quietas. Las que nos ponen en alerta son las que aparecen después de una obra en la casa de al lado, de abrir un hueco nuevo en un muro o de una fuga de agua persistente junto a la cimentación.
            </p>
            <p className="text-subtitle leading-relaxed">
              <strong>Chalets y adosados de urbanización.</strong> En zonas como Mas Clariana o Mas d’en Bosch vemos fisuras entre la casa y elementos añadidos después, como un porche o un garaje, que se apoyan de forma distinta sobre el terreno. También muros de cerramiento agrietados por las raíces de un pino o por un terreno que cambia mucho entre un verano seco y un otoño de lluvias fuertes.
            </p>

            <h2 className={h2}>Cómo vigilar una grieta antes de llamar a nadie</h2>
            <ul className="list-disc pl-6 space-y-2 text-subtitle">
              <li><strong>Haz fotos con fecha</strong> y con una regla o una moneda al lado, siempre desde el mismo punto.</li>
              <li><strong>Marca los extremos con lápiz</strong> y anota el día. Si dentro de unas semanas la grieta pasa de la marca, está activa.</li>
              <li><strong>Pon un testigo:</strong> una pequeña pastilla de yeso sobre la grieta, o un testigo de plástico graduado. Si el yeso se parte, hay movimiento.</li>
              <li><strong>Apunta qué ha pasado alrededor:</strong> lluvias intensas, una obra vecina, una avería de agua, una reforma reciente en tu casa.</li>
            </ul>
            <p className="text-subtitle leading-relaxed">
              Con un par de meses de seguimiento, el técnico tiene media respuesta. Si hay desprendimientos, óxido a la vista o la grieta avanza deprisa, no esperes ese plazo.
            </p>

            <h2 className={h2}>Cómo se reparan y precios orientativos</h2>
            <p className="text-subtitle leading-relaxed">
              La regla es sencilla: primero la causa, después el acabado. Una fisura estable se abre, se rellena con masilla flexible, se arma con malla y se pinta. Una grieta en un tabique puede necesitar grapas o reconstruir un paño. La corrosión de armaduras exige picar el hormigón suelto, limpiar y proteger el acero y rehacer con mortero de reparación. Y cuando el origen está en la cimentación o en un forjado, la solución la define un proyecto técnico.
            </p>
            <p className="text-subtitle leading-relaxed">
              Como orientación, y sabiendo que cada caso depende de la extensión, la altura de trabajo y el acabado:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-subtitle">
              <li><strong>Fisuras superficiales en una estancia,</strong> con venda y repintado de la pared: entre 150 y 400 € aproximadamente.</li>
              <li><strong>Grieta en tabique con grapado y reposición de enlucido:</strong> entre 300 y 900 €.</li>
              <li><strong>Informe de un técnico</strong> con visita y diagnóstico: suele moverse entre 300 y 800 €.</li>
              <li><strong>Reparación de hormigón con armadura oxidada</strong> en un balcón o frente de forjado: desde unos cientos de euros en un punto localizado hasta varios miles si hay que montar andamio.</li>
              <li><strong>Refuerzos estructurales o recalces:</strong> solo se pueden valorar con proyecto.</li>
            </ul>
            <p className="text-subtitle leading-relaxed">
              Si las grietas aparecen cuando ya tenías pensado renovar la vivienda, lo sensato es resolverlas dentro de la misma obra. Lo vemos a menudo en <Link href="/servicios/reformas-pisos" className={lnk}>reformas de pisos en Cambrils</Link>, donde al retirar revestimientos sale a la luz el estado real de tabiques y pilares, y en las <Link href="/servicios/reformas-integrales" className={lnk}>reformas integrales</Link> de casas antiguas. Y si la idea es tirar un tabique para unir estancias, como contamos en <Link href="/servicios/reformas-cocinas" className={lnk}>reformas de cocinas</Link>, antes se comprueba siempre que el muro no sea de carga.
            </p>

            <h2 className={h2}>Comunidad, técnico y Ajuntament</h2>
            <p className="text-subtitle leading-relaxed">
              En un edificio, la estructura y la fachada son elementos comunes. Si sospechas que la grieta viene de ahí, comunícalo por escrito al administrador con las fotos: la comunidad es quien debe encargar la revisión. En Cataluña, los edificios de viviendas de cierta antigüedad tienen que pasar además la inspección técnica del edificio, y es habitual que estas lesiones queden recogidas en ese informe.
            </p>
            <p className="text-subtitle leading-relaxed">
              En cuanto a permisos, reparar fisuras y repintar es una obra menor que suele tramitarse con una comunicación previa en el Ajuntament de Cambrils. Cualquier intervención sobre la estructura necesita licencia y proyecto firmado por un técnico. Trabajamos con este mismo criterio en toda la zona; si tu casa está en el municipio vecino, tienes más información en <Link href="/zonas/reformas-mont-roig" className={lnk}>reformas en Mont-roig del Camp</Link>.
            </p>

            <h2 className={h2}>Preguntas frecuentes</h2>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-body font-bold text-dark text-lg mt-6 mb-2">{f.q}</h3>
                <p className="text-subtitle leading-relaxed">{f.a}</p>
              </div>
            ))}

            <div className="bg-accent/10 border border-accent/20 rounded-[16px] p-6 md:p-8 my-10">
              <h3 className="font-body font-bold text-dark text-lg uppercase mb-3">¿Te inquieta una grieta en casa?</h3>
              <p className="text-subtitle text-base mb-4">Pasamos a verla, te decimos si es estética o si conviene que la valore un técnico y te damos el presupuesto de reparación por escrito. Llámanos al <a href="tel:+34877278164" className={lnk}>877 278 164</a> o pide la visita desde la web.</p>
              <Link href="/contacto" className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-accent/90 transition-colors">
                Pedir una visita
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </Link>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-dark/10">
            <h3 className="font-display font-extrabold text-[24px] uppercase text-dark mb-8">Sigue leyendo</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/blog/humedad-condensacion-invierno-cambrils" className="group bg-white rounded-[16px] p-5 border border-dark/5 hover:border-accent/30 transition-colors flex gap-4">
                <div className="relative w-24 h-24 flex-shrink-0 rounded-[10px] overflow-hidden">
                  <Image src="/images/blog/humedad-condensacion-invierno-cambrils.webp" alt="Humedad y condensación en invierno en Cambrils" fill className="object-cover" sizes="96px" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-subtitle text-xs uppercase tracking-wider">Mantenimiento</span>
                  <h4 className="font-body font-bold text-dark text-sm group-hover:text-accent transition-colors">Humedad y condensación en invierno: guía para casas de Cambrils</h4>
                </div>
              </Link>
              <Link href="/blog/cuanto-cuesta-reformar-vivienda-cambrils" className="group bg-white rounded-[16px] p-5 border border-dark/5 hover:border-accent/30 transition-colors flex gap-4">
                <div className="relative w-24 h-24 flex-shrink-0 rounded-[10px] overflow-hidden">
                  <Image src="/images/cocina-comparativa-reforma-completa-cambrils.webp" alt="Cuánto cuesta reformar en Cambrils" fill className="object-cover" sizes="96px" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-subtitle text-xs uppercase tracking-wider">Guía de precios</span>
                  <h4 className="font-body font-bold text-dark text-sm group-hover:text-accent transition-colors">¿Cuánto cuesta reformar una vivienda en Cambrils?</h4>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
