import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Shield, Clock, MapPin, Quote } from "lucide-react";
import { milestones, values } from "@/lib/data";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background animated-bg">
      <Navbar />
      <div className="pt-24 sm:pt-32 pb-16">
        <div className="container-custom max-w-[1280px] mx-auto">
          {/* Hero */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <span className="label-mono text-primary mb-4 block">WHO WE ARE</span>
              <h1 className="heading-1 mb-6">
                Empowering Nigerians with fast, reliable{" "}
                <span className="text-primary">digital tools</span>
              </h1>
              <p className="text-body mb-8">
                We are building the infrastructure for the everyday Nigerian digital experience.
                From financial utilities to regulatory navigation, Naija Daily Helper is your digital compass.
              </p>
              <button className="btn-primary">Our Mission</button>
            </div>
            <div className="glass-card aspect-video rounded-2xl overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-forest-accent/30 flex items-center justify-center">
                <Shield className="h-20 w-20 text-primary/30" />
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="heading-2 text-center mb-12">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {values.map((value) => (
                <div key={value.title} className="glass-card p-8 hover:border-primary/30 transition-colors rounded-xl">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6">
                    {value.icon === "Shield" && <Shield className="h-6 w-6" />}
                    {value.icon === "Clock" && <Clock className="h-6 w-6" />}
                    {value.icon === "MapPin" && <MapPin className="h-6 w-6" />}
                  </div>
                  <h3 className="font-inter text-headline-md text-on-surface mb-3">{value.title}</h3>
                  <p className="font-inter text-body-sm text-on-surface-variant">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-20">
            <h2 className="heading-2 mb-4">The Journey</h2>
            <p className="text-body mb-12 max-w-xl">From a simple concept in Lagos to a nationwide utility ecosystem.</p>
            <div className="relative pl-6 border-l-2 border-primary/30 space-y-10">
              {milestones.map((item, index) => (
                <div key={item.year} className="relative">
                  <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-surface" />
                  {index < milestones.length - 1 && (
                    <div className="absolute -left-[25px] top-5 w-0.5 h-[calc(100%+24px)] bg-primary/20" />
                  )}
                  <span className="font-mono text-label-sm text-primary uppercase tracking-wider mb-1 block">
                    {item.year}
                  </span>
                  <h4 className="font-inter text-headline-md text-on-surface mb-1">{item.title}</h4>
                  <p className="font-inter text-body-sm text-on-surface-variant max-w-xl">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Founder Quote */}
          <div className="glass-card p-8 md:p-12 rounded-2xl">
            <Quote className="h-10 w-10 text-primary mb-6" />
            <h2 className="font-inter text-2xl md:text-3xl font-bold italic text-on-surface mb-6 leading-relaxed">
              &ldquo;We didn&apos;t build this to just be another app. We built it to be the reliable partner Nigerians can count on every single day.&rdquo;
            </h2>
            <div>
              <p className="font-inter font-bold text-on-surface">Chidi Okoro</p>
              <p className="font-inter text-sm text-on-surface-variant">Founder & CEO, Naija Daily Helper</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
