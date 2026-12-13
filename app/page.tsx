type Bug = {
  id: string;
  title: string;
  project: string;
  status: string;
};

function WelcomeCard(props: { count: number }) {
  return (
    <section className="mb-4">
      <h2 className="text-xl font-bold">Welcome, developer!</h2>
      <p>Total bugs: {props.count}</p>
      <p>We will build something useful.</p>
    </section>
  );
}

function ProjectHeader(props: { description: string }) {
  return (
    <section className="mb-4">
      <h1 className="text-3xl font-bold">FixTrail</h1>
      <p className="text-sm text-slate-300">{props.description}</p>
    </section>
  );
}

function BugCard(props: { title: string; project: string; status: string }) {
  return (
    <section className="bg-slate-800 text-slate-100 p-8 rounded-lg">
      <h3 className="text-lg font-bold">{props.title}</h3>
      <p className="text-sm text-slate-300">Project: {props.project}</p>
      <p className="text-base">Status: {props.status}</p>
    </section>
  );
}

export default function Home() {
  // const bugs: Bug[]=[];
  const bugs: Bug[] = [
    {
      id: "bug-1",
      title: "Login button does not respond",
      project: "Customer Portal",
      status: "Open",
    },
    {
      id: "bug-2",
      title: "Search button does not respond",
      project: "Admin Dashboard",
      status: "Resolved",
    },
    {
      id: "bug-3",
      title: "Profile image does not load",
      project: "Social Media",
      status: "Open",
    },
    {
      id: "bug-4",
      title: "Description of the product not loading",
      project: "Blinkit",
      status: "Open",
    },
  ];
  const count = bugs.length;
  return (
    <main className="max-w-4xl mx-auto p-4">
      <ProjectHeader description="A journal for bugs and their fixes" />
      <WelcomeCard count={count} />
      {bugs.length === 0 ? (
        "No bugs recorded yet."
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
          {bugs.map((bug) => (
            <BugCard
              key={bug.id}
              title={bug.title}
              project={bug.project}
              status={bug.status}
            />
          ))}
        </div>
      )}
    </main>
  );
}
