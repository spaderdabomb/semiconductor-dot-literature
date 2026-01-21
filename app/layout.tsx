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
    <html lang="en" className="h-full overflow-y-hidden">
      <body className="h-full overflow-y-hidden">{children}</body>
    </html>
  );
}
