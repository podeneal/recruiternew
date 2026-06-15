import { useState } from "react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Textarea } from "./components/ui/textarea";
import { Checkbox } from "./components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Separator } from "./components/ui/separator";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Settings,
  ChevronRight,
  DollarSign,
  MapPin,
  Building2,
  Clock,
  TrendingUp,
  Plus,
  Search,
  SlidersHorizontal,
  MoreHorizontal,
  Pencil,
  Eye,
  Archive,
  CheckCircle2,
  FileText,
  XCircle,
  CheckCheck,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./components/ui/dropdown-menu";

{/* MARKER-MAKE-KIT-INVOKED */}

// ─── Shared types & data ───────────────────────────────────────────────────────

type Status = "Active" | "Draft" | "Closed";
type Page = "create" | "listings";

const navItems = [
  { icon: LayoutDashboard, label: "Home", id: "home" },
  { icon: Briefcase, label: "Postings", id: "postings" },
  { icon: Users, label: "Recruits", id: "recruits" },
  { icon: Settings, label: "Settings", id: "settings" },
];

const statusConfig: Record<Status, { className: string; icon: React.ElementType }> = {
  Active: { className: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: CheckCircle2 },
  Draft:  { className: "bg-amber-50 text-amber-700 border-amber-200", icon: FileText },
  Closed: { className: "bg-[#f3f4f6] text-[#6b7280] border-[#e5e7eb]", icon: XCircle },
};

const initialPostings = [
  { id: 1, title: "Senior Frontend Engineer", company: "TechCorp Solutions", location: "Remote", type: "Full-Time", salary: "$150k – $175k", applications: 61, status: "Active" as Status, posted: "May 28, 2026" },
  { id: 2, title: "Growth Marketing Manager", company: "TechCorp Solutions", location: "New York, NY", type: "Full-Time", salary: "$95k – $115k", applications: 22, status: "Active" as Status, posted: "May 20, 2026" },
  { id: 3, title: "Data Analyst", company: "TechCorp Solutions", location: "Austin, TX", type: "Contract", salary: "$70k – $85k", applications: 0, status: "Draft" as Status, posted: "Jun 10, 2026" },
  { id: 4, title: "Head of Customer Success", company: "TechCorp Solutions", location: "Chicago, IL", type: "Full-Time", salary: "$130k – $160k", applications: 9, status: "Draft" as Status, posted: "Jun 11, 2026" },
  { id: 5, title: "Backend Engineer (Golang)", company: "TechCorp Solutions", location: "Remote", type: "Full-Time", salary: "$160k – $190k", applications: 48, status: "Closed" as Status, posted: "Apr 5, 2026" },
];

const listingTabs = [
  { label: "All Postings", value: "all" },
  { label: "Active", value: "Active" },
  { label: "Draft", value: "Draft" },
  { label: "Closed", value: "Closed" },
];

// ─── Success overlay ───────────────────────────────────────────────────────────

interface PublishedSummary {
  title: string;
  company: string;
  location: string;
  jobType: string;
  experienceLevel: string;
  minSalary: string;
  maxSalary: string;
  showSalary: boolean;
}

function SuccessOverlay({ summary, onClose, onCreateAnother }: { summary: PublishedSummary; onClose: () => void; onCreateAnother: () => void }) {
  const expLabels: Record<string, string> = {
    entry: "Entry Level (0–1 Years)",
    "1-3": "Junior (1–3 Years)",
    "3-5": "Mid-Level (3–5 Years)",
    "5-8": "Senior (5–8 Years)",
    "8+": "Lead / Staff (8+ Years)",
  };
  const typeLabels: Record<string, string> = {
    "full-time": "Full-Time",
    "part-time": "Part-Time",
    contract: "Contract",
    freelance: "Freelance",
    internship: "Internship",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-[#f3f4f6] hover:bg-[#e5e7eb] transition-colors"
        >
          <X className="w-3.5 h-3.5 text-muted-foreground" />
        </button>

        {/* Header */}
        <div className="bg-[#4f46e5] px-6 pt-8 pb-6 flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <CheckCheck className="w-6 h-6 text-white" />
          </div>
          <div className="text-center">
            <h2 className="text-white" style={{ fontSize: "18px", fontWeight: 600 }}>Your job has been posted!</h2>
            <p className="text-white/70 mt-1" style={{ fontSize: "13px" }}>
              The listing is now live and accepting applications.
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="px-6 py-5 flex flex-col gap-4">
          {/* Basic info */}
          <div>
            <p className="text-muted-foreground uppercase tracking-wider mb-2" style={{ fontSize: "11px", fontWeight: 600 }}>
              Basic Information
            </p>
            <div className="bg-[#f8f9fb] rounded-lg border border-border divide-y divide-border">
              {[
                { label: "Job Title", value: summary.title },
                { label: "Company", value: summary.company },
                { label: "Location", value: summary.location },
                { label: "Job Type", value: typeLabels[summary.jobType] ?? summary.jobType },
                { label: "Experience", value: expLabels[summary.experienceLevel] ?? summary.experienceLevel },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between px-3 py-2.5">
                  <span className="text-muted-foreground" style={{ fontSize: "13px" }}>{label}</span>
                  <span className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Salary */}
          <div>
            <p className="text-muted-foreground uppercase tracking-wider mb-2" style={{ fontSize: "11px", fontWeight: 600 }}>
              Salary &amp; Compensation
            </p>
            <div className="bg-[#f8f9fb] rounded-lg border border-border divide-y divide-border">
              <div className="flex items-center justify-between px-3 py-2.5">
                <span className="text-muted-foreground" style={{ fontSize: "13px" }}>Range</span>
                <span className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>
                  ${summary.minSalary} – ${summary.maxSalary}
                </span>
              </div>
              <div className="flex items-center justify-between px-3 py-2.5">
                <span className="text-muted-foreground" style={{ fontSize: "13px" }}>Publicly displayed</span>
                <span
                  className={`text-[12px] font-medium px-2 py-0.5 rounded-full ${
                    summary.showSalary
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-[#f3f4f6] text-muted-foreground"
                  }`}
                  style={{ fontWeight: 500 }}
                >
                  {summary.showSalary ? "Yes" : "No"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 pb-6 flex gap-3">
          <Button variant="outline" className="flex-1 border-border" style={{ fontSize: "14px" }} onClick={onClose}>
            View Postings
          </Button>
          <Button className="flex-1 bg-[#4f46e5] hover:bg-[#4338ca] text-white" style={{ fontSize: "14px" }} onClick={onCreateAnother}>
            Create Another
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Create page ───────────────────────────────────────────────────────────────

function CreatePage({ onPublish }: { onPublish: (summary: PublishedSummary) => void }) {
  const [showSalary, setShowSalary] = useState(true);
  const [jobTitle, setJobTitle] = useState("Product Designer");
  const [company, setCompany] = useState("TechCorp Solutions");
  const [location, setLocation] = useState("San Francisco, CA (Remote Friendly)");
  const [jobType, setJobType] = useState("full-time");
  const [experienceLevel, setExperienceLevel] = useState("3-5");
  const [minSalary, setMinSalary] = useState("110,000");
  const [maxSalary, setMaxSalary] = useState("130,000");

  const handlePublish = () => {
    onPublish({ title: jobTitle, company, location, jobType, experienceLevel, minSalary, maxSalary, showSalary });
  };

  return (
    <>
      {/* Top Header */}
      <header className="h-16 bg-white border-b border-border flex items-center px-6 gap-4 shrink-0">
        <nav className="flex items-center gap-1.5 flex-1 min-w-0">
          <span className="text-muted-foreground" style={{ fontSize: "13px" }}>Dashboard</span>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <span className="text-muted-foreground" style={{ fontSize: "13px" }}>Job Postings</span>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <span className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>Create New</span>
        </nav>
      </header>

      <main className="flex-1 overflow-y-auto px-8 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-foreground" style={{ fontSize: "22px", fontWeight: 600 }}>
                Recruiter Dashboard - Create new Job Post
              </h1>
              <Button
                onClick={handlePublish}
                className="bg-[#4f46e5] hover:bg-[#4338ca] text-white shrink-0 px-6 h-11"
                style={{ fontSize: "15px", fontWeight: 500 }}
              >
                Publish Job
              </Button>
            </div>
            <p className="text-muted-foreground mt-1" style={{ fontSize: "14px" }}>
              Fill in the details below to create and publish a new position.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-border shadow-sm divide-y divide-border">
            {/* Basic Info */}
            <div className="px-6 py-6 flex flex-col gap-5">
              <h2 className="text-foreground" style={{ fontSize: "15px", fontWeight: 600 }}>Basic Information</h2>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="job-title" style={{ fontSize: "13px", fontWeight: 500 }}>Job Title</Label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <Input id="job-title" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} className="pl-9 bg-[#f8f9fb] border-border" style={{ fontSize: "14px" }} />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="company" style={{ fontSize: "13px", fontWeight: 500 }}>Company</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <Input id="company" value={company} onChange={(e) => setCompany(e.target.value)} className="pl-9 bg-[#f8f9fb] border-border" style={{ fontSize: "14px" }} />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="location" style={{ fontSize: "13px", fontWeight: 500 }}>Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} className="pl-9 bg-[#f8f9fb] border-border" style={{ fontSize: "14px" }} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label style={{ fontSize: "13px", fontWeight: 500 }}>Job Type</Label>
                  <Select value={jobType} onValueChange={setJobType}>
                    <SelectTrigger className="bg-[#f8f9fb] border-border" style={{ fontSize: "14px" }}>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                        <SelectValue />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-time">Full-Time</SelectItem>
                      <SelectItem value="part-time">Part-Time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="freelance">Freelance</SelectItem>
                      <SelectItem value="internship">Internship</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label style={{ fontSize: "13px", fontWeight: 500 }}>Experience Level</Label>
                  <Select value={experienceLevel} onValueChange={setExperienceLevel}>
                    <SelectTrigger className="bg-[#f8f9fb] border-border" style={{ fontSize: "14px" }}>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-muted-foreground shrink-0" />
                        <SelectValue />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry">Entry Level (0–1 Years)</SelectItem>
                      <SelectItem value="1-3">Junior (1–3 Years)</SelectItem>
                      <SelectItem value="3-5">Mid-Level (3–5 Years)</SelectItem>
                      <SelectItem value="5-8">Senior (5–8 Years)</SelectItem>
                      <SelectItem value="8+">Lead / Staff (8+ Years)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Salary */}
            <div className="px-6 py-6 flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-[#eef2ff] flex items-center justify-center shrink-0">
                  <DollarSign className="w-4 h-4 text-[#4f46e5]" />
                </div>
                <h2 className="text-foreground" style={{ fontSize: "15px", fontWeight: 600 }}>Salary &amp; Compensation</h2>
              </div>

              <div className="bg-[#f8f9fb] border border-border rounded-lg p-5 flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="min-salary" style={{ fontSize: "13px", fontWeight: 500 }}>Minimum Salary</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" style={{ fontSize: "14px" }}>$</span>
                      <Input id="min-salary" value={minSalary} onChange={(e) => setMinSalary(e.target.value)} className="pl-6 bg-white border-border" style={{ fontSize: "14px" }} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="max-salary" style={{ fontSize: "13px", fontWeight: 500 }}>Maximum Salary</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" style={{ fontSize: "14px" }}>$</span>
                      <Input id="max-salary" value={maxSalary} onChange={(e) => setMaxSalary(e.target.value)} className="pl-6 bg-white border-border" style={{ fontSize: "14px" }} />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center gap-3">
                  <Checkbox
                    id="display-salary"
                    checked={showSalary}
                    onCheckedChange={(v) => setShowSalary(!!v)}
                    className="data-[state=checked]:bg-[#4f46e5] data-[state=checked]:border-[#4f46e5]"
                  />
                  <label htmlFor="display-salary" className="text-foreground cursor-pointer select-none" style={{ fontSize: "14px", fontWeight: 400 }}>
                    Publicly display this range on job posting?
                  </label>
                </div>
              </div>
            </div>

            {/* Role Details */}
            <div className="px-6 py-6 flex flex-col gap-5">
              <h2 className="text-foreground" style={{ fontSize: "15px", fontWeight: 600 }}>Role Details</h2>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="responsibilities" style={{ fontSize: "13px", fontWeight: 500 }}>Responsibilities</Label>
                <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Describe the key duties and day-to-day responsibilities for this role.</p>
                <Textarea id="responsibilities" rows={6} className="bg-[#f8f9fb] border-border resize-none" style={{ fontSize: "14px", lineHeight: "1.7" }}
                  defaultValue={`• Lead end-to-end product design for core platform features, from discovery through delivery.\n• Collaborate closely with product managers, engineers, and stakeholders to define UX strategy.\n• Conduct user research, usability testing, and synthesize findings into actionable insights.\n• Create wireframes, prototypes, and high-fidelity mockups using Figma.\n• Maintain and evolve the design system to ensure visual and interaction consistency.\n• Advocate for accessibility standards and inclusive design practices across all work.`}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="qualifications" style={{ fontSize: "13px", fontWeight: 500 }}>Qualifications</Label>
                <p className="text-muted-foreground" style={{ fontSize: "12px" }}>List the skills, experience, and credentials required or preferred for this position.</p>
                <Textarea id="qualifications" rows={6} className="bg-[#f8f9fb] border-border resize-none" style={{ fontSize: "14px", lineHeight: "1.7" }}
                  defaultValue={`• 3–5 years of product design experience, preferably in a B2B SaaS environment.\n• Proficiency in Figma and a strong portfolio demonstrating UX process and UI craft.\n• Experience working in agile, cross-functional product teams.\n• Strong grasp of interaction design principles, typography, and visual hierarchy.\n• Excellent communication skills — able to articulate and defend design decisions.\n• Familiarity with front-end concepts (HTML/CSS) is a plus, but not required.`}
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 flex items-center justify-between bg-[#f8f9fb] rounded-b-xl">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground" style={{ fontSize: "14px" }}>
                Save as Draft
              </Button>
              <div className="flex items-center gap-3">
                <Button variant="outline" className="border-border" style={{ fontSize: "14px" }}>Preview</Button>
                <Button onClick={handlePublish} className="bg-[#4f46e5] hover:bg-[#4338ca] text-white px-6" style={{ fontSize: "14px", fontWeight: 500 }}>
                  Publish Job
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

// ─── Listings page ─────────────────────────────────────────────────────────────

function ListingsPage({ postings, onNewPosting }: { postings: typeof initialPostings; onNewPosting: () => void }) {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = postings.filter((p) => {
    const matchTab = activeTab === "all" || p.status === activeTab;
    const matchSearch = search === "" || p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const stats = [
    { label: "Total Postings", value: postings.length.toString(), icon: Briefcase, color: "text-[#4f46e5]", bg: "bg-[#eef2ff]" },
    { label: "Active", value: postings.filter((p) => p.status === "Active").length.toString(), icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Draft", value: postings.filter((p) => p.status === "Draft").length.toString(), icon: FileText, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Total Applicants", value: postings.reduce((s, p) => s + p.applications, 0).toString(), icon: TrendingUp, color: "text-[#4f46e5]", bg: "bg-[#eef2ff]" },
  ];

  return (
    <>
      <header className="h-16 bg-white border-b border-border flex items-center px-6 shrink-0">
        <nav className="flex items-center gap-1.5 flex-1 min-w-0">
          <span className="text-muted-foreground" style={{ fontSize: "13px" }}>Dashboard</span>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <span className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>Job Postings</span>
        </nav>
      </header>

      <main className="flex-1 overflow-y-auto px-8 py-8">
        <div className="max-w-5xl mx-auto flex flex-col gap-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-foreground" style={{ fontSize: "22px", fontWeight: 600 }}>Job Postings</h1>
              <p className="text-muted-foreground mt-0.5" style={{ fontSize: "14px" }}>Manage and track all open, draft, and closed positions.</p>
            </div>
            <Button onClick={onNewPosting} className="bg-[#4f46e5] hover:bg-[#4338ca] text-white shrink-0 px-5 h-11 gap-2" style={{ fontSize: "15px", fontWeight: 500 }}>
              <Plus className="w-4 h-4" />
              New Posting
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            {stats.map(({ label, value, icon: Icon, color, bg }) => (
              <div key={label} className="bg-white rounded-xl border border-border p-4 flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center shrink-0`}>
                  <Icon className={`${color}`} style={{ width: "18px", height: "18px" }} />
                </div>
                <div>
                  <p className="text-foreground" style={{ fontSize: "20px", fontWeight: 600, lineHeight: 1.2 }}>{value}</p>
                  <p className="text-muted-foreground" style={{ fontSize: "12px" }}>{label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Table card */}
          <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="px-5 py-4 flex items-center gap-3 border-b border-border">
              <div className="flex items-center gap-1 flex-1">
                {listingTabs.map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => setActiveTab(tab.value)}
                    className={`px-3 py-1.5 rounded-md transition-colors ${activeTab === tab.value ? "bg-[#eef2ff] text-[#4f46e5]" : "text-muted-foreground hover:text-foreground hover:bg-accent"}`}
                    style={{ fontSize: "13px", fontWeight: activeTab === tab.value ? 500 : 400 }}
                  >
                    {tab.label}
                    {tab.value !== "all" && (
                      <span className={`ml-1.5 px-1.5 py-0.5 rounded text-[11px] ${activeTab === tab.value ? "bg-[#c7d2fe] text-[#4f46e5]" : "bg-[#f3f4f6] text-muted-foreground"}`} style={{ fontWeight: 500 }}>
                        {postings.filter((p) => p.status === tab.value).length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
                <Input placeholder="Search postings…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8 h-8 w-52 bg-[#f8f9fb] border-border" style={{ fontSize: "13px" }} />
              </div>
              <Button variant="outline" className="h-8 px-3 gap-1.5 border-border" style={{ fontSize: "13px" }}>
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filter
              </Button>
            </div>

            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-[#f8f9fb]">
                  {["Role", "Location", "Type", "Salary", "Applications", "Status", "Posted", ""].map((col) => (
                    <th key={col} className="px-5 py-3 text-left text-muted-foreground" style={{ fontSize: "12px", fontWeight: 500 }}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-5 py-12 text-center text-muted-foreground" style={{ fontSize: "14px" }}>No postings match your search.</td>
                  </tr>
                ) : filtered.map((p) => {
                  const { className: statusCls, icon: StatusIcon } = statusConfig[p.status];
                  return (
                    <tr key={p.id} className="hover:bg-[#fafafa] transition-colors group">
                      <td className="px-5 py-3.5">
                        <p className="text-foreground" style={{ fontSize: "14px", fontWeight: 500 }}>{p.title}</p>
                        <p className="text-muted-foreground" style={{ fontSize: "12px" }}>{p.company}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="flex items-center gap-1 text-muted-foreground" style={{ fontSize: "13px" }}>
                          <MapPin className="w-3.5 h-3.5 shrink-0" />{p.location}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="flex items-center gap-1 text-muted-foreground" style={{ fontSize: "13px" }}>
                          <Clock className="w-3.5 h-3.5 shrink-0" />{p.type}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-foreground" style={{ fontSize: "13px" }}>{p.salary}</td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center justify-center min-w-[28px] px-2 py-0.5 rounded-full text-center ${p.applications > 0 ? "bg-[#eef2ff] text-[#4f46e5]" : "bg-[#f3f4f6] text-muted-foreground"}`} style={{ fontSize: "12px", fontWeight: 500 }}>
                          {p.applications}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${statusCls}`} style={{ fontSize: "12px", fontWeight: 500 }}>
                          <StatusIcon className="w-3 h-3" />{p.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-muted-foreground" style={{ fontSize: "13px" }}>{p.posted}</td>
                      <td className="px-5 py-3.5">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                              <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuItem className="gap-2 cursor-pointer" style={{ fontSize: "13px" }}><Pencil className="w-3.5 h-3.5" /> Edit</DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 cursor-pointer" style={{ fontSize: "13px" }}><Eye className="w-3.5 h-3.5" /> Preview</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="gap-2 cursor-pointer text-muted-foreground" style={{ fontSize: "13px" }}><Archive className="w-3.5 h-3.5" /> Archive</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="px-5 py-3.5 border-t border-border bg-[#f8f9fb] flex items-center justify-between">
              <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Showing {filtered.length} of {postings.length} postings</p>
              <div className="flex items-center gap-1">
                <Button variant="outline" className="h-7 px-3 border-border" style={{ fontSize: "12px" }} disabled>Previous</Button>
                <Button variant="outline" className="h-7 w-7 p-0 border-[#4f46e5] bg-[#eef2ff] text-[#4f46e5]" style={{ fontSize: "12px" }}>1</Button>
                <Button variant="outline" className="h-7 px-3 border-border" style={{ fontSize: "12px" }}>Next</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

// ─── Root ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeNav, setActiveNav] = useState("postings");
  const [page, setPage] = useState<Page>("create");
  const [publishedSummary, setPublishedSummary] = useState<PublishedSummary | null>(null);
  const [postings, setPostings] = useState(initialPostings);

  const handlePublish = (summary: PublishedSummary) => {
    // Add the new posting to the list
    setPostings((prev) => [
      {
        id: prev.length + 1,
        title: summary.title,
        company: summary.company,
        location: summary.location,
        type: summary.jobType === "full-time" ? "Full-Time"
            : summary.jobType === "part-time" ? "Part-Time"
            : summary.jobType === "contract" ? "Contract"
            : summary.jobType === "freelance" ? "Freelance"
            : "Internship",
        salary: `$${summary.minSalary} – $${summary.maxSalary}`,
        applications: 0,
        status: "Active" as Status,
        posted: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      },
      ...prev,
    ]);
    setPublishedSummary(summary);
    setPage("listings");
  };

  const handleCloseOverlay = () => setPublishedSummary(null);

  return (
    <div className="flex h-screen bg-[#f5f6f8] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r border-border flex flex-col shrink-0">
        <div className="h-16 flex items-center px-5 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-[#4f46e5] flex items-center justify-center">
              <Briefcase className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-foreground tracking-tight" style={{ fontSize: "15px", fontWeight: 600 }}>HireFlow</span>
          </div>
        </div>

        <nav className="flex-1 py-4 px-3 flex flex-col gap-0.5">
          {navItems.map(({ icon: Icon, label, id }) => (
            <button
              key={id}
              onClick={() => setActiveNav(id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg w-full text-left transition-colors ${
                activeNav === id ? "bg-[#eef2ff] text-[#4f46e5]" : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
              style={{ fontSize: "14px", fontWeight: activeNav === id ? 500 : 400 }}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#e0e7ff] flex items-center justify-center shrink-0">
              <span style={{ fontSize: "12px", fontWeight: 600, color: "#4f46e5" }}>SR</span>
            </div>
            <div className="min-w-0">
              <p className="text-foreground truncate" style={{ fontSize: "13px", fontWeight: 500 }}>Sarah Reynolds</p>
              <p className="text-muted-foreground truncate" style={{ fontSize: "12px" }}>Senior Recruiter</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Page content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {page === "create" ? (
          <CreatePage onPublish={handlePublish} />
        ) : (
          <ListingsPage postings={postings} onNewPosting={() => setPage("create")} />
        )}
      </div>

      {/* Success overlay */}
      {publishedSummary && (
        <SuccessOverlay summary={publishedSummary} onClose={handleCloseOverlay} onCreateAnother={() => { setPublishedSummary(null); setPage("create"); }} />
      )}
    </div>
  );
}
