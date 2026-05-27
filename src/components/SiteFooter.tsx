import { Phone, Instagram, Facebook } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-primary-deep text-primary-foreground">
      <div className="container mx-auto flex flex-col items-center justify-center gap-4 px-4 py-8 sm:flex-row sm:gap-10">
        <a href="tel:+2250706964563" className="flex items-center gap-2 text-sm transition-colors hover:text-primary">
          <Phone className="h-4 w-4" /> +225 07 06 96 45 63
        </a>
        <a href="https://www.instagram.com/silprovet" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm transition-colors hover:text-primary">
          <Instagram className="h-4 w-4" /> Instagram
        </a>
        <a href="https://www.facebook.com/silprovet" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm transition-colors hover:text-primary">
          <Facebook className="h-4 w-4" /> Facebook
        </a>
        <a href="https://www.tiktok.com/@silprovet" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm transition-colors hover:text-primary">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/10 text-primary">🎵</span> TikTok
        </a>
      </div>
    </footer>
  );
}
