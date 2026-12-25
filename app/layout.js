import "./globals.css";

export const metadata = {
  title: "Coastal Haven Guesthouse | A quieter kind of coastal escape",
  description:
    "Discover a slower side of Puducherry at Coastal Haven Guesthouse, a fictional boutique stay imagined for thoughtful travellers and quieter days by the sea.",
  openGraph: {
    title: "Coastal Haven Guesthouse",
    description: "A quieter kind of coastal escape. A fictional hospitality concept by PondyByte.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f3eb",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
