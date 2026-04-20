"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Linkedin,
  Send,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { useForm, ValidationError } from "@formspree/react";
import { toast } from "sonner";
import Image from "next/image";

const brand = {
  name: "Dark Web Solution",
  tagline: "Innovating tomorrow's solutions today",
  email: "hello@yourbrand.com",
  phone: "+1 (555) 123-4567",
  address: "123 Tech Park, San Francisco, CA",
  social: {
    instagram: "https://instagram.com/yourbrand",
    twitter: "https://twitter.com/yourbrand",
    linkedin: "https://linkedin.com/company/yourbrand",
  },
  coordinates: "37.7749,-122.4194",
};

const socialLinks = [
  {
    icon: Instagram,
    color: "text-green-500",
    url: brand.social.instagram,
    name: "Instagram",
  },
  {
    icon: Twitter,
    color: "text-green-400",
    url: brand.social.twitter,
    name: "Twitter",
  },
  {
    icon: Linkedin,
    color: "text-green-600",
    url: brand.social.linkedin,
    name: "LinkedIn",
  },
];

export default function ContactPage() {
  const [state, handleSubmit] = useForm("mqkvrvjo");
  const formRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (state.succeeded) {
      toast.success("Message sent successfully!", {
        description: `Thank you for contacting ${brand.name}! We'll respond within 24 hours.`,
        duration: 5000,
        style: {
          background: "#22c55e",
          color: "white",
          border: "none",
        },
      });
      formRef.current?.reset();
    }

    if (!state.submitting && state.errors?.length > 0) {
      toast.error("Failed to send message", {
        description: "Please check your inputs and try again.",
        duration: 5000,
      });
    }
  }, [state]);

  const handleMouseMove = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const contactItems = [
    {
      icon: Mail,
      title: "Email",
      items: [brand.email, "support@yourbrand.com"],
      links: [`mailto:${brand.email}`, "mailto:support@yourbrand.com"],
    },
    {
      icon: Phone,
      title: "Phone",
      items: [brand.phone, "+1 (555) 987-6543"],
      links: [`tel:${brand.phone}`, "tel:+15559876543"],
    },
    {
      icon: MapPin,
      title: "Office",
      items: [brand.address],
    },
  ];

  return (
    <div
      className="min-h-screen w-full bg-black text-white"
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="fixed hidden md:block pointer-events-none w-64 h-64 rounded-full bg-green-500/10 blur-xl -translate-x-1/2 -translate-y-1/2 z-0"
        animate={{
          x: cursorPos.x,
          y: cursorPos.y,
          transition: { type: "spring", damping: 20, stiffness: 100 },
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24 relative z-10">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="text-2xl font-bold text-green-500 mb-6">
            {brand.name}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-white">
            Let's Connect
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            {brand.tagline} Our team typically responds within 24 hours.
          </p>
        </motion.section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-700 shadow-lg">
              <h2 className="text-2xl font-bold mb-8 text-green-400">
                Contact Information
              </h2>
              <div className="space-y-8">
                {contactItems.map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="bg-green-500/10 p-3 rounded-xl">
                      <item.icon className="text-green-500 h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">
                        {item.title}
                      </h3>
                      {item.items.map((text, i) =>
                        item.links ? (
                          <a
                            key={i}
                            href={item.links[i]}
                            className="text-gray-300 hover:text-green-400 block"
                          >
                            {text}
                          </a>
                        ) : (
                          <p key={i} className="text-gray-300">
                            {text}
                          </p>
                        )
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-12">
                <h3 className="font-semibold text-lg mb-6">Follow Us</h3>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.95 }}
                      className={`${social.color} bg-zinc-800 p-3 rounded-xl border border-zinc-700`}
                      aria-label={social.name}
                    >
                      <social.icon className="h-5 w-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.01 }}
              className="rounded-2xl overflow-hidden border-2 border-green-500/20 shadow-lg"
            >
              <iframe
                className="w-full h-64 md:h-80"
                loading="lazy"
                allowFullScreen
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.158572329635!2d-122.4194!3d37.7749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjYiTiAxMjLCsDI1JzA5LjkiVw!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus`}
              ></iframe>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-zinc-900 p-8 rounded-2xl border border-zinc-700 shadow-lg"
          >
            <h2 className="text-2xl font-bold mb-8 text-green-400">
              Send Us a Message
            </h2>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <input type="text" name="_gotcha" style={{ display: "none" }} />
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Full Name <span className="text-green-500">*</span>
                </label>
                <Input
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  required
                  aria-required="true"
                />
                <ValidationError
                  prefix="Name"
                  field="name"
                  errors={state.errors}
                  className="text-sm text-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Email Address <span className="text-green-500">*</span>
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  required
                  aria-required="true"
                />
                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                  className="text-sm text-red-500"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Your Message <span className="text-green-500">*</span>
                </label>
                <Textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell us about your project..."
                  required
                  aria-required="true"
                />
                <ValidationError
                  prefix="Message"
                  field="message"
                  errors={state.errors}
                  className="text-sm text-red-500"
                />
              </div>

              <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
              >
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-white text-black"
                  disabled={state.submitting}
                  size="lg"
                >
                  {state.submitting ? (
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  ) : (
                    <AnimatePresence mode="wait">
                      {isHovered ? (
                        <motion.span
                          key="send"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center"
                        >
                          <Send className="h-5 w-5 mr-2" />
                          Send Now
                        </motion.span>
                      ) : (
                        <motion.span
                          key="default"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center"
                        >
                          <CheckCircle className="h-5 w-5 mr-2" />
                          Send Message
                        </motion.span>
                      )}
                    </AnimatePresence>
                  )}
                </Button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
