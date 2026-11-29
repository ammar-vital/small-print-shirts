import "./globals.css";

export const metadata = {
  title: "Small Print — Caveman Humor Tees",
  description: "Five relatable caveman tees: Me at 3 AM, Monday Again, I Said One Bite, This Is Fine, Do Not Disturb.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
