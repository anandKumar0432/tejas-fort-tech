import "./globals.css";
import { contact } from "@/lib/data";

const siteUrl = "https://tejasforttech.in";
const description =
  "Tejas Fort Tech provides AI and robotics training and lab setup for schools, custom websites, ERP and mobile apps for businesses, and industry training for students in Nalanda, Bihar.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tejas Fort Tech | AI, Robotics & Software in Bihar",
    template: "%s | Tejas Fort Tech",
  },
  description,
  applicationName: "Tejas Fort Tech",
  keywords: [
    "AI and robotics training for schools",
    "robotics lab setup",
    "school ERP software",
    "custom website and app development",
    "industry training for BCA, B.Tech and Polytechnic students",
    "technology services in Nalanda Bihar",
  ],
  authors: [{ name: "Tejas Fort Tech" }],
  creator: "Tejas Fort Tech",
  publisher: "Tejas Fort Tech",
  category: "Technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Tejas Fort Tech",
    title: "Tejas Fort Tech | AI, Robotics & Software in Bihar",
    description,
    images: [{ url: "/logo.png", alt: "Tejas Fort Tech logo" }],
  },
  twitter: {
    card: "summary",
    title: "Tejas Fort Tech | AI, Robotics & Software in Bihar",
    description,
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/logo.png",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Tejas Fort Tech",
  url: siteUrl,
  image: `${siteUrl}/logo.png`,
  description,
  telephone: contact.phones[0],
  email: contact.info,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nalanda",
    addressRegion: "Bihar",
    postalCode: "805105",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Nalanda, Bihar, India",
  },
  knowsAbout: [
    "AI and robotics education",
    "Robotics lab setup",
    "School management software",
    "Website and mobile app development",
    "Industry training",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
