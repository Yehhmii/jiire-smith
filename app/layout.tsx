import "./globals.css";

export const metadata = {
  title: 'Jiire Smith | Artist',
  description: 'BY FAITH, NOT BY SIGHT',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      >
        {children}
      </body>
    </html>
  );
}
