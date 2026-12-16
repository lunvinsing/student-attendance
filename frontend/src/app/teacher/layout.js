import AuthGate from "../AuthGate";

export default function TeacherLayout({ children }) {
  return <AuthGate role="teacher">{children}</AuthGate>;
}
