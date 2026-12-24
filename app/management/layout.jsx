export const metadata = { title: "Quản trị", robots: { index: false, follow: false } };

export default function ManagementLayout({ children }) {
  return (
    <div className="admin-root" style={{ fontFamily: "Montserrat, sans-serif" }}>
      {/* The site template underlines links on hover; not wanted in the admin UI. */}
      <style>{`.admin-root a:hover{text-decoration:none}`}</style>
      {children}
    </div>
  );
}
