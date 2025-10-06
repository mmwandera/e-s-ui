import { AcademicCapIcon, BanknotesIcon, ClassroomIcon, UsersIcon } from "@/components/icons";

type StatCard = {
  title: string;
  value: string | number;
  delta?: string;
  icon: JSX.Element;
};

const STATS: StatCard[] = [
  { title: "Classrooms", value: 24, delta: "+2 this term", icon: <AcademicCapIcon /> },
  { title: "Admitted Students", value: 1280, delta: "+35 this week", icon: <UsersIcon /> },
  { title: "Disciplined Cases", value: 12, delta: "-4 vs last term", icon: <ClassroomIcon /> },
  { title: "Outstanding Fees", value: "$8,450", delta: "-5% MoM", icon: <BanknotesIcon /> },
];

const RECENT_ADMISSIONS = Array.from({ length: 6 }).map((_, i) => ({
  id: i + 1,
  name: `Student ${i + 1}`,
  classroom: ["1A", "2B", "3C", "4D"][i % 4],
  date: `2025-09-${10 + i}`,
}));

const CLASSROOMS = Array.from({ length: 5 }).map((_, i) => ({
  id: i + 1,
  name: `Classroom ${i + 1}`,
  capacity: 30 + i * 2,
  occupancy: 22 + i,
}));

const DISCIPLINE = Array.from({ length: 4 }).map((_, i) => ({
  id: i + 1,
  student: `Student ${i + 7}`,
  issue: ["Late", "Dress Code", "Disruptive", "Cheating"][i],
  status: ["Resolved", "Pending", "Resolved", "Pending"][i],
}));

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <div key={s.title} className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 p-4 backdrop-blur">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600 dark:text-gray-300">{s.title}</div>
              <div className="text-gray-700 dark:text-gray-200">{s.icon}</div>
            </div>
            <div className="mt-2 text-2xl font-semibold">{s.value}</div>
            {s.delta && <div className="mt-1 text-xs text-gray-500">{s.delta}</div>}
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur">
          <header className="px-4 py-3 border-b border-black/10 dark:border-white/10 font-semibold">Recent Admissions</header>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="text-left text-gray-600">
                <tr>
                  <th className="px-4 py-2">Student</th>
                  <th className="px-4 py-2">Classroom</th>
                  <th className="px-4 py-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_ADMISSIONS.map((row) => (
                  <tr key={row.id} className="border-t border-black/5">
                    <td className="px-4 py-2">{row.name}</td>
                    <td className="px-4 py-2">{row.classroom}</td>
                    <td className="px-4 py-2">{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur">
          <header className="px-4 py-3 border-b border-black/10 dark:border-white/10 font-semibold">Classrooms</header>
          <ul className="divide-y divide-black/5">
            {CLASSROOMS.map((c) => (
              <li key={c.id} className="px-4 py-3 flex items-center justify-between">
                <div>
                  <div className="font-medium">{c.name}</div>
                  <div className="text-xs text-gray-500">Capacity {c.capacity}</div>
                </div>
                <div className="text-sm">{c.occupancy}/{c.capacity}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur">
        <header className="px-4 py-3 border-b border-black/10 dark:border-white/10 font-semibold">Discipline Cases</header>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-gray-600">
              <tr>
                <th className="px-4 py-2">Student</th>
                <th className="px-4 py-2">Issue</th>
                <th className="px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {DISCIPLINE.map((row) => (
                <tr key={row.id} className="border-t border-black/5">
                  <td className="px-4 py-2">{row.student}</td>
                  <td className="px-4 py-2">{row.issue}</td>
                  <td className="px-4 py-2">
                    <span className={
                      row.status === "Resolved"
                        ? "inline-flex items-center rounded-full bg-green-100 text-green-700 px-2 py-0.5 text-xs"
                        : "inline-flex items-center rounded-full bg-yellow-100 text-yellow-700 px-2 py-0.5 text-xs"
                    }>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
