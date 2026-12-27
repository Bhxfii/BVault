import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { WorkspaceProvider } from "@/components/workspace-provider";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: "BVAULT — The Creator's Workspace",
  description:
    "Organise creator assets, save references, and group resources into collections and projects with BVAULT.",
  applicationName: "BVAULT",
  metadataBase: new URL("https://bhxfii.github.io/BVault/"),
  openGraph: {
    title: "BVAULT — The Creator's Workspace",
    description: "A focused workspace for creative assets, collections and projects.",
    siteName: "BVAULT",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "BVAULT — The Creator's Workspace",
    description: "A focused workspace for creative assets, collections and projects.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0b0d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <WorkspaceProvider>
          <AppShell>{children}</AppShell>
        </WorkspaceProvider>
      </body>
    </html>
  );
}
