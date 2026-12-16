import "./globals.css";
import { Ubuntu } from "next/font/google";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ubuntu",
  display: "swap",
});

export const metadata = {
  title: "School Attendance",
  description: "Manage school classes and attendance.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={ubuntu.variable}>{children}</body>
    </html>
  );
}
