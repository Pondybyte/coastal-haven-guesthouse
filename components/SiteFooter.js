import BrandMark from "./BrandMark";
import Icon from "./Icon";

const footerLinks = [
  ["The stay", "#stay"],
  ["Experiences", "#experiences"],
  ["Gallery", "#gallery"],
  ["Our story", "#about"],
  ["Get in touch", "#contact"],
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <BrandMark light footer />
          <p>A quieter kind of coastal escape.<br />Thoughtfully imagined in Puducherry.</p>
          <span className="demo-badge">Fictional portfolio concept</span>
        </div>
        <div className="site-footer__links">
          <span className="footer-heading">Find your way</span>
          {footerLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </div>
        <div className="site-footer__contact">
          <span className="footer-heading">A note, perhaps?</span>
          <a href="#contact">Use the enquiry form <Icon name="arrow" size={14} /></a>
          <span>Guesthouse contact details are placeholders for this demonstration.</span>
          <div className="site-footer__social">
            <a href="#contact" aria-label="Instagram placeholder link">Instagram <Icon name="external" size={12} /></a>
            <a href="#contact" aria-label="Pinterest placeholder link">Pinterest <Icon name="external" size={12} /></a>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Coastal Haven Guesthouse · Concept project</span>
        <a href="#" aria-label="PondyByte studio website placeholder">Website crafted by <strong>PondyByte</strong><span className="footer-tagline">Build Smarter. Grow Faster.</span></a>
        <a className="back-to-top" href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
