import Head from 'next/head'
import Hero from '../components/Hero'
import StoryHomeSection from '../components/StoryHomeSection'
import TransactionFlowSection from '../components/TransactionFlowSection'
import TransactionFeeSection from '../components/TransactionFeeSection'
import ArchitectureSection from '../components/ArchitectureSection'
import EcosystemSection from '../components/EcosystemSection'
import TrustBanner from '../components/TrustBanner'
import ProblemSection from '../components/ProblemSection'
import RetailCreditCrisisSection from '../components/RetailCreditCrisisSection'
import SolutionSection from '../components/SolutionSection'
import IndustriesSection from '../components/IndustriesSection'
import LenderFinancingSection from '../components/LenderFinancingSection'
import HowItWorksSection from '../components/HowItWorksSection'
import FeaturesSection from '../components/FeaturesSection'
import TrustIntelligenceSection from '../components/TrustIntelligenceSection'
import TrustScoreSection from '../components/TrustScoreSection'
import SecuritySection from '../components/SecuritySection'
import IntegrationsSection from '../components/IntegrationsSection'
import RoadmapSection from '../components/RoadmapSection'
import AboutSection from '../components/AboutSection'
import TeamSection from '../components/TeamSection'
import PilotCTASection from '../components/PilotCTASection'
import SurveysSection from '../components/SurveysSection'
import ContactSection from '../components/ContactSection'

export default function Home() {
  return (
    <>
      <Head>
        <title>PayAssure Kenya | M-Pesa Collections &amp; Supplier Settlements</title>
        <meta name="description" content="PayAssure helps Kenyan suppliers and dukas collect payments through M-Pesa Paybill, track transactions, and manage supplier settlements through a designated NCBA Trust arrangement. Join Pilot 1 in Kilifi." />
        <meta name="keywords" content="PayAssure, M-Pesa Paybill Kenya, supplier payments Kenya, duka payments Kenya, NCBA Trust, supplier settlements, Kilifi pilot, M-Pesa collections" />
        <meta name="author" content="PayAssure" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://payassure.co.ke/" />
        <meta property="og:title" content="PayAssure Kenya | M-Pesa Collections & Supplier Settlements" />
        <meta property="og:description" content="PayAssure helps Kenyan suppliers and dukas collect payments through M-Pesa Paybill and manage supplier settlements through NCBA Trust." />
        <meta property="og:image" content="https://payassure.co.ke/og-image.png" />
        <meta property="og:site_name" content="PayAssure" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://payassure.co.ke/" />
        <meta property="twitter:title" content="PayAssure Kenya | M-Pesa Collections & Supplier Settlements" />
        <meta property="twitter:description" content="PayAssure helps Kenyan suppliers and dukas collect payments through M-Pesa Paybill and manage supplier settlements through NCBA Trust." />
        <meta property="twitter:image" content="https://payassure.co.ke/twitter-image.png" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://payassure.co.ke/" />

        {/* Favicon */}
        <link rel="icon" type="image/png" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="shortcut icon" href="/favicon.ico" />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Additional SEO tags */}
        <meta name="theme-color" content="#000000" />
        <meta name="msapplication-TileColor" content="#000000" />

        {/* Rich JSON-LD: Organization, SoftwareApplication, WebSite, BreadcrumbList, FAQPage */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://payassure.co.ke/#organization",
              "name": "PayAssure",
              "url": "https://payassure.co.ke",
              "logo": "https://payassure.co.ke/logo.png",
              "description": "PayAssure is a technology provider helping Kenyan suppliers and dukas collect M-Pesa payments and settle through an NCBA Trust arrangement.",
              "foundingLocation": { "@type": "Place", "name": "Kenya" },
              "contactPoint": [{ "@type": "ContactPoint", "telephone": "+254748595539", "contactType": "Sales" }],
              "sameAs": ["https://www.linkedin.com/company/payassure"]
            },
            {
              "@type": "SoftwareApplication",
              "@id": "https://payassure.co.ke/#software",
              "name": "PayAssure",
              "applicationCategory": "BusinessApplication",
              "operatingSystem": "Web",
              "url": "https://payassure.co.ke",
              "offers": { "@type": "Offer", "price": "0", "priceCurrency": "KES" }
            },
            {
              "@type": "WebSite",
              "@id": "https://payassure.co.ke/#website",
              "url": "https://payassure.co.ke/",
              "name": "PayAssure",
              "publisher": { "@id": "https://payassure.co.ke/#organization" }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://payassure.co.ke/" }
              ]
            },
            {
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "Is PayAssure a bank?",
                  "acceptedAnswer": { "@type": "Answer", "text": "No. PayAssure is a technology provider. NCBA Bank holds the funds in Trust." }
                },
                {
                  "@type": "Question",
                  "name": "Does PayAssure hold my money?",
                  "acceptedAnswer": { "@type": "Answer", "text": "No. PayAssure has no withdrawal rights from the NCBA Trust Account. Funds move from the Paybill to the Trust, then to the supplier." }
                },
                {
                  "@type": "Question",
                  "name": "Who is PayAssure for?",
                  "acceptedAnswer": { "@type": "Answer", "text": "PayAssure is for suppliers and dukas in Kenya participating in Pilot 1." }
                }
              ]
            }
          ]
        }) }} />
      </Head>

      <div className="w-full min-h-screen bg-white text-slate-900">
        <div className="w-full space-y-14 sm:space-y-16 lg:space-y-20">
          <Hero />
          <div className="mx-auto w-full max-w-full space-y-14 px-4 sm:space-y-16 sm:px-6 lg:space-y-20 lg:px-10 xl:px-12">
            <StoryHomeSection />
            <TrustBanner />
            <RetailCreditCrisisSection />
            <ProblemSection />
            <SolutionSection />
            <IndustriesSection />
            <LenderFinancingSection />
            <HowItWorksSection />
            <TransactionFlowSection />
            <TransactionFeeSection />
            <EcosystemSection />
            {/* <ArchitectureSection /> */}
            <FeaturesSection />
            <TrustIntelligenceSection />
            <TrustScoreSection />
            <SecuritySection />
            {/* <IntegrationsSection />  */}
            <RoadmapSection />
            <AboutSection />
            <TeamSection />
            <PilotCTASection />
            <SurveysSection />
            <ContactSection />
          </div>
        </div>
      </div>
    </>
  )
}
