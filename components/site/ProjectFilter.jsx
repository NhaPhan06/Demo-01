"use client";
import { useState } from "react";
import ProjectList from "./ProjectList";
import { api } from "@/lib/clientApi";

// Sub-category chips under a project type; "Tất cả" shows the server-rendered list.
export default function ProjectFilter({ categories, initialProjects }) {
  const [projects, setProjects] = useState(initialProjects);
  const [active, setActive] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const select = async (category) => {
    if (isLoading) return;
    setActive(category?.categoryId ?? null);
    if (!category) return setProjects(initialProjects);
    setIsLoading(true);
    try {
      const data = await api.get(`/posts?categoryId=${category.categoryId}&pageSize=100`);
      setProjects(data.items);
    } finally {
      setIsLoading(false);
    }
  };

  const chip = (category, label) => {
    const id = category?.categoryId ?? null;
    return (
      // li keeps the original classes/padding; the inner button (whose click bubbles up) gives keyboard access.
      <li
        key={id ?? "all"}
        className={`${active === id ? "active" : ""} ${isLoading ? "loading" : ""}`}
        onClick={() => select(category)}
        style={{ cursor: isLoading ? "wait" : "pointer" }}
      >
        <button
          type="button"
          aria-pressed={active === id}
          style={{ background: "none", border: 0, font: "inherit", color: "inherit", padding: 0, cursor: "inherit" }}
        >
          {label}
        </button>
      </li>
    );
  };

  return (
    <>
      {categories.length > 0 && (
        <div className="categories">
          <ul className="category-list">
            {chip(null, "Tất cả")}
            {categories.map((c) => chip(c, c.name))}
          </ul>
        </div>
      )}
      {isLoading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      ) : (
        <ProjectList projects={projects} />
      )}
    </>
  );
}
