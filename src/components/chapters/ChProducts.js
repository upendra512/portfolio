import Reveal from "@/components/Reveal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { productAreas } from "@/data/productAreas";

export default function ChProducts() {
  const handleTabKeyDown = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.stopPropagation();
    }
  };

  return (
    <section id="products" aria-labelledby="products-heading" className="chapter-section chapter--products bg-transparent text-paper py-28 sm:py-36">
      <div className="chapter-shell">
        <div className="chapter-signal" aria-hidden="true"><span>06</span><b>PRODUCTS / RESEARCH</b></div>
        <Reveal>
          <p className="chapter-kicker font-mono text-[11px] tracking-[0.3em] uppercase text-fog">06 — Products &amp; Research</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="products-heading" className="chapter-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] mt-6">
            Where I build and explore.
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <Tabs defaultValue={productAreas[0].id} className="mt-10" onKeyDown={handleTabKeyDown}>
            <TabsList aria-label="Product and research areas" className="grid h-auto w-full grid-cols-2 gap-2 rounded-none bg-transparent p-0 text-fog sm:grid-cols-4">
              {productAreas.map((area) => (
                <TabsTrigger
                  key={area.id}
                  value={area.id}
                  className="min-h-12 whitespace-normal rounded-none border border-paper/20 bg-white/[0.03] px-4 py-3 font-mono text-xs tracking-[0.08em] transition-colors hover:border-paper/50 hover:text-paper data-[state=active]:border-signal data-[state=active]:bg-white/[0.06] data-[state=active]:text-paper data-[state=active]:shadow-none motion-reduce:transition-none"
                >
                  {area.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {productAreas.map((area) => (
              <TabsContent key={area.id} value={area.id} className="mt-6 rounded-none border border-paper/15 bg-white/[0.03] p-7 sm:p-10">
                <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">{area.heading}</h3>
                    <p className="text-base sm:text-lg text-mist/90 mt-6 leading-relaxed">{area.overview}</p>
                  </div>
                  <div>
                    <h4 className="font-mono text-[11px] tracking-[0.25em] uppercase text-fog">Skills &amp; focus</h4>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                      {area.skills.map((skill) => (
                        <li key={skill} className="flex items-start gap-3 text-sm sm:text-base text-paper/85 leading-relaxed">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-signal" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
