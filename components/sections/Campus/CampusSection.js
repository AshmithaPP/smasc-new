import CampusCard from "./CampusCard";
import "./CampusSection.css";

const campusCardsData = [
  {
    id: "hero",
    title: "Our Campus",
    image: "/images/campus/our-campus.jpg",
    isHero: true,
    eyebrow: "Campus Life",
    description: "Modern classrooms and smart classes, a well-stocked library, dedicated physics and computer labs, sports facilities, hostel and transport — everything a student needs to thrive, all on one campus.",
    buttonText: "Explore Campus",
    buttonLink: "/contact-us",
  },
  {
    id: "classrooms",
    title: "Modern Classrooms",
    image: "/images/campus/classrooms.jpg",
    iconName: "School",
  },
  {
    id: "smart-classes",
    title: "Smart Classes",
    image: "/images/campus/smart-classes.jpg",
    iconName: "Tv",
  },
  {
    id: "library",
    title: "Library",
    image: "/images/campus/library.jpg",
    iconName: "BookOpen",
  },
  {
    id: "physics-lab",
    title: "Physics Lab",
    image: "/images/campus/physics-lab.jpg",
    iconName: "FlaskConical",
  },
  {
    id: "computer-lab",
    title: "Computer Lab",
    image: "/images/campus/computer-lab.jpg",
    iconName: "Laptop",
  },
  {
    id: "sports",
    title: "Sports",
    image: "/images/campus/sports.jpg",
    iconName: "Trophy",
  },
  {
    id: "hostel",
    title: "Hostel",
    image: "/images/campus/our-campus.jpg",
    iconName: "Building",
  },
  {
    id: "transport",
    title: "Transport",
    image: "/images/campus/transport.jpg",
    iconName: "Bus",
  },
];

export default function CampusSection() {
  return (
    <section id="campus" className="campus-section">
      <div className="campus-container">
        {/* Bento Grid */}
        <div className="campus-bento">
          {campusCardsData.map((card) => (
            <CampusCard
              key={card.id}
              title={card.title}
              image={card.image}
              isHero={card.isHero}
              iconName={card.iconName}
              eyebrow={card.eyebrow}
              description={card.description}
              buttonText={card.buttonText}
              buttonLink={card.buttonLink}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
