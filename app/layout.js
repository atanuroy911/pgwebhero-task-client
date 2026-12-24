// The outer frame of every page
import Navbar from "../components/Navbar";
import "./globals.css";

// the browser tab title
export const metadata = {
  title: "DocBook - Doctor Appointments",
  description: "Book doctor appointments online",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {/* the current page is placed here */}
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
