import Image from "next/image"
import { Briefcase, FileText, Github, GraduationCap, Linkedin, Mail, MapPin } from "lucide-react"
import { ContentWrapper } from "@/components/content-wrapper"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="hero" className="min-h-screen bg-card flex items-start justify-center pt-[22vh] pb-16">
      <ContentWrapper>
        <div className="max-w-3xl space-y-8">
          <div className="space-y-0 text-left">
            <h1 className="text-6xl md:text-8xl font-sans text-balance leading-tight">Ashwin</h1>
            <h1 className="text-6xl md:text-8xl font-sans text-balance leading-tight">Aggarwal</h1>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="w-32 h-32 bg-muted rounded-full flex-shrink-0 overflow-hidden">
              <Image
                src="/headshot_closeup.png"
                alt="Ashwin Aggarwal"
                width={128}
                height={128}
                priority
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <p className="text-xl text-muted-foreground font-sans">Software Engineer</p>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                Building generative world models, synthetic sensor simulation, and large-scale ML systems.
              </p>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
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

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button asChild size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-4">
                  <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                    <FileText className="w-4 h-4 mr-1.5" />
                    Resume
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline" className="rounded-full px-4 bg-background/70">
                  <a href="https://github.com/aaggarw99" target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-1.5" />
                    GitHub
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline" className="rounded-full px-4 bg-background/70">
                  <a href="https://linkedin.com/in/aaggarw99" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4 mr-1.5" />
                    LinkedIn
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline" className="rounded-full px-4 bg-background/70">
                  <a href="mailto:aaggarw99@gmail.com">
                    <Mail className="w-4 h-4 mr-1.5" />
                    Email
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </ContentWrapper>
    </section>
  )
}
