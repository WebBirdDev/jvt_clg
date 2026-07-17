"use client";

import { Swiper, SwiperProps, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Mousewheel, Autoplay } from "swiper/modules";
import { Swiper as SwiperType } from "swiper";
import { motion } from "framer-motion";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { useRef } from "react";
import { HiOutlineAcademicCap } from "react-icons/hi2";
import { IoCheckmarkCircle } from "react-icons/io5";

import hero_img_1 from "@/app/assets/img/home/hero_img.png";
import hero_img_2 from "@/app/assets/img/home/hero_img_2.png";
import hero_img_3 from "@/app/assets/img/home/hero_img_3.png";
import Marquee from "./Marquee";

interface Slide {
  eyebrow: string;
  title: string;
  highlight: string;
  desc: string;
  img: StaticImageData;
}

const slides: Slide[] = [
  {
    eyebrow: "Study Abroad, Simplified",
    title: "Your Path to a",
    highlight: "Global Education",
    desc: "From choosing the right university to landing safely on campus — we guide international students through every step of the student visa journey.",
    img: hero_img_1,
  },
  {
    eyebrow: "Trusted Student Visa Experts",
    title: "Get Your Student Visa",
    highlight: "Approved, Not Rejected",
    desc: "Personalised documentation support, mock interviews, and application reviews from consultants who know exactly what visa officers look for.",
    img: hero_img_2,
  },
  {
    eyebrow: "End-to-End Support",
    title: "From Offer Letter to",
    highlight: "Departure Day",
    desc: "University applications, SOPs, financial documentation, and pre-departure briefings — all handled under one roof.",
    img: hero_img_3,
  },
];

const stats = [
  { label: "Visa Success Rate", value: "95%" },
  { label: "Students Placed", value: "1,200+" },
  { label: "Partner Universities", value: "80+" },
  { label: "Study Destinations", value: "10+" },
];

const trustPoints = [
  "Free initial consultation",
  "Licensed & experienced consultants",
  "Support in your language",
];

export default function Hero() {
  const swiperRef = useRef<SwiperType | null>(null);
  const handleMouseEnter = () => {
    if (window.innerWidth >= 1024 && swiperRef.current) {
      swiperRef.current.autoplay.stop();
    }
  };
  const handleMouseLeave = () => {
    if (window.innerWidth >= 1024 && swiperRef.current) {
      swiperRef.current.autoplay.start();
    }
  };
  return (
    <section
      className="w-full h-screen overflow-hidden bg-cover bg-center hero relative py-5 px-5 flex flex-col"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Marquee />

      <Swiper
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        modules={[Navigation, Pagination, Mousewheel, Autoplay]}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        breakpoints={
          {
            0: {
              direction: "horizontal",
              mousewheel: false,
              pagination: false,
            },
            1024: {
              direction: "vertical",
              mousewheel: {
                forceToAxis: true,
              },
              pagination: {
                clickable: true,
              },
            },
          } as SwiperProps["breakpoints"]
        }
        className="w-[90%] mx-auto flex-1 min-h-0"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <motion.div
              initial={{ y: 200, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className={`h-full flex flex-col-reverse lg:px-20 px-5 lg:py-5 py-6 lg:justify-between justify-center lg:items-center items-center gap-6 lg:gap-0 overflow-hidden
              ${index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"}`}
            >
              {/* Text Section */}
              <div className="text-overlay flex flex-col gap-3 lg:gap-4 lg:items-start items-center lg:w-1/2 w-full">
                <span className="flex items-center gap-2 text-sm lg:text-base font-semibold uppercase tracking-wide text-primary bg-white/90 px-4 py-1.5 rounded-full">
                  <HiOutlineAcademicCap className="text-lg" />
                  {slide.eyebrow}
                </span>

                <h1 className="font-medium lg:text-4xl text-xl lg:leading-14 lg:text-left text-center">
                  {slide.title} <br />
                  <span className="font-bold">{slide.highlight}</span>
                </h1>

                <p className="lg:text-lg text-sm w-full lg:text-left text-center">
                  {slide.desc}
                </p>

                <div className="flex flex-wrap gap-4 lg:justify-start justify-center">
                  <Link href="/student_hub">
                    <button className="system-btn">
                      Start Your Application
                    </button>
                  </Link>
                  <button className="border border-primary rounded-full px-5 py-2.5 hover:bg-white hover:text-primary hover:border-whitey hover:shadow-2xl transition-all duration-300">
                    <Link href="/contact">Book Free Consultation</Link>
                  </button>
                </div>

                {/* Trust points */}
                <ul className="hidden lg:flex flex-wrap gap-x-6 gap-y-2 mt-2">
                  {trustPoints.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-sm">
                      <IoCheckmarkCircle className="text-lg shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Image Section */}
              <div className="relative lg:w-1/2 w-full flex justify-center items-center lg:h-full max-h-55 lg:max-h-105">
                <motion.img
                  src={slide.img.src}
                  alt={`${slide.title} ${slide.highlight}`}
                  className="max-h-50 lg:max-h-100 w-auto object-contain"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Stats bar */}
      <div className="relative z-10 w-[90%] mx-auto shrink-0 pb-2 lg:pb-0">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6 bg-white/90 backdrop-blur rounded-2xl px-4 py-3 lg:px-8 lg:py-4 shadow-lg">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-lg lg:text-2xl font-bold text-primary">
                {stat.value}
              </p>
              <p className="text-[10px] lg:text-xs text-gray-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
