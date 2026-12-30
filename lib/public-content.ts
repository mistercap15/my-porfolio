import architecture from "../data/bull-desk.json";
import posts from "../data/blogs.json";
import projects from "../data/projects.json";

// Keep public pages readable during an outage. Never use snapshots for admin writes.
export async function publicPosts() {
  const records = process.env.MONGODB_URI
    ? await (await import("./data")).readBlogs().catch(() => posts)
    : posts;
  return records.some((post) => post.slug === architecture.slug)
    ? records
    : [architecture, ...records];
}
export async function publicProjects() {
  if (!process.env.MONGODB_URI) return projects;
  const { readProjects } = await import("./data");
  const records = (await readProjects().catch(() => projects)).map((record) => {
    // Only update the original seed copy. Preserve edited entries and live URLs.
    const original =
      (record.description.startsWith(
        "Healthcare web app enabling clinicians",
      ) &&
        record.name === "clinical-q") ||
      (record.description.startsWith(
        "Real-time messaging app with group chats",
      ) &&
        record.name === "zu-chat");
    const updated = original && projects.find((p) => p.name === record.name);
    return updated
      ? {
          ...record,
          title: updated.title,
          description: updated.description,
          tech: updated.tech,
        }
      : record;
  });
  // Support the old catalog until its entry is replaced in the admin panel.
  const bullDesk = projects.find((p) => p.name === "bull-desk");
  if (!bullDesk) return records;
  const existing = records.some((p) => p.name === bullDesk.name);
  return records.flatMap((p) => {
    if (p.name !== "u-trade" && p.title.toLowerCase() !== "utrade") return [p];
    return existing ? [] : [{ ...bullDesk, id: p.id }];
  });
}
