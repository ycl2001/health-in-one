import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ClipboardList,
  CreditCard,
  FileText,
  HeartPulse,
  Home,
  Search,
  Sparkles,
  Stethoscope,
  UserRound,
  AlertTriangle,
  Phone,
  Save,
  Send,
} from "lucide-react";

const patient = {
  id: "P-10247",
  medicare: "2847 39210 1",
  name: "John Matthews",
  age: 67,
  condition: "Type 2 diabetes, COPD, hypertension",
  gp: "Dr. Sarah Mitchell",
  hospitalDoctor: "Dr. Lydia Chen",
  hospital: "St. Vincent Hospital",
  clinic: "Northside Community Clinic",
  dischargeDate: "21 May 2026",
  risk: "High follow-up priority",
  phone: "+61 412 000 847",
  emergencyContact: "Emily Matthews · +61 412 400 211",
};

const appointments = [
  { date: "24 May", time: "10:30 AM", type: "GP follow-up", status: "Scheduled", owner: "Sarah Mitchell" },
  { date: "29 May", time: "2:00 PM", type: "Medication review", status: "Pending confirmation", owner: "Community Nurse" },
  { date: "04 Jun", time: "9:15 AM", type: "Blood glucose check", status: "Recommended", owner: "Clinic Admin" },
];

const dischargeSections = [
  {
    title: "Diagnosis & treatment summary",
    body: "Patient admitted for shortness of breath and unstable blood glucose. Stabilised after oxygen support, medication adjustment, and diabetic care review.",
  },
  {
    title: "Medication changes",
    body: "Metformin dosage adjusted. New inhaler prescribed. Patient advised to monitor blood glucose twice daily for 14 days.",
  },
  {
    title: "Follow-up instructions",
    body: "GP follow-up within 72 hours. Community clinic to confirm medication adherence and check respiratory symptoms.",
  },
];

const notifications = [
  "Discharge summary updated by hospital doctor",
  "GP follow-up recommended within 72 hours",
  "Medication change requires confirmation",
];

const NavButton = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
      active ? "bg-slate-900 text-white shadow-lg" : "text-slate-600 hover:bg-slate-100"
    }`}
  >
    <Icon className="h-4 w-4" />
    {label}
  </button>
);

const Card = ({ children, className = "" }) => (
  <div className={`rounded-3xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>{children}</div>
);

const Tag = ({ children, tone = "slate" }) => {
  const styles = {
    slate: "bg-slate-100 text-slate-700",
    amber: "bg-amber-100 text-amber-800",
    green: "bg-emerald-100 text-emerald-800",
    blue: "bg-blue-100 text-blue-800",
    red: "bg-rose-100 text-rose-800",
  };
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[tone]}`}>{children}</span>;
};

function PatientSearch({ onSelect }) {
  const [name, setName] = useState("John Matthews");
  const [patientId, setPatientId] = useState("P-10247");

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl pt-16">
      <Card className="p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
            <HeartPulse className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Patient Dashboard</h1>
          <p className="mt-2 text-slate-500">Search patient details to access discharge, scheduling, and digital health card information.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Patient name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-900" />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Patient ID</span>
            <input value={patientId} onChange={(e) => setPatientId(e.target.value)} className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-900" />
          </label>
        </div>

        <button onClick={onSelect} className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white shadow-lg hover:bg-slate-800">
          <Search className="h-4 w-4" /> Search Patient
        </button>
      </Card>
    </motion.div>
  );
}

function Dashboard({ setPage }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid gap-5 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Patient overview</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">{patient.name}</h2>
            <p className="mt-2 max-w-2xl text-slate-600">{patient.age} years old · {patient.condition}. Recently discharged and requires coordinated follow-up between hospital and community clinic.</p>
          </div>
          <Tag tone="red">{patient.risk}</Tag>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase text-slate-400">Hospital doctor</p>
            <p className="mt-2 font-semibold text-slate-900">{patient.hospitalDoctor}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase text-slate-400">GP / clinic</p>
            <p className="mt-2 font-semibold text-slate-900">{patient.gp}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase text-slate-400">Discharge date</p>
            <p className="mt-2 font-semibold text-slate-900">{patient.dischargeDate}</p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Notifications</h3>
          <Bell className="h-5 w-5 text-slate-400" />
        </div>
        <div className="mt-4 space-y-3">
          {notifications.map((item) => (
            <div key={item} className="rounded-2xl bg-amber-50 p-3 text-sm text-amber-900">{item}</div>
          ))}
        </div>
      </Card>

      <Card className="lg:col-span-2">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Appointments & follow-ups</h3>
          <button onClick={() => setPage("schedule")} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Schedule</button>
        </div>
        <div className="mt-4 divide-y divide-slate-100">
          {appointments.map((appt) => (
            <div key={`${appt.date}-${appt.time}`} className="flex items-center justify-between py-4">
              <div>
                <p className="font-semibold text-slate-900">{appt.type}</p>
                <p className="text-sm text-slate-500">{appt.date} · {appt.time} · {appt.owner}</p>
              </div>
              <Tag tone={appt.status === "Scheduled" ? "green" : "amber"}>{appt.status}</Tag>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-5">
        <button onClick={() => setPage("card")} className="rounded-3xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <CreditCard className="mb-4 h-7 w-7 text-blue-700" />
          <h3 className="font-bold text-slate-900">Digital Patient Card</h3>
          <p className="mt-2 text-sm text-slate-500">View patient ID, emergency contact, and key notices.</p>
        </button>
        <button onClick={() => setPage("discharge")} className="rounded-3xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <FileText className="mb-4 h-7 w-7 text-emerald-700" />
          <h3 className="font-bold text-slate-900">Discharge Summary</h3>
          <p className="mt-2 text-sm text-slate-500">Edit, save, check errors, and submit discharge information.</p>
        </button>
      </div>
    </motion.div>
  );
}

function Schedule() {
  const [selected, setSelected] = useState("24 May · 10:30 AM");
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid gap-5 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <h2 className="text-xl font-bold text-slate-900">Schedule Overview</h2>
        <p className="mt-2 text-sm text-slate-500">Lookup physician schedule and create or reschedule appointments.</p>
        <label className="mt-6 block space-y-2">
          <span className="text-sm font-semibold text-slate-700">Physician</span>
          <select className="w-full rounded-2xl border border-slate-200 px-4 py-3">
            <option>{patient.gp}</option>
            <option>{patient.hospitalDoctor}</option>
          </select>
        </label>
        <label className="mt-4 block space-y-2">
          <span className="text-sm font-semibold text-slate-700">Patient ID</span>
          <input value={patient.id} readOnly className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" />
        </label>
      </Card>

      <Card className="lg:col-span-2">
        <h3 className="font-bold text-slate-900">Physician availability</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {["24 May · 10:30 AM", "24 May · 1:00 PM", "25 May · 9:15 AM", "25 May · 3:30 PM", "26 May · 11:00 AM", "27 May · 2:45 PM"].map((slot) => (
            <button key={slot} onClick={() => setSelected(slot)} className={`rounded-2xl border p-4 text-left text-sm font-semibold ${selected === slot ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-700"}`}>{slot}</button>
          ))}
        </div>
        <div className="mt-6 rounded-2xl bg-blue-50 p-4 text-sm text-blue-900">
          Selected appointment: <strong>{selected}</strong>. Confirmation details can be sent to the patient and clinic.
        </div>
        <button className="mt-5 rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white">Create appointment</button>
      </Card>
    </motion.div>
  );
}

function DischargeSummary() {
  const [suggestor, setSuggestor] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const hasError = true;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid gap-5 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Patient Discharge Summary</h2>
            <p className="mt-1 text-sm text-slate-500">Editable by hospital and clinic staff.</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold"><Save className="h-4 w-4" /> Save</button>
            <button disabled={hasError} className="flex items-center gap-2 rounded-2xl bg-slate-300 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed"><Send className="h-4 w-4" /> Submit</button>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-50 p-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">Suggestor Mode</p>
            <p className="text-sm text-slate-500">Generates suggestions from patient treatment history.</p>
          </div>
          <button onClick={() => setSuggestor(!suggestor)} className={`rounded-full px-4 py-2 text-sm font-semibold ${suggestor ? "bg-emerald-600 text-white" : "bg-slate-200 text-slate-700"}`}>{suggestor ? "On" : "Off"}</button>
        </div>

        <div className="mt-5 space-y-4">
          {dischargeSections.map((section, index) => (
            <details key={section.title} open className="rounded-2xl border border-slate-200 p-4">
              <summary className="cursor-pointer font-bold text-slate-900">{section.title}</summary>
              <textarea defaultValue={section.body} className={`mt-3 min-h-24 w-full rounded-2xl border px-4 py-3 text-sm outline-none ${index === 1 ? "border-rose-300 bg-rose-50" : "border-slate-200"}`} />
              {index === 1 && <p className="mt-2 flex items-center gap-2 text-sm text-rose-700"><AlertTriangle className="h-4 w-4" /> Possible issue: medication dosage requires GP confirmation.</p>}
            </details>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="font-bold text-slate-900">Submission Check</h3>
        <div className="mt-4 space-y-3">
          <div className="flex items-start gap-3 rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-900"><CheckCircle2 className="mt-0.5 h-4 w-4" /> Patient details found.</div>
          <div className="flex items-start gap-3 rounded-2xl bg-rose-50 p-3 text-sm text-rose-900"><AlertTriangle className="mt-0.5 h-4 w-4" /> Medication section needs review before submit.</div>
          <div className="flex items-start gap-3 rounded-2xl bg-blue-50 p-3 text-sm text-blue-900"><Sparkles className="mt-0.5 h-4 w-4" /> Suggestor Mode added 3 recommended follow-up notes.</div>
        </div>
        <button onClick={() => setSubmitted(true)} className="mt-5 w-full rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white">Preview discharge summary</button>
        {submitted && <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">Preview generated for approval workflow. GP and hospital doctor can review changes before final submission.</div>}
      </Card>
    </motion.div>
  );
}

function PatientCard() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid gap-5 lg:grid-cols-3">
      <Card>
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
            <UserRound className="h-10 w-10 text-slate-500" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-slate-900">{patient.name}</h2>
          <p className="text-sm text-slate-500">{patient.id}</p>
        </div>
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between"><span className="text-slate-500">Age</span><strong>{patient.age}</strong></div>
          <div className="flex justify-between"><span className="text-slate-500">Medicare</span><strong>{patient.medicare}</strong></div>
          <div className="flex justify-between"><span className="text-slate-500">Phone</span><strong>{patient.phone}</strong></div>
        </div>
      </Card>

      <Card className="lg:col-span-2">
        <h3 className="font-bold text-slate-900">Important notices</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-amber-50 p-4">
            <p className="font-semibold text-amber-900">Medication change</p>
            <p className="mt-2 text-sm text-amber-800">Confirm new inhaler use and Metformin dosage adjustment.</p>
          </div>
          <div className="rounded-2xl bg-blue-50 p-4">
            <p className="font-semibold text-blue-900">Follow-up required</p>
            <p className="mt-2 text-sm text-blue-800">GP appointment recommended within 72 hours of discharge.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <button className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 font-semibold text-slate-700"><Phone className="h-4 w-4" /> Emergency contact</button>
          <button className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 font-semibold text-slate-700"><ClipboardList className="h-4 w-4" /> Instructions</button>
          <button className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 font-semibold text-slate-700"><FileText className="h-4 w-4" /> Summary</button>
        </div>

        <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
          <strong>Emergency contact:</strong> {patient.emergencyContact}
        </div>
      </Card>
    </motion.div>
  );
}

export default function App() {
  const [page, setPage] = useState("search");
  const isLoggedIn = page !== "search";

  const pageTitle = useMemo(() => {
    const map = { dashboard: "Dashboard", schedule: "Schedule & Tracking", discharge: "Discharge Summary", card: "Digital Patient Card" };
    return map[page] || "Welcome";
  }, [page]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {!isLoggedIn ? (
        <PatientSearch onSelect={() => setPage("dashboard")} />
      ) : (
        <div className="mx-auto flex max-w-7xl gap-6 px-5 py-6">
          <aside className="hidden w-72 shrink-0 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm lg:block">
            <div className="mb-6 flex items-center gap-3 px-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white"><Stethoscope className="h-5 w-5" /></div>
              <div>
                <p className="font-bold">Health In One</p>
                <p className="text-xs text-slate-500">Connected Discharge Care</p>
              </div>
            </div>
            <nav className="space-y-2">
              <NavButton icon={Home} label="Dashboard" active={page === "dashboard"} onClick={() => setPage("dashboard")} />
              <NavButton icon={CalendarDays} label="Schedule & Tracking" active={page === "schedule"} onClick={() => setPage("schedule")} />
              <NavButton icon={FileText} label="Discharge Summary" active={page === "discharge"} onClick={() => setPage("discharge")} />
              <NavButton icon={CreditCard} label="Digital Patient Card" active={page === "card"} onClick={() => setPage("card")} />
            </nav>
          </aside>

          <main className="min-w-0 flex-1">
            <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <button onClick={() => setPage("search")} className="mb-2 flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-900"><ChevronLeft className="h-4 w-4" /> Patient search</button>
                <h1 className="text-3xl font-bold text-slate-900">{pageTitle}</h1>
                <p className="mt-1 text-slate-500">Prototype for reducing discharge delays, unclear instructions, and poor hospital–clinic coordination.</p>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <UserRound className="h-5 w-5 text-slate-400" />
                <div>
                  <p className="text-sm font-bold">{patient.name}</p>
                  <p className="text-xs text-slate-500">{patient.id}</p>
                </div>
              </div>
            </header>

            {page === "dashboard" && <Dashboard setPage={setPage} />}
            {page === "schedule" && <Schedule />}
            {page === "discharge" && <DischargeSummary />}
            {page === "card" && <PatientCard />}
          </main>
        </div>
      )}
    </div>
  );
}
