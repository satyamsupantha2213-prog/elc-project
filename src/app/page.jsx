"use client";

import React from "react";
import Link from "next/link";

const courses = [
  {
    title: "HSC 2027",
    subtitle: "(2nd Year)",
    subjects: "ICT",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
    color: "bg-[#0865b5]",
  },
  {
    title: "HSC 2028",
    subtitle: "(1st Year)",
    subjects: "ICT",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
    color: "bg-[#51258b]",
  },
  {
    title: "Final Model Test - 2027",
    subtitle: "",
    subjects: "ICT",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>,
    color: "bg-[#08785c]",
  },
];

const students = [
  "student1.jpg",
  "student2.jpg",
  "student3.jpg",
];

export default function Home() {
  return (
    <main className="w-full bg-white text-[#10264b] overflow-hidden">

      {/* 1. HERO ADVERTISEMENT */}
      <section className="relative min-h-[350px] md:min-h-[430px] bg-[#092d68] text-white overflow-hidden">

        <img
          src="/banner-students.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#06265b] via-[#082e69]/90 to-[#082e69]/65" />

        <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-16">

          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">

            {/* Left Advertisement */}
            <div>

              <span className="inline-block bg-yellow-400 text-black font-extrabold px-4 py-1.5 rounded-md text-lg">
                HSC 2027
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05] mt-4">
                Final Preparation
                <br />
                <span className="text-yellow-400">
                  Batch
                </span>
              </h1>

              <p className="mt-3 text-base md:text-lg text-blue-100">
                Get ahead with the best guidance!
              </p>

              <div className="mt-4 space-y-1 text-sm md:text-base">

                <p>
                  <span className="text-yellow-400 mr-2">✓</span>
                  Expert Faculty
                </p>

                <p>
                  <span className="text-yellow-400 mr-2">✓</span>
                  Focused Preparation
                </p>

                <p>
                  <span className="text-yellow-400 mr-2">✓</span>
                  Regular Examinations
                </p>

              </div>

              <Link
                href="/progress"
                className="inline-block mt-5 bg-yellow-400 text-[#10264b] px-7 py-2 rounded-full font-bold text-sm hover:bg-yellow-300 transition"
              >
                Enroll Now →
              </Link>

            </div>

            {/* Right Bengali Slogan */}
            <div className="hidden md:flex justify-center items-center">

              <div className="text-center rotate-[-5deg]">

                <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight text-white">
                  সফলতার
                  <br />
                  জন্য সঠিক
                  <br />
                  <span className="text-yellow-400">
                    পথচলা
                  </span>
                </h2>

                <div className="w-40 h-1.5 bg-yellow-400 rounded-full mx-auto mt-5 rotate-[-12deg]" />

              </div>

            </div>

          </div>

          {/* Slider Indicators */}
          <div className="flex justify-center gap-2 mt-9">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span className="w-2 h-2 rounded-full bg-white/50" />
            <span className="w-2 h-2 rounded-full bg-white/50" />
          </div>

        </div>
      </section>


      {/* 2. OUR COURSES */}
      <section className="max-w-7xl mx-auto px-5 py-7 md:py-9">

        <div className="text-center mb-6">

          <h2 className="text-2xl font-extrabold">
            Our Courses
          </h2>

          <p className="text-gray-600 text-sm mt-1">
            Build a strong foundation for a brighter future
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">

          {courses.map((course, index) => (

            <div
              key={index}
              className={`${course.color} rounded-xl text-white text-center px-4 py-5 md:py-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition duration-300`}
            >

              <div className="text-3xl mb-2">
                {course.icon}
              </div>

              <h3 className="text-xl font-extrabold">
                {course.title}
              </h3>

              {course.subtitle && (
                <p className="text-sm font-semibold">
                  {course.subtitle}
                </p>
              )}

              <p className="text-xs mt-3 text-white/90">
                {course.subjects}
              </p>

              <Link
                href="/progress"
                className="inline-block mt-4 bg-yellow-400 text-[#10264b] px-6 py-2 rounded-full text-xs font-extrabold hover:bg-yellow-300 transition"
              >
                Enroll Now →
              </Link>

            </div>

          ))}

        </div>

      </section>


      {/* 3. ABOUT ELC */}
      <section className="bg-[#f7f9fc] py-9 md:py-12">

        <div className="max-w-7xl mx-auto px-5">

          <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.4fr] gap-7 md:gap-10 items-center">

            {/* About Text */}
            <div>

              <h2 className="text-2xl md:text-3xl font-extrabold leading-tight">
                About ELC
                <br />
                Learn. Prepare. Excel.
              </h2>

              <p className="text-sm text-gray-700 leading-relaxed mt-4">
                Equation Learning Center is committed to providing
                high-quality coaching with experienced faculty,
                modern teaching methods and a supportive learning
                environment.
              </p>

              <Link
                href="/About-Us"
                className="inline-block mt-4 bg-yellow-400 text-[#10264b] px-6 py-2 rounded-full text-xs font-bold hover:bg-yellow-300 transition"
              >
                Know More →
              </Link>

            </div>

            {/* Classroom Image */}
            <div className="relative">

              <div className="absolute -left-2 -top-2 bottom-[-5px] w-8 bg-yellow-400 rounded-l-xl" />

              <img
                src="/classpic.png"
                alt="ELC Classroom"
                className="relative w-full h-[220px] md:h-[250px] object-cover rounded-xl"
              />

            </div>

          </div>

        </div>

      </section>


      {/* 4. STUDENT ACHIEVEMENTS */}
      <section className="bg-[#082d68] py-8 md:py-10 text-white">

        <div className="max-w-7xl mx-auto px-5">

          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-8 items-center">

            {/* Trophy and Heading */}
            <div className="flex flex-col sm:flex-row md:flex-col items-center justify-center gap-5 text-center md:text-left">

              <div className="text-7xl">
                🏆
              </div>

              <div>

                <p className="text-sm font-semibold text-blue-200">
                  Our Students' Success
                </p>

                <h2 className="text-3xl font-extrabold">
                  Our <span className="text-yellow-400">Pride</span>
                </h2>



              </div>

            </div>

            {/* Student Pictures */}
            <div className="grid grid-cols-3 gap-3 md:gap-5">

              {students.map((image, index) => (

                <div key={index} className="text-center">

                  <div className="bg-white p-1 rounded-md">

                    <img
                      src={`/${image}`}
                      alt={`ELC Student ${index + 1}`}
                      className="w-full h-28 sm:h-36 md:h-40 object-cover rounded"
                    />

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* 5. FOOTER */}
      <footer className="bg-[#071f46] text-white pt-12 pb-6">

        <div className="max-w-7xl mx-auto px-5">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9 pb-10">

            {/* ELC BRAND */}
            <div>

              <Link href="/" className="flex items-center gap-3">

                <img
                  src="/elc.png"
                  alt="ELC Logo"
                  className="w-14 h-14 object-contain"
                />

                <div>
                  <h2 className="text-xl font-extrabold">
                    Equation Learning Center
                  </h2>

                  <p className="text-xs text-blue-200">
                    Empowering Excellence
                  </p>
                </div>

              </Link>

              <p className="text-sm text-blue-200 leading-relaxed mt-5">
                Building strong foundations through quality education,
                dedicated mentorship and the right guidance.
              </p>

            </div>


            {/* QUICK LINKS */}
            <div>

              <h3 className="font-extrabold text-lg mb-5 text-yellow-400">
                Quick Links
              </h3>

              <div className="flex flex-col gap-3 text-sm text-blue-100">

                <Link href="/" className="hover:text-yellow-400 transition">
                  Home
                </Link>

                <Link href="/Classes" className="hover:text-yellow-400 transition">
                  Our Courses
                </Link>

                <Link href="/Class-Schedule" className="hover:text-yellow-400 transition">
                  Class Schedule
                </Link>

                <Link href="/About-Us" className="hover:text-yellow-400 transition">
                  About Us
                </Link>

              </div>

            </div>


            {/* OUR COURSES */}
            <div>

              <h3 className="font-extrabold text-lg mb-5 text-yellow-400">
                Our Courses
              </h3>

              <div className="flex flex-col gap-3 text-sm text-blue-100">

                <Link href="/Classes" className="hover:text-yellow-400 transition">
                  ICT Crash Course
                </Link>

                

                <Link href="/Classes" className="hover:text-yellow-400 transition">
                  ICT Full Course
                </Link>

                <Link href="/Classes" className="hover:text-yellow-400 transition">
                  All Subject Support
                </Link>

              </div>

            </div>


            {/* CONTACT */}
            <div>

              <h3 className="font-extrabold text-lg mb-5 text-yellow-400">
                Get In Touch
              </h3>

              <div className="flex flex-col gap-4 text-sm text-blue-100">

                <p>
                  Equation Learning Center
                </p>

                <a
                  href="https://wa.me/8801531864495"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-yellow-400 transition"
                >
                  WhatsApp: +880 1531-864495
                </a>

                <a
                  href="https://wa.me/8801531864495"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-fit bg-yellow-400 text-[#10264b] px-5 py-2.5 rounded-full font-bold hover:bg-yellow-300 transition"
                >
                  Contact Us →
                </a>

              </div>

            </div>

          </div>


          {/* COPYRIGHT */}
          <div className="border-t border-blue-400/20 pt-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-blue-200">

            <p>
              © 2026 Equation Learning Center. All rights reserved.
            </p>

            <p>
              Designed with care for ELC.
            </p>

          </div>

        </div>

      </footer>

    </main>
  );
}
