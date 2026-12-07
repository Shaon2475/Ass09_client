import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = { title: "MentorLagbe | Smart Tuition & Mentorship", description: "Find verified tutors by subject, class level, mode and budget." };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="mentor">
      <body className="bg-base-100 text-base-content">
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}
