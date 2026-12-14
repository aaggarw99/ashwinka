import { Linkedin, Github, FileText, Mail } from "lucide-react"
import { ContentWrapper } from "@/components/content-wrapper"

const contactLinks = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/aaggarw99",
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/aaggarw99",
    icon: Github,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:aaggarw99@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    label: "Resume",
    href: "/resume.pdf",
    icon: FileText,
    external: true,
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-background">
      <ContentWrapper>
        <div className="text-center">
          <h2 className="text-4xl font-sans mb-12 text-balance">Let&apos;s Connect</h2>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {contactLinks.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={label}
                title={label}
                className="flex flex-col items-center gap-2 group"
              >
                <span className="p-4 rounded-full bg-muted group-hover:bg-accent/10 transition-all duration-300 ease-in-out">
                  <Icon className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
                </span>
                <span className="text-xs text-muted-foreground group-hover:text-accent transition-colors duration-300">
                  {label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </ContentWrapper>
    </section>
  )
}
