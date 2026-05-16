import { FiInstagram } from "react-icons/fi";
import ProductImage from "../components/ProductImage";
import SectionHeading from "../components/SectionHeading";
import { products } from "../data/products";
import { socialGallery } from "../data/site";

export default function SocialGallery() {
  return (
    <section data-theme-section="ivory" className="section-pad relative">
      <div className="luxury-container-wide">
        <SectionHeading
          eyebrow="Editorial moments"
          title="A softer, sweeter luxury feed."
          copy="Baby jewellery stories styled with warm light, delicate gold, black nazariya beads, and pastel emotion."
        />

        <div className="mt-12 grid auto-rows-[240px] gap-4 md:grid-cols-4 md:auto-rows-[280px]">
          {socialGallery.map((item, index) => (
            <a
              key={item.title}
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className={`group product-card relative overflow-hidden ${
                index === 0 || index === 3 ? "md:col-span-2 md:row-span-2" : ""
              }`}
              aria-label={`Open Instagram post for ${item.title}`}
            >
              <ProductImage
                product={products[index % products.length]}
                src={products[index % products.length]?.image}
                visual={item.visual}
                alt={item.title}
                className="h-full"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#2d2016]/44 via-transparent to-transparent p-5 opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="flex items-center gap-3 text-white">
                  <FiInstagram />
                  <span className="text-xs font-bold uppercase tracking-[0.16em]">
                    {item.title}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
