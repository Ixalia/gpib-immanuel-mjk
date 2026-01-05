import { client } from "@/sanity/client";
import { LANDING_PAGE_QUERY, EVENTS_QUERY, CALENDAR_EVENTS_QUERY } from "@/sanity/queries";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EventSection from "@/components/EventSection";
import WelcomeSection from "@/components/WelcomeSection";
import FeatureCards from "@/components/FeatureCards";
import Footer from "@/components/Footer";
import CalendarSection from "@/components/CalendarSection";

export default async function Home() {
  const [landingData, wartaData, calendarData] = await Promise.all([
    client.fetch(LANDING_PAGE_QUERY),
    client.fetch(EVENTS_QUERY),
    client.fetch(CALENDAR_EVENTS_QUERY)
  ]);

  // Jika tidak ada data pada sanity, fallback berikut ditampilkan
  const heroData = landingData?.heroSection;
  const welcomeData = landingData?.welcomeSection;
  const cardsData = landingData?.featuredCards || [
    { title: "ABOUT OUR CHURCH", description: "Click here to add your own text and edit me.", link: "/about" },
    { title: "TEENAGE MINISTRIES", description: "Click here to add your own text and edit me.", link: "/pelayanan" },
    { title: "SERVICES", description: "Click here to add your own text and edit me.", link: "/jadwal-ibadah" },
  ];

  const footerData = landingData?.footerCta;

  return (
    <main className="min-h-screen bg-white text-black font-sans">
      <Navbar />
      <Hero data={heroData} />
      <EventSection events={wartaData} />

      {/* Calendar Section */}
      <CalendarSection events={[...(calendarData?.events || []), ...(calendarData?.worships || [])]} />

      <WelcomeSection data={welcomeData} />
      <FeatureCards cards={cardsData} />
      <Footer data={footerData} />
    </main>
  );
}
