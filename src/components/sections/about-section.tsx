"use client";

import { Icons } from '@/components/icons';

const skills = [
  { name: 'HTML', icon: Icons.html },
  { name: 'CSS', icon: Icons.css },
  { name: 'JavaScript', icon: Icons.javascript },
  { name: 'React', icon: Icons.react },
  { name: 'Python', icon: Icons.python },
  { name: 'Django', icon: Icons.django },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-12">
            <div className="space-y-6 text-center">
              <h2 className="font-headline text-4xl md:text-5xl font-bold">About Me</h2>
              <p className="text-lg text-muted-foreground">
                I'm a versatile developer with a passion for creating efficient and user-friendly web applications. My toolbox is packed with modern technologies, and I'm always eager to learn and grow.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold font-headline text-center">My Skills</h3>
              <div className="flex flex-wrap gap-4 justify-center">
                {skills.map(({ name, icon: Icon }) => (
                  <div key={name} className="flex items-center gap-2 p-3 bg-secondary rounded-lg transition-all duration-300 hover:bg-primary/10 hover:shadow-lg hover:-translate-y-1">
                    <Icon className="h-6 w-6 text-primary" />
                    <span className="font-medium">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
