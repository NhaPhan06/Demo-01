// Categories come from the API as a flat list; "Project" children are the menu groups
// (Thiết Kế, Thi Công…) and their children are the project types (Nội Thất, Xây Dựng…).

export function childrenOf(flat, parentId) {
  return flat
    .filter((c) => c.parentId === parentId)
    .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, "vi"));
}

export function projectGroups(flat) {
  const root = flat.find((c) => !c.parentId && c.name === "Project");
  if (!root) return [];
  return childrenOf(flat, root.categoryId).map((g) => ({ ...g, children: childrenOf(flat, g.categoryId) }));
}

// The "Dự án" dropdown and filter: design types one by one, construction as a single turnkey entry.
export function projectMenu(flat) {
  return projectGroups(flat).flatMap((g) => (g.slug === "thi-cong" || !g.children.length ? [g] : g.children));
}

export function findGroup(flat, groupSlug) {
  return projectGroups(flat).find((g) => g.slug === groupSlug) ?? null;
}

// Public URL of any project category (group or type).
export function categoryPath(flat, category) {
  const parent = flat.find((c) => c.categoryId === category.parentId);
  return parent && parent.name !== "Project" ? `/${parent.slug}/${category.slug}` : `/${category.slug}`;
}

export const postPath = (post) => (post.kind === "project" ? `/du-an/${post.slug}` : `/tin-tuc/${post.slug}`);
