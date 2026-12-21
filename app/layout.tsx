import "./globals.css";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <title>yalda</title>
      </head>
      <body>{children}</body>
    </html>
  );
}
