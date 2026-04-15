import "./globals.css";
import PWAInit from "@/components/PWAInit";

export const metadata = {
  title: "RC·Briefing — by Rodrigo Coelho",
  description:
    "Curadoria de inteligência de mercado e pesquisa científica de ponta. Finanças, fundos, IA e as melhores universidades do mundo.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "RC·Briefing",
  },
  icons: {
    icon: "/favicon.png",
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)",  color: "#0f0f0f" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Tema persistido — previne flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(!t)t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';if(t==='dark')document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
        {/* iOS standalone: esconde barra de status */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="RC·Briefing" />
        {/* Splash color para Android */}
        <meta name="msapplication-TileColor" content="#c8102e" />
      </head>
      <body>
        <PWAInit />
        {children}
      </body>
    </html>
  );
}
