import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.scss";


const noto_Sans = Noto_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Youtube",
  description: "Next app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={noto_Sans.className}>
        <div>
        {children}
        </div>
      </body>
    </html>
  );
}
