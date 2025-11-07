/* eslint-disable react/no-unescaped-entities, @next/next/no-html-link-for-pages */
"use client";
import logo from "../app/assets/logo/logo-white2.png";

const MyFooter = () => {
  //   gsap.registerPlugin(ScrollTrigger);

  //   useEffect(() => {
  //     const ctx = gsap.context(() => {
  //       gsap.fromTo(
  //         ".myFooter",
  //         { autoAlpha: 0, y: 16 },
  //         {
  //           autoAlpha: 1,
  //           y: 0,
  //           duration: 0.5,
  //           stagger: 0.5,
  //           ease: "power2.out",
  //           scrollTrigger: {
  //             trigger: ".container",
  //             start: "top 70%",
  //             toggleActions: "play none none reverse",
  //           },
  //         }
  //       );
  //     });
  //     ctx.revert();
  //   });

  return (
    <footer id="myfooter" className="bg-gray-900 text-gray-100 bottom-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3">
            <div className="w-14 h-14 rounded-md overflow-hidden bg-white/5">
              <img
                src={logo.src}
                alt="UCEOU logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="text-lg font-semibold">
                University College of Engineering
              </h4>
              <p className="text-sm text-gray-300">
                Osmania University — Since 1900
              </p>
            </div>
          </div>

          <nav className="flex flex-col sm:flex-row sm:justify-between md:justify-center gap-6">
            <div>
              <h5 className="font-semibold mb-2">Navigation</h5>
              <ul className="space-y-1 text-sm text-gray-300">
                <li>
                  <a href="/" className="hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/academics" className="hover:text-white">
                    Academics
                  </a>
                </li>
                <li>
                  <a href="/departments" className="hover:text-white">
                    Departments
                  </a>
                </li>
                <li>
                  <a href="/placements" className="hover:text-white">
                    Placements
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold mb-2">Quick Links</h5>
              <ul className="space-y-1 text-sm text-gray-300">
                <li>
                  <a href="/facilities" className="hover:text-white">
                    Facilities
                  </a>
                </li>
                <li>
                  <a href="/library" className="hover:text-white">
                    Library
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="/students-tech-symposium"
                    className="hover:text-white"
                  >
                    Students' Tech Symposium
                  </a>
                </li>
              </ul>
            </div>
          </nav>

          <div className="flex flex-col items-start md:items-end gap-3">
            <div>
              <h5 className="font-semibold mb-2">Contact</h5>
              <p className="text-sm text-gray-300">webmaster@uceou.edu</p>
              <p className="text-sm text-gray-300">8331997291 / 8331997292</p>
            </div>

            <div>
              <h5 className="font-semibold mb-2">Social</h5>
              <div className="flex gap-3">
                <a
                  href="https://twitter.com"
                  aria-label="Twitter"
                  className="p-2 rounded-md bg-white/5 hover:bg-white/10"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    className="fill-current text-gray-100"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a
                  href="https://youtube.com"
                  aria-label="YouTube"
                  className="p-2 rounded-md bg-white/5 hover:bg-white/10"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    className="fill-current text-gray-100"
                  >
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                  </svg>
                </a>
                <a
                  href="https://facebook.com"
                  aria-label="Facebook"
                  className="p-2 rounded-md bg-white/5 hover:bg-white/10"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    className="fill-current text-gray-100"
                  >
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/6 mt-8 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} University College of Engineering — All
          Rights Reserved
        </div>
      </div>
    </footer>
  );
};

export default MyFooter;
