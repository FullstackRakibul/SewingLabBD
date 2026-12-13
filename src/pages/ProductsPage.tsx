import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Calendar,
  MapPin,
  Phone,
  Plus,
  Check,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Typography } from "@/components/ui/typography";
import { ApparelImage } from "@/components/common/ApparelImage";
import { PageBanner } from "@/components/common/PageBanner";
import { productDivisions, menuConfig } from "@/data/menu";
import {
  PRODUCT_DIVISIONS_DATA,
  type ProductPiece,
} from "@/data/productsData";
import type { CatalogItem } from "@/data/apparelData";
import type { PageRoute, ProductDivision } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface ProductsPageProps {
  activeDivision: ProductDivision;
  onSelectDivision: (division: ProductDivision) => void;
  onInspectPiece: (item: CatalogItem) => void;
  onAddToInquiry: (item: CatalogItem) => void;
  onNavigate: (route: PageRoute) => void;
  inquiryIds: string[];
}

function toCatalogItem(
  piece: ProductPiece,
  divisionTitle: string
): CatalogItem {
  return {
    id: piece.id,
    styleCode: piece.styleCode,
    name: piece.name,
    category: "Knitwear",
    fabric: `${divisionTitle} · ${piece.fabric}`,
    gsm: piece.gsm,
    moq: piece.moq,
    fobRange: piece.fobRange,
    leadTimeDays: piece.leadTimeDays,
    sizes: piece.sizes,
    colorways: piece.colorways,
    certifications: piece.certifications,
    image: piece.image,
    imageAlt: piece.imageAlt,
    silhouetteType:
      piece.silhouetteType === "blazer" ||
      piece.silhouetteType === "trench" ||
      piece.silhouetteType === "jacket"
        ? "jacket"
        : piece.silhouetteType === "trouser"
          ? "trouser"
          : piece.silhouetteType === "shirt"
            ? "shirt"
            : "hoodie",
    description: piece.description,
  };
}

export function ProductsPage({
  activeDivision,
  onSelectDivision,
  onInspectPiece,
  onAddToInquiry,
  onNavigate,
  inquiryIds,
}: ProductsPageProps) {
  const profile =
    PRODUCT_DIVISIONS_DATA[activeDivision] ??
    PRODUCT_DIVISIONS_DATA.womenswear;

  // Book Appointment & Product Query state
  const [meetingType, setMeetingType] = useState<
    "Dhaka Studio Visit" | "Video Consultation" | "Sample Review"
  >("Dhaka Studio Visit");
  const [preferredDate, setPreferredDate] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim() || !email.trim()) {
      setFormError("Please enter your Name and Email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please provide a valid email address.");
      return;
    }

    if (!message.trim()) {
      setFormError("Please enter a brief product query or appointment note.");
      return;
    }

    const ref = `APT-SL-${Math.floor(10000 + Math.random() * 90000)}`;
    setBookingRef(ref);
    setName("");
    setEmail("");
    setMessage("");
    setPreferredDate("");
  };

  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      {/* 1. Photographic Sewing & Fashion Division Header ("Our Product") */}
      <PageBanner image={profile.heroImage} imageAlt={profile.heroImageAlt}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-8">
            <Typography variant="kicker">Our Product</Typography>
            <Typography as="h1" variant="h1" className="text-white">
              {profile.headline}
            </Typography>
            <Typography variant="lead" className="text-neutral-200">
              {profile.description}
            </Typography>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-md border border-white/15 bg-black/65 p-5 backdrop-blur-sm space-y-2.5">
              <p className="font-display text-xs font-semibold tracking-wider text-neutral-300 uppercase">
                Division Capabilities
              </p>
              <ul className="space-y-1.5 text-xs text-neutral-200">
                {profile.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--sl-accent)] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Division Switcher Bar */}
        <div
          role="tablist"
          aria-label="Product divisions"
          className="mt-8 flex flex-wrap items-center gap-1.5 border-t border-white/15 pt-6"
        >
          {productDivisions.map((div) => {
            const active = div.id === activeDivision;
            return (
              <button
                key={div.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onSelectDivision(div.id);
                  setBookingRef(null);
                }}
                className={cn(
                  "rounded-md border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                  active
                    ? "border-[var(--sl-accent)] bg-[var(--sl-accent)] text-white"
                    : "border-white/25 bg-black/50 text-neutral-100 hover:border-white hover:bg-black/80"
                )}
              >
                {div.label}
              </button>
            );
          })}
        </div>
      </PageBanner>

      {/* 2. Optional Editorial Lookbook Strip (e.g. Menswear 4-Look Seasonal Strip) */}
      {profile.lookbookImage && (
        <section className="border-b border-neutral-200 bg-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111]">
          <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
            <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[var(--sl-accent)] uppercase">
                  Editorial Capsule Showcase
                </p>
                <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                  {profile.lookbookTitle ?? `${profile.title} Lookbook`}
                </h2>
              </div>
              {profile.lookbookCaption && (
                <p className="max-w-xl text-xs text-neutral-600 dark:text-neutral-400 sm:text-right">
                  {profile.lookbookCaption}
                </p>
              )}
            </div>
            <div className="overflow-hidden rounded-md border border-neutral-200 bg-white p-3 sm:p-4 dark:border-neutral-800 dark:bg-[#141414]">
              <img
                src={profile.lookbookImage}
                alt={profile.lookbookTitle ?? `${profile.title} lookbook`}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain block"
              />
            </div>
          </div>
        </section>
      )}

      {/* 3. Lookbook & Product Showcase Grid (4-col desktop / 2-col mobile) */}
      <section className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0A0A0A]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
                {profile.title} Collection Showcase ({profile.pieces.length}{" "}
                {profile.pieces.length === 1 ? "Style" : "Styles"})
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Inspect garment tech specifications or shortlist styles for your
                buyer inquiry.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate("catalog")}
            >
              View Full Spec Catalog
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {profile.pieces.map((piece) => {
              const mappedItem = toCatalogItem(piece, profile.title);
              const isAdded = inquiryIds.includes(piece.id);
              return (
                <Card
                  key={piece.id}
                  className="group flex flex-col overflow-hidden bg-white dark:bg-[#141414]"
                >
                  <button
                    type="button"
                    onClick={() => onInspectPiece(mappedItem)}
                    className="aspect-[3/4] w-full overflow-hidden border-b border-neutral-100 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 cursor-pointer"
                  >
                    <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                      <ApparelImage
                        src={piece.image}
                        alt={piece.imageAlt}
                        silhouetteType={piece.silhouetteType}
                        styleCode={piece.styleCode}
                      />
                    </div>
                  </button>

                  <CardContent className="flex flex-1 flex-col justify-between p-4 space-y-3">
                    <div className="space-y-1">
                      <p className="text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums">
                        {piece.subCategory} · {piece.gsm}
                      </p>
                      <h3 className="font-display text-sm font-semibold text-neutral-950 dark:text-white leading-snug">
                        {piece.name}
                      </h3>
                      <p className="font-mono text-xs text-neutral-700 dark:text-neutral-300 tabular-nums">
                        MOQ {piece.moq} · {piece.fobRange}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 border-t border-neutral-100 dark:border-neutral-800 pt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 px-2 text-xs"
                        onClick={() => onInspectPiece(mappedItem)}
                      >
                        Specs
                      </Button>
                      <Button
                        variant={isAdded ? "secondary" : "default"}
                        size="sm"
                        className="flex-1 px-2 text-xs"
                        onClick={() => onAddToInquiry(mappedItem)}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3 w-3" />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus className="h-3 w-3" />
                            Query
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Book Appointment & Product Query Section */}
      <section className="bg-[#FAFAFA] dark:bg-[#111111]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Info Column */}
            <div className="space-y-5 lg:col-span-5">
              <div className="space-y-2 border-b border-neutral-200 dark:border-neutral-800 pb-5">
                <Typography variant="kicker">
                  Direct Buyer Consultation
                </Typography>
                <Typography as="h2" variant="h2">
                  Book Appointment
                </Typography>
                <Typography variant="body">
                  Schedule a fabric and fit review with our {profile.title}{" "}
                  merchandising lead at our Uttara Dhaka showroom or via live
                  video briefing.
                </Typography>
              </div>

              <div className="space-y-3 text-sm text-neutral-600 dark:text-neutral-400">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sl-accent)]" />
                  <span>{menuConfig.company.address}</span>
                </div>
                <div className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--sl-accent)]" />
                  <span>{menuConfig.company.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 shrink-0 text-[var(--sl-accent)]" />
                  <span>{menuConfig.company.hours}</span>
                </div>
              </div>
            </div>

            {/* Right Query & Booking Form */}
            <div className="lg:col-span-7">
              <Card className="bg-white dark:bg-[#141414]">
                <CardContent className="p-6 sm:p-8">
                  {bookingRef ? (
                    <div className="space-y-5 py-2">
                      <div className="flex items-start gap-3 rounded-md bg-neutral-950 p-5 text-white border border-neutral-800">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--sl-accent)]" />
                        <div className="space-y-1">
                          <p className="font-mono text-xs text-neutral-300 tabular-nums">
                            Booking Reference · {bookingRef}
                          </p>
                          <h3 className="font-display text-lg font-semibold">
                            Appointment &amp; {profile.title} Query Sent
                          </h3>
                          <p className="text-xs text-neutral-300">
                            Our {profile.title} merchandising desk will confirm
                            your {meetingType.toLowerCase()} slot and respond
                            within 24 hours.
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setBookingRef(null)}
                      >
                        Send Another Query
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      <div className="space-y-2">
                        <Label>Appointment Format</Label>
                        <div className="flex flex-wrap gap-2">
                          {(
                            [
                              "Dhaka Studio Visit",
                              "Video Consultation",
                              "Sample Review",
                            ] as const
                          ).map((mode) => (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => setMeetingType(mode)}
                              className={cn(
                                "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                                meetingType === mode
                                  ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950"
                                  : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-950 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-white"
                              )}
                            >
                              {mode}
                            </button>
                          ))}
                        </div>
                      </div>

                      {formError && (
                        <div className="rounded-md border border-[var(--sl-accent)] bg-red-50 dark:bg-red-950/30 px-4 py-3 text-xs font-medium text-[var(--sl-accent)]">
                          {formError}
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="apt-name">Name *</Label>
                          <Input
                            id="apt-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your full name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="apt-email">Email *</Label>
                          <Input
                            id="apt-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="buyer@company.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="apt-division">Product Line</Label>
                          <Input
                            id="apt-division"
                            value={profile.title}
                            readOnly
                            className="bg-neutral-50 text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="apt-date">
                            Preferred Date (Optional)
                          </Label>
                          <Input
                            id="apt-date"
                            type="date"
                            value={preferredDate}
                            onChange={(e) => setPreferredDate(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="apt-message">Message / Query *</Label>
                        <Textarea
                          id="apt-message"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={`Share your ${profile.title.toLowerCase()} target styles, quantities, or fabric inquiries...`}
                        />
                      </div>

                      <Button type="submit" className="w-full sm:w-auto">
                        Send
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
