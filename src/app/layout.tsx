import "styles/main.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { ToastProvider } from "contexts/ToastProvider";
import ToastViewport from "components/ToastViewport";

const headingFont = localFont({
  src: "../assets/fonts/roboto-slab.ttf",
  variable: "--headings-font",
  display: "swap",
});

const bodyFont = localFont({
  src: "../assets/fonts/inter.ttf",
  variable: "--body-font",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FleetPacket",
  description: "Digital compliance binder for commercial fleets",
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="en-US" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <ToastProvider>
          {children}
          <ToastViewport />
        </ToastProvider>
      </body>
    </html>
  );
};

export default RootLayout;
