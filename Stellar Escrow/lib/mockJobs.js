const in3Days = () => new Date(Date.now() + 3 * 864e5).toISOString();
const in7Days = () => new Date(Date.now() + 7 * 864e5).toISOString();
const yesterday = () => new Date(Date.now() - 1 * 864e5).toISOString();

export const seedJobs = [
  {
    id: "3",
    title: "Landing page redesign (responsive)",
    client: "GCL7…CLIENT",
    freelancer: "GFR3…WKR",
    amountXLM: 220,
    deadline: in7Days(),
    status: "FUNDED",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Smart contract integration review (UI-only)",
    client: "GCL7…CLIENT",
    freelancer: "GFR3…WKR",
    amountXLM: 120,
    deadline: in3Days(),
    status: "COMPLETED",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "1",
    title: "Bugfix sprint: dashboard polish",
    client: "GCL7…CLIENT",
    freelancer: "GFR3…WKR",
    amountXLM: 80,
    deadline: yesterday(),
    status: "CREATED",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
