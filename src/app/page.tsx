"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  Wrench, 
  Settings, 
  Cog, 
  Zap,
  Star,
  ArrowRight,
  ArrowDown,
  Phone,
  Clock,
  Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
// Workshop service highlights
const services = [
  {
    id: "tune-up",
    name: "Basic Tune-Up",
    icon: Settings,
    description: "Complete bike adjustment and safety check",
  },
  {
    id: "full-service",
    name: "Full Service",
    icon: Wrench,
    description: "Comprehensive overhaul with all adjustments",
  },
  {
    id: "brake",
    name: "Brake Adjustment",
    icon: Cog,
    description: "Brake calibration and pad replacement",
  },
];

// Customer reviews
const testimonials = [
  {
    id: 1,
    name: "Luke Dodge",
    rating: 5,
    review: "Local Guide with 15 reviews. Great experience with The Bike Mech on the South Coast.",
    source: "Google Review",
  },
  {
    id: 2,
    name: "Estie Potgieter",
    rating: 5,
    review: "Excellent service! Clive looked after my bike during Go2Berg and I never had to have even one worry about my bike. Even my valve caps got attention. He really went the extra mile every day. Highly recommended!",
    source: "Google Review",
  },
  {
    id: 3,
    name: "Gillian Bure",
    rating: 5,
    review: "Mtbking with the south coasters once a year is such a treat. They really have it all, wonderful trails in the area, they drink beer with breakfast after their rides, and to top it all, have their own friendly bike mechanic riding with them!",
    source: "Google Review",
  },
  {
    id: 4,
    name: "Earl Harris",
    rating: 5,
    review: "Excellent service. Clive shows a lot of attention to detail and did more than I asked for. He knows what he's doing and who better to look after your bike than an avid cyclist himself. I will recommend Clive to anyone.",
    source: "Google Review",
  },
  {
    id: 5,
    name: "Cabri van Zyl",
    rating: 5,
    review: "I am so grateful for this amazing mobile service in my area. Clive always goes the extra mile. He takes care of my beautiful bike with superior knowledge. Very reasonable priced as well. Super convenient. Thank you Clive.",
    source: "Google Review",
  },
  {
    id: 6,
    name: "John Devonport",
    rating: 5,
    review: "Day 5 on Go2berg and Clint from the Bike Mech came to my rescue twice in one day when my free wheel bearing disintegrated! Thanks for getting my bike fixed so quickly and efficiently enabling me to finish the race!",
    source: "Google Review",
  },
  {
    id: 7,
    name: "Steve Millingham",
    rating: 5,
    review: "Clive has been advising me for the past 4 years. He is always honest and provides options. I have used him to help sell 4 bikes and each service has surpassed my expectations.",
    source: "Google Review",
  },
  {
    id: 8,
    name: "Craig Hohls",
    rating: 5,
    review: "Nice to meet Clive and get my bike sorted out. Great service!",
    source: "Google Review",
  },
  {
    id: 9,
    name: "Brian Style",
    rating: 5,
    review: "Clive always looks after my bike at Sani, and he always goes out of his way to make sure my bike is 100% ready for each day. He even serviced my riding prosthetic leg at the last Sani event.",
    source: "Google Review",
  },
  {
    id: 10,
    name: "Bob Clark",
    rating: 5,
    review: "The best bike mechanic by far. Couldn't ask for a better service for my bike. Clive is very helpful, friendly, and enthusiastic.",
    source: "Google Review",
  },
  {
    id: 11,
    name: "Kim Jones",
    rating: 5,
    review: "Clive is very knowledgeable and got me a great deal on my bike. I'm about to upgrade and will definitely be asking him to assist me.",
    source: "Google Review",
  },
  {
    id: 12,
    name: "Eamonn O'Neill",
    rating: 5,
    review: "Exceptional service! Clive the mobile bicycle mechanic arrived promptly and efficiently fixed my bike on the spot. Their expertise was evident as they quickly diagnosed and resolved the issue.",
    source: "Google Review",
  },
  {
    id: 13,
    name: "Charl Matthysen",
    rating: 5,
    review: "Thank you for your best services always spot on giving us a confident ride. Highly recommended.",
    source: "Google Review",
  },
  {
    id: 14,
    name: "Heather Malan",
    rating: 5,
    review: "Great service always. Also great that he collects and delivers. Thanks Clive.",
    source: "Google Review",
  },
  {
    id: 15,
    name: "Jonathan Lewarne",
    rating: 5,
    review: "I highly recommend the Bike Mech. Great guys with a great attitude and work ethic.",
    source: "Google Review",
  },
  {
    id: 16,
    name: "Bridgette Best",
    rating: 5,
    review: "Personalized, professional, patient and all round such a great service to have around South coast. Especially for women.",
    source: "Google Review",
  },
  {
    id: 17,
    name: "Tony Forbes",
    rating: 5,
    review: "Fantastic service and always goes the extra mile.",
    source: "Google Review",
  },
  {
    id: 18,
    name: "Mike Bennison",
    rating: 5,
    review: "Very good prompt professional service.",
    source: "Google Review",
  },
  {
    id: 19,
    name: "Shane Weller",
    rating: 5,
    review: "Great service from The Bike Mech. Highly recommended!",
    source: "Google Review",
  },
];

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 768);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const step = isDesktop ? 3 : 1;

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + step) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - step + testimonials.length) % testimonials.length);
  };

  const visibleTestimonials = (): typeof testimonials => {
    const result: typeof testimonials = [];
    for (let i = 0; i < step; i++) {
      const index = (currentTestimonial + i) % testimonials.length;
      result.push(testimonials[index]);
    }
    return result;
  };

  const totalDots = Math.ceil(testimonials.length / step);
  const currentDot = Math.floor(currentTestimonial / step);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 lg:px-8 overflow-hidden">
        {/* Decorative Bike Graphics */}
        <div className="absolute inset-0 pointer-events-none">
          <img 
            src="/images/bike-graphic.png" 
            alt="" 
            className="absolute left-0 top-1/4 w-48 md:w-64 lg:w-80 opacity-5"
          />
          <img 
            src="/images/bike-graphic.png" 
            alt="" 
            className="absolute right-0 bottom-1/4 w-48 md:w-64 lg:w-80 opacity-5 scale-x-[-1]"
          />
          <img 
            src="/images/bike-graphic.png" 
            alt="" 
            className="absolute left-1/4 bottom-20 w-32 md:w-48 opacity-10"
          />
        </div>
        
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={false}
            animate="visible"
            variants={stagger}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <Badge className="bg-[#22c55e]/20 text-[#22c55e] border-[#22c55e]/30 px-4 py-1">
                Bicycle repair, event support and used bikes
              </Badge>
            </motion.div>
            
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6"
            >
              <span className="text-white">Bike repairs in </span>
              <span className="gradient-text">Umtentweni</span>
            </motion.h1>
            
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-zinc-400 mb-8 max-w-2xl mx-auto"
            >
              Clive services road, mountain, and e-bikes at the South Coast workshop,
              from tune-ups and brake repairs to race-week support.
            </motion.p>
            
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/contact">
                <Button size="lg" className="btn-primary px-8">
                  Book a Service
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="btn-secondary px-8">
                  View Services
                </Button>
              </Link>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-12 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm text-zinc-500 px-4"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#22c55e]" />
                <span>Clear repair quotes</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#22c55e]" />
                <span>Collection by arrangement</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-[#22c55e]" />
                <span>Urgent repairs discussed directly</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <button
          type="button"
          aria-label="Scroll to workshop services"
          onClick={() => {
            const servicesSection = document.getElementById("services");
            if (servicesSection) {
              servicesSection.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-8 h-8 text-[#22c55e]" />
          </motion.div>
        </button>
      </section>

      <section className="py-16 px-4 lg:px-8 border-y border-white/10">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-8">
            <Badge className="bg-[#22c55e]/20 text-[#22c55e] border-[#22c55e]/30 px-4 py-1">
              Workshop in Umtentweni
            </Badge>
            <h2 className="mt-4 text-3xl font-bold text-white">Practical bicycle care, explained clearly</h2>
            <p className="mx-auto mt-3 max-w-2xl text-zinc-400">
              Bring the bike in or send a few photos and a description. We will confirm the likely
              work, discuss parts, and agree on timing before repairs begin.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Repairs and servicing", text: "Tune-ups, brake and gear adjustments, punctures, cables, and full services.", icon: Wrench },
              { title: "Race event support", text: "Mechanical support for Sani2c, Go2Berg, Berg n Bush, and other local events.", icon: Shield },
              { title: "Used bike sales", text: "Pre-owned bikes checked by Clive, with trade-ins and consignment discussed locally.", icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="p-6">
                  <Icon className="mb-4 h-6 w-6 text-[#22c55e]" aria-hidden="true" />
                  <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.text}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <Badge className="mb-4 border-[#22c55e]/30 bg-[#22c55e]/20 px-4 py-1 text-[#22c55e]">
              How the workshop helps
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              From a noisy brake to an event-ready bike
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Diagnose before replacing",
                text: "We check the wear, adjustment and affected parts first, so you understand what needs attention and what can wait.",
              },
              {
                title: "Road and mountain bikes",
                text: "Repairs cover everyday commuter, road, mountain and e-bike setups, including tune-ups, gears, brakes, cables and punctures.",
              },
              {
                title: "Support away from the workshop",
                text: "Clive provides mobile mechanical support at cycling events, with arrangements made ahead of race week.",
              },
            ].map((item) => (
              <Card key={item.title} className="glass-card p-6">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Triangle Indicator */}
      <div className="lg:hidden relative">
        <div className="absolute left-1/2 -translate-x-1/2 -top-6">
          <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[20px] border-t-[#22c55e]" />
        </div>
      </div>

      {/* Services Preview Section */}
      <section id="services" className="py-20 px-4 lg:px-8">
        <div className="container mx-auto">
          <motion.div
            initial={false}
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-white mb-4">
              Repair <span className="gradient-text">Services</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-zinc-400 max-w-2xl mx-auto">
              Tune-ups, full services, drivetrain work, brake adjustments, puncture repairs,
              cables and custom builds from the Umtentweni workshop.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 3).map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass-card glass-card-hover p-6 h-full">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#22c55e]/20 to-[#06b6d4]/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-[#22c55e]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-1">{service.name}</h3>
                        <p className="text-zinc-400 text-sm">{service.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link href="/services">
              <Button size="lg" variant="outline" className="btn-secondary px-8">
                View All Services
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 lg:px-8 bg-white/[0.02]">
        <div className="container mx-auto">
          <motion.div
            initial={false}
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-white mb-4">
              Notes from <span className="gradient-text">Local Riders</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-zinc-400 max-w-2xl mx-auto">
              Feedback from cyclists who have brought bikes to the workshop or asked for race support.
            </motion.p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {visibleTestimonials().map((testimonial, idx) => (
                <Card key={`${testimonial.id}-${idx}`} className="glass-card p-4 md:p-6">
                  <div className="flex gap-1 mb-2 md:mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-4 md:w-4 fill-[#22c55e] text-[#22c55e]" />
                    ))}
                  </div>

                  <p className="text-zinc-300 text-xs md:text-sm mb-3 md:mb-4 leading-relaxed">
                    "{testimonial.review}"
                  </p>
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-[#22c55e] to-[#06b6d4] flex items-center justify-center text-black font-bold text-xs md:text-sm">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-medium text-xs md:text-sm">{testimonial.name}</p>
                      <p className="text-zinc-500 text-[10px] md:text-xs">{testimonial.source}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Navigation arrows */}
            <div className="flex justify-center gap-4 mt-4 md:mt-8">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-4">
              {Array.from({ length: totalDots }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index * step)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentDot
                      ? "bg-[#22c55e] w-6"
                      : "bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 lg:px-8">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#22c55e]/10 to-[#06b6d4]/10" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Need Your Bike <span className="gradient-text">Ready to Ride?</span>
              </h2>
              <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
                Send the bike and repair details below. Clive will confirm the work,
                timing, and a quote before starting.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact">
                  <Button size="lg" className="btn-primary px-8">
                    Book a Service
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <a href="https://wa.me/27623235295" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="btn-secondary px-8">
                    <Phone className="mr-2 w-4 h-4" />
                    WhatsApp Us
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
