import Hero from "../components/sections/Hero/Hero";
import StatsBar from "../components/sections/StatsBar/StatsBar";
import AnnouncementBar from "../components/sections/AnnouncementBar/AnnouncementBar";
import CoursesSection from "../components/sections/Courses/CoursesSection";
import PlacementsSection from "../components/sections/Placements/PlacementsSection";
import PlacementAchievers from "../components/sections/Placements/PlacementAchievers";
import CampusSection from "../components/sections/Campus/CampusSection";
import AboutTrustSection from "../components/sections/AboutTrust/AboutTrustSection";
import CampusConnections from "../components/sections/Campus/CampusConnections";
import RecentBlogs from "../components/sections/RecentBlogs/RecentBlogs";

export default function Home() {
  return (
    <main>
      <Hero />
      <StatsBar />
      <AnnouncementBar />
      <CoursesSection />
      <PlacementsSection />
      <CampusSection />
      <AboutTrustSection />
      <PlacementAchievers />
      <CampusConnections />
      <RecentBlogs />
    </main>
  );
}
