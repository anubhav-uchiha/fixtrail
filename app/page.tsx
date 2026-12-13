function WelcomeCard() {
  return (
    <section>
      <h2>Welcome, developer!</h2>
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

function BugCard(props: { title: string; status: string }) {
  return (
    <section>
      <h3>{props.title}</h3>
      <p>Status: {props.status}</p>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <ProjectHeader description="A journal for bugs and their fixes" />
      <WelcomeCard />
      <BugCard title="Login button does not respond" status="Open" />
      <BugCard title="Search button does not respond" status="Resolved" />
    </main>
  );
}
