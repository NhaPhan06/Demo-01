import "@/styles/site/Background2.css";

// Page banner. `as` lets detail pages keep the visual banner while the real title is the page's <h1>.
export default function Background({ pagename, as: Tag = "h1" }) {
  return (
    <div className="background-container">
      <div className="title">
        <Tag className={Tag === "h1" ? undefined : "h1"}>{pagename}</Tag>
      </div>
    </div>
  );
}
