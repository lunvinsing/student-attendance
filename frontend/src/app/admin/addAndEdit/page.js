import StudentForm from "./StudentForm";

export default async function AddEditStudentPage({ searchParams }) {
  const params = await searchParams;

  return <StudentForm studentId={params.id || ""} />;
}
