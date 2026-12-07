import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "@/components/theme-provider";
import ClientLayout from "./ClientLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Prep",
  description: "Your one-stop portal for academic resources",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning={true}>
        <ClerkProvider
          appearance={{
            // Clerk's screens in Prep's own look: black ink, white cards, Inter, rounded corners
            variables: {
              colorPrimary: "#0A0A0A",
              colorText: "#0A0A0A",
              colorTextSecondary: "#666666",
              colorBackground: "#FFFFFF",
              colorInputBackground: "#FFFFFF",
              colorInputText: "#0A0A0A",
              colorDanger: "#D7262B",
              borderRadius: "0.75rem",
              fontFamily: "inherit",
            },
          }}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange
          >
            <ClientLayout >
              {children}
              <Toaster
                position="bottom-right"
                reverseOrder={false}
                toastOptions={{
                  className: "!rounded-card !border !border-line !bg-card !text-foreground !shadow-lift !text-sm !font-medium",
                }}
              />
            </ClientLayout>
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
