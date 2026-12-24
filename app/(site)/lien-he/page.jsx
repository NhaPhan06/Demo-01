import ContactView from "@/components/site/ContactView";
import { getContent } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 300;

export async function generateMetadata() {
  const [site, contact] = await Promise.all([getContent("site"), getContent("contact")]);
  return pageMetadata({
    title: "Liên hệ",
    description: contact.seoDescription || `Liên hệ ${site.companyName}: ${site.phone} – ${site.email}. ${site.offices[0]?.address ?? ""}`,
    path: "/lien-he",
  });
}

export default async function ContactPage() {
  const [site, contact] = await Promise.all([getContent("site"), getContent("contact")]);
  return <ContactView site={site} content={contact} />;
}
