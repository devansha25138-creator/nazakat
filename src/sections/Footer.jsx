import { FiArrowRight, FiInstagram, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { collections, navLinks, whatsappLink } from "../data/site";

export default function Footer({ context }) {
  const openSection = (link) => {
    if (link.type === "path") context.navigate(link.value);
    if (link.type === "section") context.goSection(link.value);
  };

  return (
    <footer id="footer" data-theme-section="footer" className="relative overflow-hidden bg-[#241a14] text-[#fff8ef]">
      <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle at 20% 10%, rgba(231,189,112,.32), transparent 32%), radial-gradient(circle at 80% 70%, rgba(216,139,145,.18), transparent 28%)" }} />
      <div className="luxury-container-wide relative z-10 py-20">
        <div className="mb-14 grid gap-8 border border-[#f2c16c26] bg-white/[0.04] p-6 backdrop-blur-md lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#f2c16c]">
              Need Help?
            </p>
            <h2 className="mt-3 font-heading text-[clamp(2.6rem,6vw,6.6rem)] leading-[0.92]">
              Choosing a baby nazariya gift?
            </h2>
          </div>
          <div className="self-end">
            <p className="max-w-xl text-base leading-8 text-[#ead9c7]">
              Share the baby’s occasion, preferred charm, and wrist age. We will help curate a thoughtful premium bracelet.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="premium-button mt-7 border-[#f2c16c66] text-[#fff8ef]"
            >
              <FaWhatsapp /> Need Help? WhatsApp Us
            </a>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <h3 className="font-heading gold-text text-5xl tracking-[0.18em]">NAZAKAT</h3>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#ead9c7]">
              Premium baby nazariya bracelets, protection jewellery, and emotional gifting pieces handcrafted for little wrists.
            </p>
            <div className="mt-6 flex gap-3">
              <a className="icon-button border-[#f2c16c33] text-[#fff8ef]" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <FiInstagram />
              </a>
              <a className="icon-button border-[#f2c16c33] text-[#fff8ef]" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#f2c16c]">
              Quick Links
            </h4>
            <div className="grid gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  className="text-left text-sm text-[#ead9c7] transition hover:text-[#f2c16c]"
                  onClick={() => openSection(link)}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#f2c16c]">
              Collections
            </h4>
            <div className="grid gap-3">
              {collections.slice(0, 6).map((collection) => (
                <button
                  key={collection.slug}
                  type="button"
                  className="text-left text-sm text-[#ead9c7] transition hover:text-[#f2c16c]"
                  onClick={() => context.navigate(`/collection/${collection.slug}`)}
                >
                  {collection.title}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#f2c16c]">
              Contact
            </h4>
            <div className="grid gap-4 text-sm text-[#ead9c7]">
              <a href="tel:+917015815700" className="flex items-center gap-3 transition hover:text-[#f2c16c]">
                <FiPhone /> +91 70158 15700
              </a>
              <a href="mailto:care@nazakatbaby.com" className="flex items-center gap-3 transition hover:text-[#f2c16c]">
                <FiMail /> care@nazakatbaby.com
              </a>
              <span className="flex items-center gap-3">
                <FiMapPin /> India
              </span>
            </div>

            <form
              className="mt-7 flex border border-[#f2c16c33] bg-white/[0.06]"
              onSubmit={(event) => {
                event.preventDefault();
                event.currentTarget.reset();
              }}
            >
              <input
                type="email"
                required
                placeholder="Email for soft launches"
                className="min-w-0 flex-1 bg-transparent px-4 py-4 text-sm text-white outline-none placeholder:text-[#dcc6af]"
              />
              <button type="submit" className="grid w-14 place-items-center text-[#f2c16c]" aria-label="Subscribe">
                <FiArrowRight />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#f2c16c22] pt-6 text-xs text-[#dcc6af] md:flex-row md:items-center md:justify-between">
          <p>© 2026 NAZAKAT. Premium baby jewellery only.</p>
          <div className="flex flex-wrap gap-4">
            {["Privacy Policy", "Shipping", "Returns", "Terms"].map((item) => (
              <button key={item} type="button" onClick={() => context.goSection("footer")} className="transition hover:text-[#f2c16c]">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
