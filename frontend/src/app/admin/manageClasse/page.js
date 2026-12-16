import ManageClassClient from "./ManageClassClient";

export default async function ManageClassPage({ searchParams }) {
  const params = await searchParams;

  return <ManageClassClient classId={params.classId || ""} />;
}
