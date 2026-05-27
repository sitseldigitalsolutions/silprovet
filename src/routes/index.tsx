import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import {
  ShieldCheck,
  TrendingUp,
  Heart,
  Activity,
  Droplets,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

import bottle from "@/assets/silprovet-bottle.png";
import chickens from "@/assets/chickens.png";

export const Route = createFileRoute("/")({
  component: Home,
});

const benefits = [
  {
    icon: ShieldCheck,
    text: "Improve livestock resistance",
  },
  {
    icon: TrendingUp,
    text: "Boost growth & egg productivity",
  },
  {
    icon: Droplets,
    text: "Improve liver health",
  },
  {
    icon: Heart,
    text: "Reduce mortality",
  },
  {
    icon: Activity,
    text: "Reduce disease risks",
  },
];

const heroSlides = [
  {
    image: bottle,
    title: "Advanced Veterinary Support",
    description:
      "Supporting immunity, liver health and productive livestock performance.",
  },
  {
    image: chickens,
    title: "Healthier Poultry",
    description:
      "Enhance poultry vitality and egg productivity with reliable care.",
  },
  {
    image: bottle,
    title: "Stronger Herds",
    description:
      "Reduce stress and support better growth across livestock.",
  },
];

function Home() {
  const [sent, setSent] = useState(false);
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [api]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* HERO FULL BANNER */}
<section className="relative overflow-hidden">
  <Carousel
    setApi={setApi}
    opts={{
      loop: true,
    }}
    className="w-full"
  >
    <CarouselContent>
      {heroSlides.map((slide) => (
        <CarouselItem key={slide.title}>
          <div className="relative h-[75vh] w-full overflow-hidden">
            <img
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Banner Content */}
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-6">
                <div className="max-w-2xl text-white">
                  <div className="inline-flex rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur">
                    Veterinary Wellness
                  </div>

                  <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
                    {slide.title}
                  </h1>

                  <p className="mt-6 text-lg leading-8 text-white/90 md:text-xl">
                    {slide.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <Button
                      asChild
                      size="lg"
                      className="rounded-full px-8 py-6 text-base"
                    >
                      <Link to="/checkout">Order Now</Link>
                    </Button>

                    <Button
                      asChild
                      variant="secondary"
                      size="lg"
                      className="rounded-full px-8 py-6 text-base"
                    >
                      <Link to="#about">Learn More</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CarouselItem>
      ))}
    </CarouselContent>

    <CarouselPrevious className="left-6 z-20" />
    <CarouselNext className="right-6 z-20" />
  </Carousel>
</section>

{/* CONTENT BELOW BANNER */}
<section className="container mx-auto px-6 py-24">
  <div className="mx-auto max-w-4xl text-center">
    <div className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
      Silprovet Benefits
    </div>

    <h2 className="mt-6 text-4xl font-black text-primary-deep md:text-6xl">
      Advanced Veterinary Nutrition For Healthier Livestock
    </h2>

    <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
      Silprovet supports immunity, liver health, productivity and overall
      livestock wellness with science-backed veterinary nutrition.
    </p>
  </div>

  {/* BENEFITS */}
  <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {benefits.map((item) => (
      <div
        key={item.text}
        className="flex items-center gap-4 rounded-3xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
          <item.icon className="h-6 w-6 text-primary" />
        </div>

        <span className="text-base font-semibold">
          {item.text}
        </span>
      </div>
    ))}
  </div>
</section>

      {/* ABOUT */}
      <section
        id="about"
        className="bg-secondary/40 py-24"
      >
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              About Us
            </div>

            <h2 className="mt-6 text-4xl font-black text-primary-deep md:text-5xl">
              Science-Backed Veterinary Wellness
            </h2>

            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Silprovet helps livestock maintain stronger immunity, healthier
              liver function, improved productivity and better overall wellness.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "Stronger Immunity",
                description:
                  "Supports resistance against stress and diseases.",
              },
              {
                title: "Better Productivity",
                description:
                  "Encourages growth and egg production performance.",
              },
              {
                title: "Lower Mortality",
                description:
                  "Improves survival and reduces health risks.",
              },
              {
                title: "Healthier Herds",
                description:
                  "Daily nutritional support for livestock wellness.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border bg-background p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <h3 className="text-xl font-bold text-primary-deep">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-24">
        <div className="rounded-[40px] bg-primary px-8 py-16 text-center text-white shadow-2xl">
          <h2 className="text-4xl font-black">
            Ready to support healthier livestock?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Join thousands of farmers trusting Silprovet for advanced veterinary
            wellness and nutrition.
          </p>

          <Button
            asChild
            size="lg"
            variant="secondary"
            className="mt-8 rounded-full px-10"
          >
            <Link to="/checkout">Place Your Order</Link>
          </Button>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-secondary/40 py-24">
        <div className="container mx-auto grid gap-10 px-6 lg:grid-cols-2">
          
          {/* FORM */}
          <div className="rounded-[32px] border bg-background p-8 shadow-sm">
            <h2 className="text-3xl font-bold text-primary-deep">
              Contact Us
            </h2>

            <p className="mt-3 text-muted-foreground">
              Have questions or wholesale inquiries? Send us a message.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-8 space-y-5"
            >
              {sent ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />

                  <h3 className="mt-4 text-2xl font-bold">
                    Message Sent!
                  </h3>

                  <p className="mt-2 text-muted-foreground">
                    We'll contact you shortly.
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <Label>Name</Label>
                    <Input className="mt-2" required />
                  </div>

                  <div>
                    <Label>Email</Label>
                    <Input type="email" className="mt-2" required />
                  </div>

                  <div>
                    <Label>Message</Label>
                    <Textarea rows={5} className="mt-2" required />
                  </div>

                  <Button className="w-full" size="lg">
                    Send Message
                  </Button>
                </>
              )}
            </form>
          </div>

          {/* CONTACT INFO */}
          <div className="space-y-6">
            {[
              {
                icon: Phone,
                title: "Phone",
                value: "+225 07 06 96 45 63",
              },
              {
                icon: Mail,
                title: "Email",
                value: "contact@silprovet.com",
              },
              {
                icon: MapPin,
                title: "Address",
                value: "Abidjan, Côte d'Ivoire",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-3xl border bg-background p-6 shadow-sm"
              >
                <item.icon className="h-6 w-6 text-primary" />

                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}

            <div className="overflow-hidden rounded-[32px] border shadow-sm">
              <iframe
                title="location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-4.048%2C5.300%2C-3.980%2C5.338&layer=mapnik"
                className="h-[320px] w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}