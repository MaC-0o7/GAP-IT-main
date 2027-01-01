import type { Metadata } from "next";
import "./global-not-found.css";
import { GlobalNotFoundContent } from "@/components/GlobalNotFoundContent";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <GlobalNotFoundContent />
      </body>
    </html>
  );
}
