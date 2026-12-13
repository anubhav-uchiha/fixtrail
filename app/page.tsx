type Bug = {
  id: string;
  title: string;
  project: string;
  status: string;
};

function WelcomeCard(props: { count: number }) {
  return (
    <section>
      <h2>Welcome, developer!</h2>
      <p>Total bugs: {props.count}</p>
      <p>We will build something useful.</p>
    </section>
  );
}

function ProjectHeader(props: { description: string }) {
  return (
    <section>
      <h1>FixTrail</h1>
      <p>{props.description}</p>
    </section>
  );
}

function BugCard(props: { title: string; project: string; status: string }) {
  return (
    <section>
      <h3>{props.title}</h3>
      <p>Project: {props.project}</p>
      <p>Status: {props.status}</p>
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
    <main>
      <ProjectHeader description="A journal for bugs and their fixes" />
      <WelcomeCard count={count} />
      {bugs.length === 0
        ? "No bugs recorded yet."
        : bugs.map((bug) => (
            <BugCard
              key={bug.id}
              title={bug.title}
              project={bug.project}
              status={bug.status}
            />
          ))}
    </main>
  );
}
