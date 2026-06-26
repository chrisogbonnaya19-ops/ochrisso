import { createFileRoute } from "@tanstack/react-router";
import { Calendar } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { news } from "@/data/cars";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "Latest Car News — Chris Machine" },
      { name: "description", content: "The latest automotive news from Lexus, Mercedes-Benz, BMW, and the wider luxury car industry." },
    ],
  }),
  component: News,
});

function News() {
  return (
    <SiteLayout>
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="mb-12 max-w-2xl">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">News</p>
          <h1 className="text-4xl md:text-5xl mb-3">Latest car news</h1>
          <p className="text-muted-foreground">Reviews, launches, and industry updates from across the luxury automotive world.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {news.map((n) => (
            <article key={n.id} className="card-elev reveal overflow-hidden flex flex-col">
              <div className="aspect-[16/9] overflow-hidden bg-muted">
                <img src={n.image} alt={n.title} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
                  <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary font-medium">{n.category}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(n.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
                </div>
                <h2 className="text-xl font-semibold mb-2 leading-snug">{n.title}</h2>
                <p className="text-sm text-muted-foreground">{n.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
