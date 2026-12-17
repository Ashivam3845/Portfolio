import Hero from "@/components/home/hero"
import Experience from "@/components/home/experience"
import Dashboard from "@/components/home/dashboard";
import Projects from "@/components/home/projects"
import Writing from "@/components/home/writing"
import Earth from "@/components/home/earth"
import { BlurFade } from "@/components/ui/blur-fade";
import { getAllPosts } from "@/lib/blog";
import { getSunsetPhotos } from "@/lib/sunsets";


const BLUR_FADE_DELAY = 0.005;

export default function Home() {
  const sunsetPhotos = getSunsetPhotos();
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
          <section id="earth" className="scroll-mt-24">
            <Earth photos={sunsetPhotos} />
          </section>
        </BlurFade>
      </div>
    </div>
  );
}
