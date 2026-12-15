import "./globals.css";

export const metadata = {
  title: "Sign In | UniAttend",
  description: "Sign in to the UniAttend attendance portal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
