import { FiStar } from "react-icons/fi";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import SectionHeading from "../components/SectionHeading";
import { testimonials } from "../data/site";

export default function Testimonials() {
  return (
    <section data-theme-section="blush" className="section-pad relative overflow-hidden">
      <div className="luxury-container">
        <SectionHeading
          eyebrow="Love notes"
          title="Families remember the feeling."
          copy="From protection bracelets to milestone gifts, every piece is designed to arrive with warmth."
        />

        <div className="mt-12">
          <Swiper
            modules={[Autoplay, Pagination]}
            rewind
            speed={850}
            autoplay={{ delay: 3800, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 16 },
              820: { slidesPerView: 2, spaceBetween: 20 },
              1180: { slidesPerView: 3, spaceBetween: 24 },
            }}
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.name} className="pb-12">
                <article className="glass-panel h-full p-7">
                  <div className="mb-8 flex gap-1 text-[#c69039]">
                    {Array.from({ length: 5 }, (_, index) => (
                      <FiStar key={index} className="fill-current" />
                    ))}
                  </div>
                  <p className="font-heading text-3xl leading-tight text-[#2d2016]">
                    “{item.quote}”
                  </p>
                  <div className="mt-8 border-t border-[#b47a2a1f] pt-5">
                    <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#2d2016]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-sm text-[#6f5948]">{item.role}</p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
