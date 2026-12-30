import Script from "next/script";

const id = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID;

/** Counts visits with Google Analytics 4. Renders nothing until its ID is set (see .env.example). */
export function GoogleAnalytics() {
  if (!id) return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`}
      />
      <Script id="google-analytics">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(id)});`}
      </Script>
    </>
  );
}
