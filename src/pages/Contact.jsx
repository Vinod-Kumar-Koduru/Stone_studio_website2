import React from "react";
import { motion } from "framer-motion";
import Navbar from "../Components/Navbar.jsx";
import ContactForm from "../Components/ContactForm.jsx";
import BottomCard from "../Components/BottomSection";
import BottomFooter from "../Components/Footer.jsx";
import {
  FaFacebook,
  FaYoutube,
  FaInstagram,
  FaPinterest,
} from "react-icons/fa";

const Contact = () => {
  return (
    <>
      <div className=" bg-[url('https://res.cloudinary.com/dl4viyuwh/image/upload/v1765793936/41-black-veined-marble-pbr-texture-seamless_mkw1sz.jpg')]">
        <Navbar />

        {/* HERO SECTION */}
        <section className="relative h-[40vh] sm:h-[50vh] w-ful">
          <div className="absolute inset-0" />
          <div className="relative z-10 flex flex-col justify-center h-full max-w-7xl mx-auto px-6 bg-[url('https://res.cloudinary.com/dl4viyuwh/image/upload/v1765793936/41-black-veined-marble-pbr-texture-seamless_mkw1sz.jpg')]">
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2 }}
              className="text-3xl sm:text-5xl font-bold text-white mb-3"
            >
              Contact Us
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2 }}
              className="text-sm sm:text-lg text-gray-200 max-w-xl"
            >
              Give us a call or send in your concerns through the form below.
            </motion.p>
          </div>
        </section>

        {/* CONTACT CONTENT   if background color is then image not display "bg-background"*/}
        <section className="bg-accent-foreground py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* LEFT INFO */}
              <div className="space-y-8 text-sm sm:text-base">
                <div>
                  <h3 className="text-accent font-semibold mb-2">
                    STORE ADDRESS:
                  </h3>
                  <p>
                    8-9-388/34/7/5, Stone Studio,
                    <br />
                    Gulab Towers, Opp. Quality Marble,
                    <br />
                    Srinagar Colony, Hyderabad – 500073
                  </p>
                </div>

                <div>
                  <h3 className="text-accent font-semibold mb-2">
                    RECEPTION HOURS:
                  </h3>
                  <p>10:00 AM – 08:00 PM</p>
                </div>

                <div>
                  <h3 className="text-accent font-semibold mb-2">CONTACT:</h3>
                  <p>+91 89198 49050</p>
                  <p className="break-all">info@ganeshidol.com</p>
                </div>

                <div className="flex items-center gap-6 mt-5 text-[#C96B32] text-3xl">
                  <a
                    href="https://www.facebook.com/profile.php?id=61563156855063"
                    target="_blank"
                  >
                    <FaFacebook />
                  </a>
                  <a
                    href="https://www.youtube.com/@stonestudiohyd"
                    target="_blank"
                  >
                    <FaYoutube />
                  </a>
                  <a
                    href="https://www.instagram.com/stonestudio_hyd/?igsh=MTQ2dXUzZWF3Ymd3NA%3D%3D&utm_source=qr#"
                    target="_blank"
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href="https://www.pinterest.com/rohitsurana3/?invite_code=03a9d7fe63d140169298b6b62e4cc20d&sender=775041554531223028"
                    target="_blank"
                  >
                    <FaPinterest />
                  </a>
                </div>
              </div>

              {/* RIGHT FORM */}
              <div>
                <h2 className="text-2xl font-semibold mb-4">Contact Me</h2>
                <p className="text-xs text-muted-foreground mb-6">
                  Fields marked with an <span className="text-red-500">*</span>{" "}
                  are required
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* MAP */}
        <section className="w-full h-[350px] sm:h-[450px]">
          <iframe
            title="Stone Studio Location"
            src="https://www.google.com/maps?q=Stone%20Studio%20Hyderabad&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
          ></iframe>
        </section>
      </div>
      <BottomCard />
      <BottomFooter />
    </>
  );
};

export default Contact;
