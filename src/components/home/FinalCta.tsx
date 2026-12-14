import { useRef, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { menuConfig } from "@/data/menu";
import type { PageRoute, ProductDivision } from "@/types/navigation";

interface FinalCtaProps {
  onNavigate: (route: PageRoute, division?: ProductDivision) => void;
}

export function FinalCta({ onNavigate }: FinalCtaProps) {
  const prefersReduced = useReducedMotion();
  const buttonWrapRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !buttonWrapRef.current) return;
    const rect = buttonWrapRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = Math.max(-16, Math.min(16, (e.clientX - cx) * 0.2));
    const dy = Math.max(-12, Math.min(12, (e.clientY - cy) * 0.2));
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your Name, Email, and Message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setConfirmedRef(`APT-SL-${Math.floor(10000 + Math.random() * 90000)}`);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <section className="bg-white dark:bg-[#0A0A0A]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 rounded-md border border-neutral-200 bg-[#FAFAFA] p-6 sm:p-10 lg:grid-cols-12 dark:border-neutral-800 dark:bg-[#121212]">
          {/* Left Headline & Address Summary */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-[var(--sl-accent-text)] uppercase">
                Book Appointment
              </p>
              <h2 className="font-editorial text-3xl font-medium tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                Looking for a trusted garment manufacturer?{" "}
                <span className="italic text-[var(--sl-accent)]">
                  Let&apos;s start the conversation today.
                </span>
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-300">
                Schedule a sourcing briefing at our Dhaka HQ or coordinate initial
                tailoring prototypes with our London sample room.
              </p>
            </div>

            <div className="space-y-3 border-t border-neutral-200 pt-5 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sl-accent-text)]" />
                <span>{menuConfig.company.address}</span>
              </div>
              <div className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-[var(--sl-accent-text)]" />
                <a
                  href={`tel:${menuConfig.company.phone.replace(/[^+\d]/g, "")}`}
                  className="py-1 underline-offset-4 hover:underline"
                >
                  {menuConfig.company.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[var(--sl-accent-text)]" />
                <a
                  href={`mailto:${menuConfig.company.email}`}
                  className="py-1 underline-offset-4 hover:underline"
                >
                  {menuConfig.company.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Inline Book Appointment Form */}
          <div className="lg:col-span-7">
            <Card className="bg-white dark:bg-[#161616]">
              <CardContent className="p-6 sm:p-8">
                {confirmedRef ? (
                  <div className="space-y-5 py-4">
                    <div className="flex items-start gap-3 rounded-md bg-neutral-950 p-5 text-white">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--sl-accent-text)]" />
                      <div className="space-y-1">
                        <p className="font-mono text-xs text-neutral-300 tabular-nums">
                          Reference · {confirmedRef}
                        </p>
                        <h3 className="font-display text-lg font-semibold">
                          Appointment Request Received
                        </h3>
                        <p className="text-xs text-neutral-300">
                          Our Dhaka and London merchandising desk will follow up
                          within 24 hours.
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setConfirmedRef(null)}
                    >
                      Book Another Session
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    {error && (
                      <div
                        role="alert"
                        className="rounded-md border border-[var(--sl-accent)] bg-red-50/80 px-4 py-3 text-xs font-medium text-[var(--sl-accent-text)] dark:bg-red-950/30"
                      >
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="home-apt-name">Name *</Label>
                        <Input
                          id="home-apt-name"
                          autoComplete="name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Name"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="home-apt-email">Email *</Label>
                        <Input
                          id="home-apt-email"
                          type="email"
                          autoComplete="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="home-apt-phone">
                        Phone / WhatsApp Number
                      </Label>
                      <Input
                        id="home-apt-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+880 / +44 / +1..."
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="home-apt-msg">Message *</Label>
                      <Textarea
                        id="home-apt-msg"
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share your target product category, estimated quantity, or appointment preference..."
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div
                        ref={buttonWrapRef}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                      >
                        <motion.div
                          animate={{ x: offset.x, y: offset.y }}
                          transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 18,
                          }}
                        >
                          <Button type="submit" size="lg" className="group">
                            Book Appointment
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Button>
                        </motion.div>
                      </div>

                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => onNavigate("sustainability")}
                      >
                        Sustainability Standards →
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
