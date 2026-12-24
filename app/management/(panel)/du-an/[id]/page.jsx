import PostEditor from "@/components/admin/PostEditor";

export default async function Page({ params }) {
  const { id } = await params;
  return <PostEditor kind="project" id={id} />;
}
