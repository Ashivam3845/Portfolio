import Hero from "@/components/home/hero"
import Experience from "@/components/home/experience"
import Credentials from "@/components/home/credentials"
import Dashboard from "@/components/home/dashboard";
import Projects from "@/components/home/projects"
import Writing from "@/components/home/writing"
import { BlurFade } from "@/components/ui/blur-fade";
import { getAllPosts } from "@/lib/blog";


const BLUR_FADE_DELAY = 0.005;

export default function Home() {
  const recentPosts = getAllPosts()
    .slice(0, 3)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      description: p.description,
      date: p.date,
      readingTime: p.readingTime,
      image: p.image,
      imageAlt: p.imageAlt,
    }));

  return (
    <div className="relative min-h-screen w-full">
      <section id="hero" className="w-full overflow-x-clip">
        <Hero />
      </section>
      <div className="mx-auto flex max-w-7xl flex-col space-y-14 sm:space-y-28 px-4 sm:px-10 lg:px-12">
        <BlurFade delay={BLUR_FADE_DELAY * 2} inView>
          <section id="dashboard" className="scroll-mt-24">
            <Dashboard />
          </section>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 3} inView>
          <section id="projects" className="scroll-mt-24">
            <Projects />
          </section>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY} inView>
          <section id="writing" className="scroll-mt-24">
            <Writing posts={recentPosts} />
          </section>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY} inView>
          <section id="experience" className="scroll-mt-24">
            <Experience />
          </section>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY} inView>
          <section id="credentials" className="scroll-mt-24">
            <Credentials />
          </section>
        </BlurFade>
      </div>
    </div>
  );
}
