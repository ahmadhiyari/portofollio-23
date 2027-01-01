import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: {
    default: `${profile.arabic.name} — ${profile.arabic.role}`,
    template: `%s — ${profile.arabic.name}`,
  },
  description: profile.arabic.intro,
  authors: [{ name: profile.arabic.name }],
  creator: profile.arabic.name,
  openGraph: {
    type: "website",
    title: `${profile.arabic.name} — ${profile.arabic.role}`,
    description: profile.arabic.intro,
  },
};

// Applies the saved theme before the page paints to avoid a flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"){document.documentElement.classList.remove("dark")}else if(t==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})();`;
const languageScript = `(function(){try{if(localStorage.getItem("language")==="en"){document.documentElement.lang="en";document.documentElement.dir="ltr"}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className="dark h-full antialiased"
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: languageScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
