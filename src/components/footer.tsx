import { profileData } from "../../constant";

const Footer = () => (
  <footer className="border-t border-line py-4">
    <div className="wrap text-muted">
      © {String(profileData.year)} {profileData.hero.name}
    </div>
  </footer>
);

export default Footer;
