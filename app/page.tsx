"use client";
import { useState } from "react";

type BugStatus = "Open" | "Resolved";

type BugPriority = "High" | "Medium" | "Low";

type BugFilter = "All" | "Open" | "Resolved";

type FilterCardProps = {
  selectedFilter: BugFilter;
  setSelectedFilter: (filter: BugFilter) => void;
};

type Bug = {
  id: string;
  title: string;
  project: string;
  status: BugStatus;
  priority: BugPriority;
};

function WelcomeCard(props: { count: number; countOpenBug: number }) {
  return (
    <section className="mb-4">
      <h2 className="text-xl font-bold">Welcome, developer!</h2>
      <p>Total bugs: {props.count}</p>
      <p>Open bugs: {props.countOpenBug}</p>
      <p>We will build something useful.</p>
    </section>
  );
}

function FilterCard({ selectedFilter, setSelectedFilter }: FilterCardProps) {
  return (
    <section className="grid grid-cols-3 gap-2">
      <button
        type="button"
        className={`border p-2 rounded-lg ${selectedFilter === "All" ? "bg-violet-600 text-white" : "bg-slate-800 text-slate-100"}`}
        onClick={() => setSelectedFilter("All")}
      >
        All
      </button>
      <button
        className={`border p-2 rounded-lg ${selectedFilter === "Open" ? "bg-violet-600 text-white" : "bg-slate-800 text-slate-100"}`}
        onClick={() => setSelectedFilter("Open")}
      >
        Open
      </button>
      <button
        className={`border p-2 rounded-lg ${selectedFilter === "Resolved" ? "bg-violet-600 text-white" : "bg-slate-800 text-slate-100"}`}
        onClick={() => setSelectedFilter("Resolved")}
      >
        Resolved
      </button>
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

function BugCard(props: {
  id: string;
  title: string;
  project: string;
  status: BugStatus;
  priority: BugPriority;
  onSelect: (bugId: string) => void;
}) {
  return (
    <section className="bg-slate-800 text-slate-100 p-8 rounded-lg">
      <h3 className="text-lg font-bold">{props.title}</h3>
      <p className="text-sm text-slate-300">Project: {props.project}</p>
      <p className="text-base">Status: {props.status}</p>
      <p className="text-base">Priority: {props.priority}</p>
      <button
        className="bg-violet-600 text-white p-2 rounded-lg"
        onClick={() => props.onSelect(props.id)}
      >
        Prepare prompt
      </button>
    </section>
  );
}

function countBugsByStatus(items: Bug[], targetStatus: BugStatus): number {
  let count = 0;
  for (const item of items) {
    if (item.status === targetStatus) {
      count = count + 1;
    }
  }
  return count;
}

function buildBugPrompt(bug: Bug): string {
  return `Help a beginner developer investigate this bug.

Reported details:
Title: ${bug.title}
Project: ${bug.project}
Status: ${bug.status}
Priority: ${bug.priority}

Instructions:
Treat these details as reported facts.
Label possible causes as hypotheses, not confirmed causes.
Do not invent logs, source code, or investigation results.

Respond using these three sections:
1. Summary: Briefly describe the reported issue.
2. Missing information: List details needed to investigate.
3. Suggested checks: Suggest practical steps to investigate possible causes.`;
}

function findBugById(items: Bug[], bugId: string): Bug | undefined {
  const bugById = items.find((bug) => bug.id === bugId);
  return bugById;
}

export default function Home() {
  const [selectedFilter, setSelectedFilter] = useState<BugFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBugId, setSelectedBugId] = useState("");
  // const bugs: Bug[]=[];
  const [bugs, setBugs] = useState<Bug[]>([
    {
      id: "bug-1",
      // title: "Login button does not respond",
      title: "In Registation form term and condition check box is not working",
      project: "Customer Portal",
      status: "Open",
      priority: "High",
    },
    {
      id: "bug-2",
      title: "Search button does not respond",
      project: "Admin Dashboard",
      status: "Resolved",
      priority: "Medium",
    },
    {
      id: "bug-3",
      title: "Profile image does not load",
      project: "Social Media",
      status: "Open",
      priority: "Low",
    },
    {
      id: "bug-4",
      title: "Description of the product not loading",
      project: "Blinkit",
      status: "Open",
      priority: "High",
    },
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newProject, setNewProject] = useState("");
  const [formError, setFormError] = useState("");

  const selectedBug = findBugById(bugs, selectedBugId);
  const openBugs = bugs.filter((bug) => bug.status === "Open");
  const countOpenBugs = openBugs.length;
  const count = bugs.length;

  const visibleBugs =
    selectedFilter === "All"
      ? bugs
      : bugs.filter((bug) => bug.status === selectedFilter);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchBugs = visibleBugs.filter((bug) =>
    bug.title.toLowerCase().includes(normalizedQuery),
  );
  const searchCount = searchBugs.length;

  function handleAddBug(): void {
    const cleanTitle = newTitle.trim();
    const cleanProject = newProject.trim();
    if (cleanTitle === "" || cleanProject === "") {
      setFormError("Please enter valid Title and project details");
      return;
    }
    setFormError("");
    const newBug: Bug = {
      id: crypto.randomUUID(),
      title: cleanTitle,
      project: cleanProject,
      status: "Open",
      priority: "Medium",
    };

    setBugs((previousBugs) => [...previousBugs, newBug]);
    setNewTitle("");
    setNewProject("");
  }
  return (
    <main className="max-w-4xl mx-auto p-4">
      <ProjectHeader description="A journal for bugs and their fixes" />
      <WelcomeCard count={count} countOpenBug={countOpenBugs} />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleAddBug();
        }}
      >
        <label htmlFor="bug-title">Bug Title: </label>
        <input
          type="text"
          id="bug-title"
          value={newTitle}
          onChange={(event) => setNewTitle(event.target.value)}
          className="border p-2 rounded-lg bg-slate-800 text-white"
        />
        <label htmlFor="project">Project: </label>
        <input
          type="text"
          id="project"
          value={newProject}
          onChange={(event) => setNewProject(event.target.value)}
          className="border p-2 rounded-lg bg-slate-800 text-white"
        />
        <button
          type="submit"
          className="bg-violet-600 text-white p-2 rounded-lg"
        >
          Add Bug
        </button>
        <p className="text-red-300">{formError}</p>
      </form>
      <p>Title preview: {newTitle}</p>
      <p>Project preview: {newProject}</p>
      <label htmlFor="search">Search bugs by title: </label>
      <input
        id="search"
        type="text"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        className="border p-2 rounded-lg bg-slate-800 text-white"
      />

      <p>Search query: {searchQuery}</p>
      <FilterCard
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
      />
      <p>Selected filter: {selectedFilter}</p>
      <p>Showing: {searchCount}</p>
      <p>Selected bug ID: {selectedBugId}</p>
      {searchBugs.length === 0 ? (
        "No bugs match this filter."
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
          {searchBugs.map((bug) => (
            <BugCard
              key={bug.id}
              id={bug.id}
              title={bug.title}
              project={bug.project}
              status={bug.status}
              priority={bug.priority}
              onSelect={setSelectedBugId}
            />
          ))}
        </div>
      )}

      <p>Resolved bugs: {countBugsByStatus(bugs, "Resolved")}</p>
      <p>Open bugs: {countBugsByStatus(bugs, "Open")}</p>
      <p>Empty bugs: {countBugsByStatus([], "Open")}</p>

      <h3 className="text-lg font-bold">Bug investigation prompt</h3>
      {selectedBug ? (
        <pre className="whitespace-pre-wrap">{buildBugPrompt(selectedBug)}</pre>
      ) : (
        <p>Select a bug to prepare its prompt.</p>
      )}
    </main>
  );
}
