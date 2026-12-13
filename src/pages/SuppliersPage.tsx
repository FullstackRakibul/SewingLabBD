import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Search, CheckCircle2, ArrowRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Typography } from "@/components/ui/typography";
import { PageBanner } from "@/components/common/PageBanner";
import {
  STUDIO_IMAGES,
  SUPPLIER_FACTORIES,
  type SupplierFactory,
} from "@/data/apparelData";
import type { PageRoute } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface SuppliersPageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectFactoryForInquiry: (factoryName: string) => void;
}

interface SubmittedSupplierApplication {
  refId: string;
  factoryName: string;
  zone: string;
  lines: string;
  specialty: string;
  submittedAt: string;
}

const STORAGE_KEY = "sewinglab_supplier_applications_v1";

const COMPLIANCE_OPTIONS = [
  "LEED Gold / Platinum",
  "BSCI",
  "SEDEX",
  "WRAP",
  "OEKO-TEX 100",
  "GOTS Organic",
  "RSC / Accord",
];

export function SuppliersPage({
  onNavigate,
  onSelectFactoryForInquiry,
}: SuppliersPageProps) {
  const [zoneFilter, setZoneFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFactory, setSelectedFactory] =
    useState<SupplierFactory | null>(null);

  // Onboarding form state
  const [factoryName, setFactoryName] = useState("");
  const [zone, setZone] = useState("Gazipur");
  const [lines, setLines] = useState("");
  const [monthlyCap, setMonthlyCap] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [certs, setCerts] = useState<string[]>(["BSCI"]);
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [applications, setApplications] = useState<
    SubmittedSupplierApplication[]
  >([]);
  const [justSubmittedRef, setJustSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setApplications(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const filteredFactories = useMemo(() => {
    return SUPPLIER_FACTORIES.filter((factory) => {
      const matchesZone = zoneFilter === "All" || factory.zone === zoneFilter;
      const matchesQuery =
        !searchQuery.trim() ||
        factory.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        factory.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        factory.certifications.some((c) =>
          c.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesZone && matchesQuery;
    });
  }, [zoneFilter, searchQuery]);

  const toggleCert = (cert: string) => {
    setCerts((prev) =>
      prev.includes(cert) ? prev.filter((c) => c !== cert) : [...prev, cert]
    );
  };

  const handleVendorSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!factoryName.trim() || !specialty.trim() || !contactEmail.trim()) {
      setFormError(
        "Please fill in Factory Name, Core Apparel Specialty, and Official Contact Email."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setFormError("Please enter a valid corporate email address.");
      return;
    }

    const refId = `SL-SUP-${Math.floor(10000 + Math.random() * 90000)}`;
    const record: SubmittedSupplierApplication = {
      refId,
      factoryName: factoryName.trim(),
      zone,
      lines: lines.trim() || "Pending audit",
      specialty: specialty.trim(),
      submittedAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    const next = [record, ...applications];
    setApplications(next);
    setJustSubmittedRef(refId);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }

    setFactoryName("");
    setLines("");
    setMonthlyCap("");
    setSpecialty("");
    setContactEmail("");
    setContactPhone("");
    setNotes("");
  };

  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      {/* Header */}
      <PageBanner
        image={STUDIO_IMAGES.factoryFloor}
        imageAlt="Verified RMG sewing lines in Bangladesh"
      >
        <div className="max-w-3xl space-y-3">
          <Typography variant="kicker">
            Compliance &amp; Production Network
          </Typography>
          <Typography as="h1" variant="h1" className="text-white">
            Bangladesh Supplier &amp; Factory Portal
          </Typography>
          <Typography variant="lead" className="text-neutral-200">
            Inspect verified sewing line capacity across our audited partner
            mills in Gazipur, Ashulia, Savar, and Narayanganj—or register your
            compliant RMG facility for buyer allocation.
          </Typography>
        </div>
      </PageBanner>

      {/* Tabs */}
      <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Tabs defaultValue="directory">
          <TabsList className="w-full sm:w-auto">
            <TabsTrigger value="directory">
              Verified Factory Directory ({SUPPLIER_FACTORIES.length})
            </TabsTrigger>
            <TabsTrigger value="onboarding">
              Factory Onboarding Application
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: VERIFIED DIRECTORY */}
          <TabsContent value="directory" className="space-y-6">
            <div className="flex flex-col gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-6 md:flex-row md:items-center md:justify-between">
              <div className="relative w-full md:max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search factory, specialty, or BSCI / LEED..."
                  aria-label="Search partner factories"
                  className="pl-9"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {["All", "Gazipur", "Ashulia", "Savar", "Narayanganj", "Uttara"].map(
                  (z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZoneFilter(z)}
                      className={cn(
                        "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer",
                        zoneFilter === z
                          ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950"
                          : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-white"
                      )}
                    >
                      {z}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {filteredFactories.map((factory) => {
                const isExpanded = selectedFactory?.id === factory.id;
                return (
                  <Card key={factory.id} className="bg-white dark:bg-[#141414]">
                    <CardContent className="p-6">
                      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                            <span className="font-medium text-neutral-900 dark:text-white">
                              {factory.zone} Zone
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{factory.lines} Sewing Lines</span>
                            <span aria-hidden="true">·</span>
                            <span>Audit Score {factory.auditScore}</span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={cn(
                                "font-medium",
                                factory.availability === "Open Capacity"
                                  ? "text-neutral-950 dark:text-white"
                                  : "text-[var(--sl-accent)]"
                              )}
                            >
                              Status: {factory.availability}
                            </span>
                          </div>

                          <h2 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
                            {factory.name}
                          </h2>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400">
                            {factory.specialty}
                          </p>
                          <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                            Certifications: {factory.certifications.join(" · ")}
                          </p>
                        </div>

                        <div className="flex flex-col gap-3 border-t border-neutral-100 dark:border-neutral-800 pt-4 sm:flex-row sm:items-center lg:border-t-0 lg:pt-0 shrink-0">
                          <div className="text-left lg:text-right lg:mr-4">
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">
                              Monthly Capacity
                            </p>
                            <p className="font-mono text-sm font-semibold text-neutral-950 dark:text-white tabular-nums">
                              {factory.monthlyCapacity}
                            </p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              setSelectedFactory(isExpanded ? null : factory)
                            }
                          >
                            {isExpanded ? "Hide Line Specs" : "Line Specs"}
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => {
                              onSelectFactoryForInquiry(factory.name);
                              onNavigate("contact");
                            }}
                          >
                            Book Capacity
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-neutral-200 dark:border-neutral-800 pt-5 sm:grid-cols-3 text-sm">
                          <div>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">
                              Minimum Order Quantity
                            </p>
                            <p className="font-mono font-medium text-neutral-950 dark:text-white tabular-nums">
                              {factory.minOrderQty} pcs / colorway
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">
                              Standard Ex-Factory Window
                            </p>
                            <p className="font-mono font-medium text-neutral-950 dark:text-white tabular-nums">
                              {factory.leadTime}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400">
                              QA Inspection Coverage
                            </p>
                            <p className="font-medium text-neutral-950 dark:text-white">
                              Sewing Lab Dedicated Inline + AQL 2.5 Final
                            </p>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}

              {filteredFactories.length === 0 && (
                <div className="rounded-md border border-neutral-200 bg-[#FAFAFA] py-12 text-center space-y-2 dark:border-neutral-800 dark:bg-[#141414]">
                  <p className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                    No factories match your current filter
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setZoneFilter("All");
                      setSearchQuery("");
                    }}
                  >
                    Show All Partner Facilities
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>

          {/* TAB 2: SUPPLIER ONBOARDING PORTAL */}
          <TabsContent value="onboarding">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Card className="bg-white dark:bg-[#141414]">
                  <CardContent className="p-6 sm:p-8">
                    <div className="mb-6 space-y-1 border-b border-neutral-200 dark:border-neutral-800 pb-4">
                      <h2 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
                        Partner Factory Onboarding Registration
                      </h2>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Bangladeshi RMG units, knitting/dyeing mills, and washing
                        plants may submit credentials for Sewing Lab compliance
                        empanelment.
                      </p>
                    </div>

                    {justSubmittedRef && (
                      <div className="mb-6 flex items-start gap-3 rounded-md border border-neutral-800 bg-neutral-950 p-4 text-white">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--sl-accent)]" />
                        <div className="space-y-1 text-sm">
                          <p className="font-semibold">
                            Supplier Dossier Received · {justSubmittedRef}
                          </p>
                          <p className="text-xs text-neutral-300">
                            Our Dhaka compliance team will schedule an initial
                            factory audit within 3 business days.
                          </p>
                        </div>
                      </div>
                    )}

                    {formError && (
                      <div className="mb-5 rounded-md border border-[var(--sl-accent)] bg-red-50 dark:bg-red-950/30 px-4 py-3 text-xs font-medium text-[var(--sl-accent)]">
                        {formError}
                      </div>
                    )}

                    <form onSubmit={handleVendorSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="fac-name">Factory Legal Name *</Label>
                          <Input
                            id="fac-name"
                            value={factoryName}
                            onChange={(e) => setFactoryName(e.target.value)}
                            placeholder="e.g. Padma Knit Composite Ltd."
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fac-zone">Industrial Zone *</Label>
                          <select
                            id="fac-zone"
                            value={zone}
                            onChange={(e) => setZone(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-neutral-700 dark:bg-[#111111]"
                          >
                            <option value="Gazipur">Gazipur</option>
                            <option value="Ashulia">Ashulia</option>
                            <option value="Savar">Savar</option>
                            <option value="Narayanganj">Narayanganj</option>
                            <option value="Uttara">Uttara</option>
                            <option value="Chattogram">Chattogram EPZ</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="fac-lines">Active Sewing Lines</Label>
                          <Input
                            id="fac-lines"
                            type="number"
                            min={1}
                            value={lines}
                            onChange={(e) => setLines(e.target.value)}
                            placeholder="e.g. 12"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fac-cap">
                            Monthly Output (Pieces)
                          </Label>
                          <Input
                            id="fac-cap"
                            value={monthlyCap}
                            onChange={(e) => setMonthlyCap(e.target.value)}
                            placeholder="e.g. 150,000 pcs"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="fac-spec">
                          Primary Garment Specialty *
                        </Label>
                        <Input
                          id="fac-spec"
                          value={specialty}
                          onChange={(e) => setSpecialty(e.target.value)}
                          placeholder="e.g. Heavyweight fleece, polo knitwear, or woven denim"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="fac-email">
                            Official Contact Email *
                          </Label>
                          <Input
                            id="fac-email"
                            type="email"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            placeholder="merchandiser@factory.com"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fac-phone">Phone / WhatsApp</Label>
                          <Input
                            id="fac-phone"
                            value={contactPhone}
                            onChange={(e) => setContactPhone(e.target.value)}
                            placeholder="+880 1..."
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Active Compliance Certifications</Label>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {COMPLIANCE_OPTIONS.map((cert) => {
                            const selected = certs.includes(cert);
                            return (
                              <button
                                key={cert}
                                type="button"
                                onClick={() => toggleCert(cert)}
                                className={cn(
                                  "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                                  selected
                                    ? "border-[var(--sl-accent)] bg-[var(--sl-accent)] text-white"
                                    : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900 dark:border-neutral-700 dark:bg-[#111111] dark:text-neutral-300 dark:hover:border-white"
                                )}
                              >
                                {cert}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="fac-notes">
                          Machinery &amp; Export Track Record
                        </Label>
                        <Textarea
                          id="fac-notes"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="List recent EU/US buyer programs, in-house washing/printing setup, or current open line windows..."
                        />
                      </div>

                      <Button type="submit" size="lg" className="w-full sm:w-auto">
                        Submit Factory Application
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-md border border-neutral-200 bg-[#FAFAFA] p-6 space-y-4 dark:border-neutral-800 dark:bg-[#141414]">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-[var(--sl-accent)]" />
                    <h3 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                      Empanelment Requirements
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400">
                    <li>01. Valid BGMEA / BKMEA membership &amp; export license</li>
                    <li>02. RSC / Accord structural &amp; fire safety clearance</li>
                    <li>03. Dedicated AQL 2.5 internal quality inspection team</li>
                    <li>04. Zero unauthorized subcontracting agreement</li>
                  </ul>
                </div>

                {applications.length > 0 && (
                  <div className="rounded-md border border-neutral-200 bg-white p-6 space-y-4 dark:border-neutral-800 dark:bg-[#141414]">
                    <h3 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                      Recent Portal Submissions ({applications.length})
                    </h3>
                    <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
                      {applications.slice(0, 4).map((app) => (
                        <div key={app.refId} className="py-3 space-y-1">
                          <div className="flex items-center justify-between text-xs font-mono text-neutral-500 dark:text-neutral-400 tabular-nums">
                            <span>{app.refId}</span>
                            <span>{app.submittedAt}</span>
                          </div>
                          <p className="text-sm font-medium text-neutral-950 dark:text-white">
                            {app.factoryName} · {app.zone}
                          </p>
                          <p className="text-xs text-neutral-600 dark:text-neutral-400">
                            {app.specialty}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
