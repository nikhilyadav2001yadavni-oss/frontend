"use client";

import { Link } from "react-router";
import { Button, HR, TextInput } from "flowbite-react";
import { HiMail } from "react-icons/hi";
import { useState } from "react";
import { LuMail, LuMapPin, LuPhone } from "react-icons/lu";


const FooterBar = () => {
  const [email, setEmail] = useState("");
  const handleSubscribe = () => {
    if (!email) {
      alert("Please enter your email address");
      return;
    }
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return;
    }
    alert("Subscribed successfully");
    setEmail("");
    console.log("Form Submitted:", email);
  };
  return (
    <>
      <footer className="bg-gray-900 dark:bg-gray-900 px-4 md:px-6 lg:px-16 py-12 pb-7">
        <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src={import.meta.env.VITE_APP_LOGO} className="h-12" />
              <h2 className="text-md font-semibold text-white uppercase dark:text-white">
                {import.meta.env.VITE_APP_NAME}
              </h2>
            </div>
            <p className="text-white dark:text-gray-400 text-sm">
              Cryptobit is a secure and user-friendly platform for buying, selling, and managing cryptocurrencies with advanced features and 24/7 support. Trusted by users worldwide.
            </p>
          </div>
          <div>
            <h2 className="mb-6 text-sm font-semibold text-white uppercase dark:text-white">Useful Link</h2>
            <ul>
              <li className="w-full py-2 pt-0">
                <Link to="/" className="text-white">
                  Home
                </Link>
              </li>
              <li className="w-full py-2">
                <Link to="/about-us" className="text-white">
                  About
                </Link>
              </li>
              <li className="w-full py-2">
                <Link to="/contact-us" className="text-white">
                  Contact
                </Link>
              </li>
            </ul>

          </div>
          <div>
            <h2 className="mb-6 text-sm font-semibold text-white uppercase dark:text-white">Get in Touch</h2>
            <ul className="text-white">
              <li className="w-full py-1 pt-0 flex items-center gap-2">
                <LuMapPin className="size-8" /> {import.meta.env.VITE_APP_ADDRESS}
              </li>
              <li className="w-full py-1 flex items-center gap-2">
                <LuPhone className="size-4" /> {import.meta.env.VITE_APP_PHONE}
              </li>
              <li className="w-full py-1 flex items-center gap-2">
                <LuMail className="size-4" /> {import.meta.env.VITE_APP_EMAIL}
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-6 text-sm font-semibold text-white uppercase dark:text-white">Newsletter</h2>
            <p className="text-white dark:text-gray-400 mb-3">
              Get the latest updates and offers.
            </p>
            <div className="flex items-center w-full mb-3">
              <TextInput id="email4" type="email" icon={HiMail} placeholder={import.meta.env.VITE_APP_EMAIL} required onChange={(e) => setEmail(e.target.value)} />
              <Button type="button" className="ml-2 cursor-pointer" onClick={handleSubscribe}>
                Subscribe
              </Button>
            </div>

          </div>
        </div>
        <HR />
        <div className="text-center">
          <p className="text-base text-gray-500 dark:text-gray-400">© {new Date().getFullYear()} {import.meta.env.VITE_APP_NAME}. All rights reserved.</p>
        </div>
      </footer>

    </>
  );
}

export default FooterBar;