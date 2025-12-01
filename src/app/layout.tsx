import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
// import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "New - COLLECTIONS - SOZO ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`layout-body`}
      >
        <Header />
        <main className="layout-main">{children}</main>
        {/* <Footer /> */}
      </body>
    </html>
  );
}
