import Background from "./Background";
import ContactForm from "./ContactForm";
import "@/styles/site/Contact.css";
import { mapsEmbed } from "@/lib/content";

export default function ContactView({ site, content }) {
  const office = site.offices[0] ?? { address: "", phone: site.phone, email: site.email };
  const map = mapsEmbed(site.mapEmbedUrl);
  return (
    <div className="contact">
      <Background pagename="Liên hệ" />

      <div className="contact-from-section mt-150 mb-150">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <address className="contact-form-wrap" style={{ fontStyle: "normal" }}>
                <div className="contact-form-box">
                  <h4><i className="fas fa-map" aria-hidden="true"></i> {office.title || "Văn Phòng"}</h4>
                  <p style={{ whiteSpace: "pre-line" }}>{office.address || "Đang cập nhật địa chỉ"}</p>
                </div>
                {site.hours && (
                <div className="contact-form-box">
                  <h4><i className="far fa-clock" aria-hidden="true"></i> Giờ làm việc</h4>
                  <p style={{ whiteSpace: "pre-line" }}>{site.hours}</p>
                </div>
                )}
                <div className="contact-form-box">
                  <h4><i className="fas fa-address-book" aria-hidden="true"></i> Liên hệ</h4>
                  <p>
                    Điện thoại: <a href={`tel:${site.phone}`} style={{ color: "inherit" }}>{site.phone}</a> <br /> Email:{" "}
                    <a href={`mailto:${site.email}`} style={{ color: "inherit" }}>{site.email}</a>
                  </p>
                </div>
              </address>
            </div>
            <div className="col-lg-8">
              <div className="content-wrapper">
                <div className="form-title">
                  <h2>{content.formTitle}</h2>
                  <p>{content.formIntro}</p>
                </div>
                <ContactForm fallbackPhone={site.phone} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {map && (
        <div className="embed-responsive embed-responsive-21by9">
          <iframe src={map} title="Bản đồ" width="600" height="450" style={{ border: 0 }} allowFullScreen loading="lazy" className="embed-responsive-item"></iframe>
        </div>
      )}
    </div>
  );
}
