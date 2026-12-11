import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/portfolio/About";
import { CaseStudies } from "@/components/portfolio/CaseStudies";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Goals } from "@/components/portfolio/Goals";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { Journey } from "@/components/portfolio/Journey";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";

const title = "Jose Anthonny — Portfólio | Desenvolvedor em formação";
const description =
  "Portfólio de Jose Anthonny: estudante de informática e desenvolvedor em formação. Projetos, habilidades, trajetória e contato.";

// A rota inicial não define og:image: a hospedagem injeta a prévia do projeto.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Projects />
        <CaseStudies />
        <About />
        <Skills />
        <Journey />
        <Goals />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
