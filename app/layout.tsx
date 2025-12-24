import "./globals.css";

export const metadata = {
  title: "Semiconductor Dot Literature",
  description: "Timeline + tag explorer dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
