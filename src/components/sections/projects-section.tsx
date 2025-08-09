import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Ticket Booking Layout System",
    description: "A responsive and interactive seat selection interface for a ticket booking platform, built with React for a seamless user experience.",
    image: "https://placehold.co/600x400.png",
    imageHint: "cinema seats",
    tags: ["React", "JavaScript", "CSS"],
    liveUrl: "https://aayush78-byte.github.io/Ticket-booking-layout-system-using-react/",
    certificateUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/skoQmxqhtgWmKv2pm/km4rw7dihDr3etqom_skoQmxqhtgWmKv2pm_2jBF9wJEbTjkvFrWS_1751556120057_completion_certificate.pdf",
  },
  {
    title: "Corporate Website Development",
    description: "Developed and maintained a full-featured corporate website using WordPress, focusing on performance, SEO, and ease of content management.",
    image: "https://placehold.co/600x400.png",
    imageHint: "WordPress dashboard",
    tags: ["WordPress", "PHP", "SEO"],
    liveUrl: "#",
    certificateUrl: "https://www.coursera.org/account/accomplishments/records/QAVKKTYD5QMJ",
  },
  {
    title: "The Cottonstore",
    description: "An e-commerce website for a clothing store built with WordPress. Features a clean design and intuitive navigation for a great user experience.",
    image: "https://placehold.co/600x400.png",
    imageHint: "clothing store",
    tags: ["WordPress", "e-commerce", "design"],
    liveUrl: "https://theproject78.wordpress.com/",
    certificateUrl: "#",
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">My Projects</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Here are a few projects I've worked on.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card key={project.title} className="overflow-hidden bg-card hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 group border-border hover:border-primary/30">
              <CardHeader className="p-0">
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={400}
                    data-ai-hint={project.imageHint}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <CardTitle className="font-headline text-2xl">{project.title}</CardTitle>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </div>
                <p className="text-muted-foreground">{project.description}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex gap-4">
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Demo</a>
                </Button>
                {project.certificateUrl !== "#" && (
                  <Button asChild variant="outline" className="font-bold">
                    <a href={project.certificateUrl} target="_blank" rel="noopener noreferrer">Certificate</a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
