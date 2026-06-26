import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import aboutImg from "@/assets/about-garage.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Chris Machine" },
      { name: "description", content: "Chris Machine provides quality car information, automobile services, vehicle maintenance tips, and car consultations." },
      { property: "og:title", content: "About Chris Machine" },
      { property: "og:description", content: "Quality car information, automobile services, vehicle maintenance tips, and consultations." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-2 items-center">
          <div className="reveal">
            <p className="text-primary text-sm uppercase tracking-widest mb-3">About Us</p>
            <h1 className="text-5xl md:text-6xl font-display mb-6">Driven by <span className="text-primary">passion</span>, powered by expertise.</h1>
            <p className="text-lg text-muted-foreground mb-4">
              Chris Machine is your trusted partner for everything automotive. We provide quality car information, professional automobile services, practical vehicle maintenance tips, and one-on-one car consultations.
            </p>
            <p className="text-muted-foreground">
              From first-time buyers to seasoned enthusiasts, our mission is to make every drive smarter, safer, and more enjoyable. With years of hands-on experience and a deep love for cars, we treat every vehicle — and every client — with the attention they deserve.
            </p>
          </div>
          <div className="reveal relative">
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full" />
            <img
              src={aboutImg}
              alt="Mechanic inspecting a luxury car"
              width={1280}
              height={800}
              loading="lazy"
              className="relative w-full h-auto rounded-lg border border-border"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
