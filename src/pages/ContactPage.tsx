import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Typography } from "@/components/ui/typography";
import { PageBanner } from "@/components/common/PageBanner";
import { STUDIO_IMAGES, type CatalogItem } from "@/data/apparelData";
import { menuConfig } from "@/data/menu";

interface ContactPageProps {
  shortlistedItems: CatalogItem[];
  onRemoveShortlistItem: (id: string) => void;
  onClearShortlist: () => void;
  preselectedFactory: string | null;
}

interface SubmittedRfq {
  refCode: string;
  buyerName: string;
  company: string;
  email: string;
  category: string;
  quantity: string;
  styles: string[];
  timestamp: string;
}

export function ContactPage({
  shortlistedItems,
  onRemoveShortlistItem,
  onClearShortlist,
  preselectedFactory,
}: ContactPageProps) {
  const [buyerName, setBuyerName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [category, setCategory] = useState("Knitwear (Tees, Hoodies, Fleece)");
  const [quantity, setQuantity] = useState("1000");
  const [targetDelivery, setTargetDelivery] = useState("FOB Chattogram · 60 Days");
  const [brief, setBrief] = useState(
    preselectedFactory
      ? `Requesting production capacity allocation with ${preselectedFactory}.`
      : ""
  );
  const [error, setError] = useState<string | null>(null);
  const [submittedRfq, setSubmittedRfq] = useState<SubmittedRfq | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!buyerName.trim() || !company.trim() || !email.trim()) {
      setError("Please complete Buyer Name, Brand / Company, and Email.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid business email address.");
      return;
    }

    if (!quantity.trim() || Number(quantity) < 50) {
      setError("Please specify a valid estimated quantity (minimum 50 pcs for sampling).");
      return;
    }

    const refCode = `RFQ-SL-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedRfq({
      refCode,
      buyerName: buyerName.trim(),
      company: company.trim(),
      email: email.trim(),
      category,
      quantity: `${Number(quantity).toLocaleString()} pcs`,
      styles: shortlistedItems.map((s) => `${s.styleCode} (${s.name})`),
      timestamp: new Date().toLocaleString("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    });

    onClearShortlist();
    setBuyerName("");
    setCompany("");
    setEmail("");
    setWhatsapp("");
    setBrief("");
  };

  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      <PageBanner
        image={STUDIO_IMAGES.heroAtelier}
        imageAlt="Sewing Lab buyer sourcing consultation desk"
      >
        <div className="max-w-3xl space-y-3">
          <Typography variant="kicker">Buyer Sourcing Desk</Typography>
          <Typography as="h1" variant="h1" className="text-white">
            Submit an Apparel Inquiry or RFQ
          </Typography>
          <Typography variant="lead" className="text-neutral-200">
            Share your garment category, target order quantity, and delivery
            terms. Our Uttara merchandising team returns open-book FOB costing
            within 24–48 hours.
          </Typography>
        </div>
      </PageBanner>

      <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <Card className="bg-white dark:bg-[#141414]">
              <CardContent className="p-6 sm:p-8">
                {submittedRfq ? (
                  <div className="space-y-6 py-4">
                    <div className="flex items-start gap-3 rounded-md border border-neutral-800 bg-neutral-950 p-5 text-white">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[var(--sl-accent)]" />
                      <div className="space-y-1">
                        <p className="font-mono text-xs text-neutral-300 tabular-nums">
                          Reference · {submittedRfq.refCode}
                        </p>
                        <h2 className="font-display text-xl font-semibold">
                          Inquiry Logged with Dhaka Merchandising
                        </h2>
                        <p className="text-sm text-neutral-300">
                          A senior merchandiser will respond to{" "}
                          <span className="text-white font-medium">
                            {submittedRfq.email}
                          </span>{" "}
                          with fabric options and FOB pricing.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-md border border-neutral-200 bg-[#FAFAFA] p-5 space-y-3 text-sm dark:border-neutral-800 dark:bg-[#111111]">
                      <div className="flex justify-between">
                        <span className="text-neutral-500 dark:text-neutral-400">Buyer / Brand</span>
                        <span className="font-medium text-neutral-950 dark:text-white">
                          {submittedRfq.buyerName} · {submittedRfq.company}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500 dark:text-neutral-400">Program</span>
                        <span className="font-medium text-neutral-950 dark:text-white">
                          {submittedRfq.category}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500 dark:text-neutral-400">
                          Target Volume
                        </span>
                        <span className="font-mono font-medium text-neutral-950 dark:text-white tabular-nums">
                          {submittedRfq.quantity}
                        </span>
                      </div>
                      {submittedRfq.styles.length > 0 && (
                        <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800">
                          <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-1">
                            Attached Catalog Styles
                          </p>
                          <p className="font-mono text-xs text-neutral-800 dark:text-neutral-300">
                            {submittedRfq.styles.join(", ")}
                          </p>
                        </div>
                      )}
                    </div>

                    <Button
                      variant="outline"
                      onClick={() => setSubmittedRfq(null)}
                    >
                      Submit Another Inquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {shortlistedItems.length > 0 && (
                      <div className="rounded-md border border-neutral-200 bg-[#FAFAFA] p-4 space-y-2.5 dark:border-neutral-800 dark:bg-[#111111]">
                        <p className="text-xs font-semibold text-neutral-900 dark:text-white">
                          Attached Shortlisted Styles ({shortlistedItems.length})
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {shortlistedItems.map((item) => (
                            <span
                              key={item.id}
                              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-900 dark:border-neutral-700 dark:bg-[#141414] dark:text-neutral-200"
                            >
                              <span className="font-mono text-[11px] text-[var(--sl-accent)]">
                                {item.styleCode}
                              </span>
                              <span>{item.name}</span>
                              <button
                                type="button"
                                onClick={() => onRemoveShortlistItem(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="text-neutral-400 hover:text-neutral-950 dark:hover:text-white cursor-pointer"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {error && (
                      <div className="rounded-md border border-[var(--sl-accent)] bg-red-50 dark:bg-red-950/30 px-4 py-3 text-xs font-medium text-[var(--sl-accent)]">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="buyer-name">Your Name *</Label>
                        <Input
                          id="buyer-name"
                          value={buyerName}
                          onChange={(e) => setBuyerName(e.target.value)}
                          placeholder="Full name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="buyer-company">
                          Brand / Company *
                        </Label>
                        <Input
                          id="buyer-company"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="e.g. Nordic Apparel Co."
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="buyer-email">Business Email *</Label>
                        <Input
                          id="buyer-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="sourcing@yourbrand.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="buyer-whatsapp">
                          Phone / WhatsApp
                        </Label>
                        <Input
                          id="buyer-whatsapp"
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          placeholder="+44 / +1 / +880..."
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="rfq-category">Garment Category</Label>
                        <select
                          id="rfq-category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="flex h-10 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-neutral-700 dark:bg-[#111111]"
                        >
                          <option>Knitwear (Tees, Hoodies, Fleece)</option>
                          <option>Woven &amp; Denim (Shirts, Chinos)</option>
                          <option>Outerwear &amp; Technical</option>
                          <option>Activewear &amp; Athleisure</option>
                          <option>Workwear &amp; Uniforms</option>
                          <option>Custom Tech Pack Development</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="rfq-qty">
                          Estimated Order Quantity (pcs) *
                        </Label>
                        <Input
                          id="rfq-qty"
                          type="number"
                          min={50}
                          value={quantity}
                          onChange={(e) => setQuantity(e.target.value)}
                          placeholder="e.g. 1000"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="rfq-delivery">
                        Incoterms &amp; Target Delivery Window
                      </Label>
                      <Input
                        id="rfq-delivery"
                        value={targetDelivery}
                        onChange={(e) => setTargetDelivery(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="rfq-brief">
                        Fabric GSM, Sizing &amp; Tech Pack Notes
                      </Label>
                      <Textarea
                        id="rfq-brief"
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Specify fabric composition, target FOB price, GSM weight, wash treatments, or sample shipping destination..."
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full sm:w-auto">
                      Send Apparel Inquiry
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Direct Channels Column */}
          <div className="space-y-6 lg:col-span-5">
            <Card className="bg-[#0A0A0A] text-white border-neutral-800">
              <CardContent className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-medium tracking-wider text-[var(--sl-accent)]">
                    Direct Merchandising Desk
                  </p>
                  <h2 className="font-display text-xl font-semibold">
                    {menuConfig.company.name}
                  </h2>
                  <p className="text-sm text-neutral-400">
                    Connect directly with our Dhaka sourcing directors for
                    urgent costing, courier sample tracking, or factory visits.
                  </p>
                </div>

                <div className="space-y-4 border-t border-neutral-800 pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sl-accent)]" />
                    <div>
                      <p className="font-medium text-white">Head Office</p>
                      <p className="text-neutral-400">
                        {menuConfig.company.address}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sl-accent)]" />
                    <div>
                      <p className="font-medium text-white">
                        WhatsApp &amp; Phone
                      </p>
                      <p className="font-mono text-neutral-300 tabular-nums">
                        {menuConfig.company.phone}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sl-accent)]" />
                    <div>
                      <p className="font-medium text-white">Email Desk</p>
                      <p className="text-neutral-300">
                        {menuConfig.company.email}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={menuConfig.company.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--sl-accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--sl-accent-hover)]"
                >
                  Chat on WhatsApp Business
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </CardContent>
            </Card>

            <div className="rounded-md border border-neutral-200 bg-[#FAFAFA] p-6 space-y-2 dark:border-neutral-800 dark:bg-[#141414]">
              <h3 className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
                Sample Courier &amp; Tech Pack Handling
              </h3>
              <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                Proto samples and lab-dip swatch cards are dispatched worldwide
                via DHL Express &amp; FedEx Priority from Hazrat Shahjalal
                International Airport (DAC) within 15 minutes of our Uttara
                studio.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
