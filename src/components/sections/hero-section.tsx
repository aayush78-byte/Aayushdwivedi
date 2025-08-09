import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section id="home" className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-background bg-grid-white/[0.05]"></div>
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        <div className="absolute top-1/4 left-1/2 w-96 h-96 bg-primary/20 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/2 w-96 h-96 bg-accent/20 rounded-full filter blur-3xl opacity-30 animate-pulse [animation-delay:400ms]"></div>
      </div>
      <div className="z-10 flex flex-col items-center space-y-8 px-4">
        <div className="font-headline font-bold text-5xl md:text-7xl lg:text-8xl tracking-tighter space-y-2">
          <h1 className="animate-slide-in opacity-0">Aayush Dwivedi</h1>
          <p className="text-2xl md:text-4xl lg:text-5xl text-primary animate-slide-in [animation-delay:200ms] opacity-0">
            Code, Build, Repeat
          </p>
        </div>
        <p className="max-w-2xl text-lg md:text-xl text-muted-foreground animate-slide-in [animation-delay:400ms] opacity-0">
          A passionate developer transforming ideas into robust and beautiful applications.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 animate-slide-in [animation-delay:600ms] opacity-0">
          <Button size="lg" asChild className="font-bold bg-accent hover:bg-accent/90 text-accent-foreground">
            <a href="#" download>Download CV</a>
          </Button>
          <Button size="lg" variant="outline" asChild className="font-bold">
            <Link href="#contact">Get in Touch</Link>
          </Button>
        </div>
      </div>
      <Link href="#about" className="absolute bottom-10 animate-bounce" aria-label="Scroll to about section">
        <ArrowDown className="h-8 w-8 text-muted-foreground" />
      </Link>
    </section>
  );
}
