import "./globals.css";
import Header from "./components/Header";

export const metadata = {
  title: "Amazon Mini",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main style={{padding:20, maxWidth:1100, margin:"0 auto"}}>{children}</main>
      </body>
    </html>
  );
}
