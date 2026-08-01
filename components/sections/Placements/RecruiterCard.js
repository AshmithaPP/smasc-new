/**
 * RecruiterCard — Reusable component for displaying recruiter logos.
 *
 * It renders high-fidelity CSS representations of well-known company logos (matching design3)
 * or falls back to an image tag if a webp/image logo is provided.
 *
 * Props:
 *   - recruiter: { id, name, type, logo }
 */
export default function RecruiterCard({ recruiter }) {
  const renderLogo = () => {
    switch (recruiter.type) {
      case "qspiders":
        return (
          <div className="logo-text-qspiders">
            <span className="qspiders-red">QSpiders</span>
            <span className="jspiders-dark">JSpiders</span>
          </div>
        );
      case "hexaware":
        return (
          <div className="logo-text-hexaware">
            <div className="hexaware-box">
              H
            </div>
            <div className="hexaware-text">
              <span className="hexaware-bold">Hexaware</span>
              <span className="hexaware-sub">TECHNOLOGIES</span>
            </div>
          </div>
        );
      case "calibehr":
        return (
          <div className="logo-text-calibehr">
            <span className="calibehr-bold">calibehr</span>
            <span className="calibehr-sub">
              PEOPLE • PROCESS • TECHNOLOGY
            </span>
          </div>
        );
      case "narayan":
        return (
          <div className="logo-text-narayan">
            <div className="narayan-circle">
              <div className="narayan-dot"></div>
            </div>
            <div className="narayan-text">
              <span className="narayan-bold">Narayan</span>
              <span className="narayan-bold-sub">Bhargava</span>
              <span className="narayan-group">Group</span>
            </div>
          </div>
        );
      case "sutherland":
        return (
          <div className="logo-text-sutherland">
            <div className="sutherland-diamond"></div>
            <span className="sutherland-bold">SUTHERLAND</span>
          </div>
        );
      case "thryve":
        return (
          <div className="logo-text-thryve">
            <span className="thryve-symbol">❖</span>
            <span className="thryve-bold">
              thryve
              <span className="thryve-sub">DIGITAL</span>
            </span>
          </div>
        );
      case "schneider":
        return (
          <div className="logo-text-schneider">
            <span className="schneider-green">Schneider</span>
            <span className="schneider-dark">Electric</span>
          </div>
        );
      case "capgemini":
        return (
          <div className="logo-text-capgemini">
            <span className="capgemini-blue">Capgemini</span>
            <span className="capgemini-spade">♠</span>
          </div>
        );
      case "piramal":
        return (
          <div className="logo-text-piramal">
            <div className="piramal-circle"></div>
            <div className="piramal-text">
              <span className="piramal-bold">Piramal</span>
              <span className="piramal-sub">Finance</span>
            </div>
          </div>
        );
      case "sureti":
        return (
          <div className="logo-text-sureti">
            <span className="sureti-red">SURETI</span>
            <span className="sureti-dark">INSURANCE</span>
          </div>
        );
      case "omega":
        return (
          <div className="logo-text-omega">
            <div className="omega-circle">
              Ω
            </div>
            <span className="omega-bold">Omega</span>
          </div>
        );
      case "elite":
        return (
          <div className="logo-text-elite">
            <span className="elite-teal">ELITE</span>
            <span className="elite-dark">ESTATE</span>
          </div>
        );
      default:
        // Support custom image logo if specified
        if (recruiter.logo) {
          return (
            <div className="relative w-full h-full flex items-center justify-center p-2">
              <img
                src={recruiter.logo}
                alt={recruiter.name}
                className="max-h-full max-w-full object-contain"
                loading="lazy"
              />
            </div>
          );
        }
        return <span className="font-bold text-slate-800">{recruiter.name}</span>;
    }
  };

  return (
    <div className="logo-card">
      {renderLogo()}
    </div>
  );
}
