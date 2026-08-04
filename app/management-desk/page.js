import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import styles from "./ManagementDesk.module.css";

export const metadata = {
  title: "Management Desk | Sri Muthukumaran Arts and Science College",
  description:
    "Read messages from the Founder Chairperson, Managing Trustee, Chairperson, Trustee, Correspondent, Managing Director, and Principal of Sri Muthukumaran Arts and Science College.",
};

export default function ManagementDeskPage() {
  return (
    <main className="text-slate-800 bg-white min-h-screen">

      {/* ══ HERO ══ full-bleed campus image */}
      <section className={styles.hero}>
        <Image
          src="/images/campus/our-campus.jpg"
          alt="Sri Muthukumaran Arts and Science College Campus"
          fill priority sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 30%" }}
        />
        <div className={styles.heroOverlay} />
        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-10 py-10 flex flex-col justify-between h-full box-border">
          <div className="flex justify-start w-full mb-7">
            <Breadcrumbs items={[
              { label: "Home", href: "/" },
              { label: "About Us" },
              { label: "Management Desk" }
            ]} />
          </div>
          <div className="w-full pb-16">
            <p className="text-[#f6d12e] text-xs font-extrabold tracking-widest uppercase mb-4 block" style={{ fontFamily: "var(--font-ui)" }}>
              Governance &amp; Leadership
            </p>
            <h1 className={`text-white text-5xl md:text-7xl font-bold mb-5 tracking-tight ${styles.collegiateText}`}>
              Management Desk
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-[520px] leading-relaxed mb-12">
              Guided by a vision of transformation through education and character building for generations to come.
            </p>
          </div>
        </div>
      </section>

      {/* ══ FOUNDERS SECTION ══ */}
      <section className="bg-white py-24 border-b border-slate-100">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-4" style={{ fontFamily: "var(--font-ui)" }}>
              The Pioneers
            </span>
            <h2 className={`text-[#001c45] text-3xl md:text-4xl font-bold tracking-tight ${styles.collegiateText}`}>
              Our Founders
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Founder Chairperson */}
            <div className={`relative ${styles.deskCard}`}>
              <span className={styles.quoteDecoration}>&ldquo;</span>
              <div className="flex items-center gap-5 mb-8">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#f6d12e] flex-shrink-0">
                  <Image
                    src="/images/about/founderChairperson.jpg"
                    alt="Tmt. D. Meenakshi Ammal"
                    fill
                    sizes="80px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div>
                  <h3 className={`text-white text-xl font-bold ${styles.collegiateText}`}>Tmt. D. Meenakshi Ammal</h3>
                  <p className="text-[#f6d12e] text-xs font-bold uppercase tracking-wider mt-1">Founder Chairperson</p>
                </div>
              </div>
              <div className="text-white/80 text-sm leading-relaxed space-y-4">
                <p className="font-semibold text-white">
                  Dear Students, Parents, and Esteemed Members of the Sri Muthukumaran Arts and Science College Community,
                </p>
                <p>
                  I am honored to welcome you to our esteemed institution, where we are dedicated to upholding the philosophy of Swamy Vivekananda. We firmly believe that education serves as the manifestation of the inherent perfection within each individual. With this belief at our core, we have embraced the motto <strong className="text-white">"Transformation through Education."</strong>
                </p>
                <p>
                  At Sri Muthukumaran Arts and Science College, we strive to provide a transformative educational experience. Our focus lies in cultivating a harmonious blend of cutting-edge infrastructure and a team of dedicated and competent educators. Through our engineering and management programs, we aim to instill in our students a sense of creativity and social responsibility.
                </p>
                <p>
                  We assure each and every one of you who chooses to embark on this educational journey with us that you will undergo a profound transformation. Our goal is to nurture individuals who not only excel academically but also emerge as wholesome assets to society.
                </p>
                <p>
                  Together, let us embark on this journey of growth, exploration, and transformation, as we work towards building a brighter future for ourselves and for the world.
                </p>
              </div>
            </div>

            {/* Founder Managing Trustee */}
            <div className={`relative ${styles.deskCard}`}>
              <span className={styles.quoteDecoration}>&ldquo;</span>
              <div className="flex items-center gap-5 mb-8">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#f6d12e] flex-shrink-0">
                  <Image
                    src="/images/about/foundermanagingTrustee.jpg"
                    alt="Former Thiru A.N. Radhakrishnan"
                    fill
                    sizes="80px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div>
                  <h3 className={`text-white text-xl font-bold ${styles.collegiateText}`}>Thiru A.N Radhakrishnan <span className="text-sm font-sans font-normal text-white/60">M.A.,D.Com</span></h3>
                  <p className="text-[#f6d12e] text-xs font-bold uppercase tracking-wider mt-1">Founder Managing Trustee</p>
                </div>
              </div>
              <div className="text-white/80 text-sm leading-relaxed space-y-4">
                <p className="font-semibold text-white">
                  Dear Students, Parents, and Esteemed Members of the Sri Muthukumaran Arts and Science College Community,
                </p>
                <p>
                  It is with great pleasure that I extend a warm welcome to each and every one of you to our esteemed institution, which we proudly refer to as the temple of education.
                </p>
                <p>
                  At Sri Muthukumaran Arts and Science College, we have meticulously crafted an educational ecosystem that is designed to nurture and challenge the innovative and creative minds of today's millennium students. In alignment with the visionary ideals of the late <strong className="text-white">Dr. A.P.J. Abdul Kalam</strong>, we believe in providing education as an endless journey filled with knowledge and enlightenment.
                </p>
                <div className="bg-white/10 border-l-4 border-l-[#f6d12e] p-4 my-6 rounded-r-xl">
                  <p className="italic text-white/90 font-serif text-xs">
                    "When learning is purposeful, creativity blossoms. When creativity blossoms, thinking emanates. When thinking emanates, knowledge is fully lit. When knowledge is lit, economy flourishes."
                  </p>
                  <cite className="block text-[10px] font-bold text-[#f6d12e] mt-2 uppercase tracking-wide">— Dr. A.P.J. Abdul Kalam</cite>
                </div>
                <p>
                  These words resonate deeply with our educational philosophy at Sri Muthukumaran Arts and Science College. We are committed to providing education that is intricately intertwined with creativity, critical thinking, knowledge, and prosperity.
                </p>
                <p>
                  I invite you to join us on this enriching journey of learning and discovery. Together, let us strive to create a brighter future for ourselves and for generations to come.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ LEADERSHIP SECTION ══ */}
      <section className="bg-white py-24 border-b border-slate-100">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-[#001c45] text-[10px] font-extrabold tracking-widest uppercase bg-[#001c45]/5 px-3.5 py-1.5 rounded-full mb-4" style={{ fontFamily: "var(--font-ui)" }}>
              Management
            </span>
            <h2 className={`text-[#001c45] text-3xl md:text-4xl font-bold tracking-tight ${styles.collegiateText}`}>
              Board of Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Chairperson */}
            <div className={`relative ${styles.deskCard}`}>
              <span className={styles.quoteDecoration}>&ldquo;</span>
              <div className="flex items-center gap-5 mb-8">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#f6d12e] flex-shrink-0">
                  <Image
                    src="/images/about/chairperson.jpg"
                    alt="Mrs. Gomathi Radhakrishnan"
                    fill
                    sizes="80px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div>
                  <h3 className={`text-white text-xl font-bold ${styles.collegiateText}`}>Mrs. Gomathi Radhakrishnan</h3>
                  <p className="text-[#f6d12e] text-xs font-bold uppercase tracking-wider mt-1">Chairperson</p>
                </div>
              </div>
              <div className="text-white/80 text-sm leading-relaxed space-y-4">
                <p className="font-semibold text-white">
                  Dear Students, Parents and Esteemed Members of the Sri Muthukumaran Arts and Science College Community, it is with great honour that I extend a warm welcome to each of you.
                </p>
                <p>
                  As we embark on this journey together, I am filled with excitement for the opportunities that lie ahead. Our institution is dedicated to fostering growth, knowledge, and innovation, and I am confident that each of you will contribute greatly to our community. Together, we will strive for excellence and make a positive impact on the world around us.
                </p>
                <p>
                  As we continue on this path of growth and discovery, I am inspired by the passion and dedication that each of you brings to our community. Together, we will push boundaries, challenge norms, and create a lasting legacy of excellence. Let us embrace the challenges that come our way with courage and determination, knowing that we have the power to make a difference in the world. I look forward to the incredible achievements we will accomplish together.
                </p>
              </div>
            </div>

            {/* Trustee */}
            <div className={`relative ${styles.deskCard}`}>
              <span className={styles.quoteDecoration}>&ldquo;</span>
              <div className="flex items-center gap-5 mb-8">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#f6d12e] flex-shrink-0">
                  <Image
                    src="/images/about/trustee.png"
                    alt="Dr. R. Premalatha Kanikannan"
                    fill
                    sizes="80px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div>
                  <h3 className={`text-white text-xl font-bold ${styles.collegiateText}`}>Dr. R. Premalatha Kanikannan</h3>
                  <p className="text-[#f6d12e] text-xs font-bold uppercase tracking-wider mt-1">Trustee</p>
                </div>
              </div>
              <div className="text-white/80 text-sm leading-relaxed space-y-4">
                <p>
                  It is with great pride and honor that I welcome you to Sri Muthukumaran Arts and Science College, an institution committed to fostering excellence in education. As a Trustee, I am deeply dedicated to ensuring that our College remains a center for quality learning and holistic development.
                </p>
                <p>
                  Our aim is not only to impart academic knowledge but also to nurture the values of integrity, discipline, and empathy in our students. We believe that each child is unique, and it is our responsibility to guide them in realizing their full potential.
                </p>
                <p>
                  With a strong focus on both curricular and co-curricular activities, Sri Muthukumaran Arts and Science College strives to provide a balanced approach to education, equipping students with the necessary skills to face the challenges of the future. Our dedicated team of educators, staff, and management work collaboratively to create a safe and enriching environment where every student can thrive.
                </p>
                <p>
                  We are constantly evolving, integrating innovative teaching methods and state-of-the-art facilities to offer an outstanding educational experience. I invite all parents, guardians, and well-wishers to join hands with us in this journey of learning, growth, and success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ DIRECTORS & CORRESPONDENTS ══ */}
      <section className="bg-white py-24 border-b border-slate-100">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Correspondent */}
            <div className={`relative ${styles.deskCard}`}>
              <span className={styles.quoteDecoration}>&ldquo;</span>
              <div className="flex items-center gap-5 mb-8">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#f6d12e] flex-shrink-0">
                  <Image
                    src="/images/about/correspondent.png"
                    alt="Dr. K.P. Gautam Srinivas"
                    fill
                    sizes="80px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div>
                  <h3 className={`text-white text-xl font-bold ${styles.collegiateText}`}>Dr. K.P. Gautam Srinivas</h3>
                  <p className="text-[#f6d12e] text-xs font-bold uppercase tracking-wider mt-1">Correspondent</p>
                </div>
              </div>
              <div className="text-white/80 text-sm leading-relaxed space-y-4">
                <p>
                  Education is not just about imparting knowledge but also about inspiring curiosity, creativity, and a passion for learning.
                </p>
                <p>
                  At Sri Muthukumaran Arts and Science College, we focus on holistic development, ensuring that students excel not only in academics but also in co-curricular and life skills. Our college provides a nurturing environment where students grow with confidence and a sense of responsibility.
                </p>
                <p>
                  With a team of dedicated educators and a strong vision, we aim to create a generation of critical thinkers and problem solvers who will contribute meaningfully to society.
                </p>
              </div>
            </div>

            {/* Managing Director */}
            <div className={`relative ${styles.deskCard}`}>
              <span className={styles.quoteDecoration}>&ldquo;</span>
              <div className="flex items-center gap-5 mb-8">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#f6d12e] flex-shrink-0">
                  <Image
                    src="/images/about/managingdirector.png"
                    alt="Dr. K.P. Arvind Srinivas"
                    fill
                    sizes="80px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div>
                  <h3 className={`text-white text-xl font-bold ${styles.collegiateText}`}>Dr. K.P. Arvind Srinivas</h3>
                  <p className="text-[#f6d12e] text-xs font-bold uppercase tracking-wider mt-1">Managing Director</p>
                </div>
              </div>
              <div className="text-white/80 text-sm leading-relaxed space-y-4">
                <p>
                  A college is a second home where students shape their personalities, gain knowledge, and develop essential life skills.
                </p>
                <p>
                  At Sri Muthukumaran Arts and Science College, we take pride in providing a balanced education that emphasizes academics, values, discipline, and extracurricular activities. Our goal is to equip students with the confidence to take on challenges and the wisdom to make the right decisions.
                </p>
                <p>
                  We believe in fostering a learning environment where students thrive and prepare themselves for a successful future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PRINCIPAL'S MESSAGE ══ */}
      <section className="bg-white py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className={`relative ${styles.deskCard} max-w-4xl mx-auto`}>
            <span className={styles.quoteDecoration}>&ldquo;</span>
            <div className="flex items-center gap-5 mb-8">
              <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#f6d12e] flex-shrink-0">
                <Image
                  src="/images/about/principal.jpg"
                  alt="Dr. V. Shantha"
                  fill
                  sizes="80px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div>
                <h3 className={`text-white text-xl font-bold ${styles.collegiateText}`}>Dr. V. Shantha</h3>
                <p className="text-[#f6d12e] text-xs font-bold uppercase tracking-wider mt-1">Principal</p>
              </div>
            </div>
            <div className="text-white/80 text-sm leading-relaxed space-y-6">
              <p className="font-semibold text-white text-base">
                Welcome to Sri Muthukumaran Arts and Science College
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f6d12e] mt-2.5 flex-shrink-0" />
                  <span>Commitment to providing top-notch education and holistic development.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f6d12e] mt-2.5 flex-shrink-0" />
                  <span>Encouragement to students to explore their passions and develop critical thinking skills.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f6d12e] mt-2.5 flex-shrink-0" />
                  <span>Invitation to parents to support and involve themselves in their children's education.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
