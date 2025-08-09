import { Icons } from "./icons";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 md:px-6 py-8 flex flex-col sm:flex-row items-center justify-between">
        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} Aayush Dwivedi. All rights reserved.
        </p>
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          <a href="https://github.com/aayush78-byte" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary-foreground transition-colors">
            <Icons.github className="h-6 w-6" />
          </a>
          <a href="https://www.linkedin.com/in/aayush-dwivedi-137a48279?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary-foreground transition-colors">
            <Icons.linkedin className="h-6 w-6" />
          </a>
          <a href="https://www.instagram.com/aayushdwivedi_up78/profilecard/?igsh=MTN2cTFpb2prZHUzeg==" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary-foreground transition-colors">
            <Icons.twitter className="h-6 w-6" />
          </a>
        </div>
      </div>
    </footer>
  );
}
