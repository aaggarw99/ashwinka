import Image from "next/image"
import { Briefcase, FileText, Github, GraduationCap, Linkedin, Mail, MapPin } from "lucide-react"
import { ContentWrapper } from "@/components/content-wrapper"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-[100svh] bg-card flex items-start justify-center pt-20 pb-24 sm:pt-28 md:pt-[20vh] md:pb-16"
    >
      <ContentWrapper className="w-full">
        <div className="max-w-3xl space-y-6 sm:space-y-8">
          <div className="space-y-0 text-left">
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-sans text-balance leading-[1.08] tracking-tight">
              Ashwin
            </h1>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-sans text-balance leading-[1.08] tracking-tight">
              Aggarwal
            </h1>
          </div>

          <div className="grid grid-cols-[auto_1fr] gap-x-4 sm:gap-x-6 gap-y-5 sm:gap-y-4 items-center sm:items-start">
            <div className="w-20 h-20 sm:w-32 sm:h-32 bg-muted rounded-full flex-shrink-0 overflow-hidden sm:row-span-3">
              <Image
                src="/headshot_closeup.png"
                alt="Ashwin Aggarwal"
                width={128}
                height={128}
                priority
                className="w-full h-full rounded-full object-cover"
              />
            </div>

            <div className="space-y-1.5 sm:space-y-3">
              <p className="text-lg sm:text-xl text-muted-foreground font-sans">Software Engineer</p>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                Building generative world models, synthetic sensor simulation, and large-scale ML systems.
              </p>
            </div>

            <div className="col-span-2 sm:col-span-1 sm:col-start-2 flex flex-col gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-accent flex-shrink-0" />
                <span>Waymo • Simulation Realism</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-accent flex-shrink-0" />
                <span>M.S. &amp; B.A. EECS, UC Berkeley</span>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 sm:col-start-2 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1 max-w-sm sm:max-w-none">
              <Button
                asChild
                size="sm"
                className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-4 has-[>svg]:px-4"
              >
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  <FileText className="w-4 h-4" />
                  Resume
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="rounded-full px-4 has-[>svg]:px-4 bg-background/70"
              >
                <a href="https://github.com/aaggarw99" target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="rounded-full px-4 has-[>svg]:px-4 bg-background/70"
              >
                <a href="https://linkedin.com/in/aaggarw99" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="rounded-full px-4 has-[>svg]:px-4 bg-background/70"
              >
                <a href="mailto:aaggarw99@gmail.com">
                  <Mail className="w-4 h-4" />
                  Email
                </a>
              </Button>
            </div>
          </div>
        </div>
      </ContentWrapper>
    </section>
  )
}
