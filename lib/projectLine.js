// "Hạng mục · Diện tích · Địa điểm", skipping whatever a project does not have.
export const projectLine = (p) => [p.categoryName, p.area, p.location].filter(Boolean).join(" · ");
