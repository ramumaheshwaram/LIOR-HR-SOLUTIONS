import React from "react";
import { Link, NavLink } from "react-router-dom";
import { FaInstagram, FaLinkedin } from "react-icons/fa6";

export const Footer = () => {
  return (
    <footer className="bg-primary text-secondary">
      <div className="mx-auto  px-6 pt-16 pb-12 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <NavLink to="/">
              <img
                src="/images/Liora-hr-solutions-logo.png"
                alt="Liora HR Solutions"
                className="h-26 w-60 object-contain"
              />
            </NavLink>
          </div>

          {/* Address Column */}
          <div>
            <h3 className="mb-4 text-2xl font-bold text-secondary">Address</h3>
            <address className="not-italic leading-relaxed text-secondary text-lg">
              <p>1-7-127 , south kamala nagar,</p>
              <p>Ecil Hyderabad 500062</p>
              <p>Telangana, India</p>
            </address>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="mb-4 text-2xl font-bold text-secondary">Contact</h3>
            <div className="space-y-2 text-secondary">
              <p>
                <span className="font-bold text-lg">Phone:</span>{" "}
                <Link
                  to="tel:+917842639975"
                  className="underline underline-offset-2 transition-opacity hover:text-secondary hover:no-underline"
                >
                  78426 39975
                </Link>
              </p>
              <p>
                <span className="font-bold text-lg">Email:</span>{" "}
                <Link
                  to="mailto:info@liorasolutions.in"
                  className="underline underline-offset-2 transition-opacity hover:text-secondary hover:no-underline"
                >
                  info@liorasolutions.in
                </Link>
              </p>
            </div>
            <div style={{ display: "flex", gap: "16px", alignItems: "center" }} className="mt-4 ">
              <a
                href="https://www.instagram.com/liorahrsolutions?lqvp=MTN3YW01MXM2eGVpMw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:scale-105 hover:-translate-y-1 transition-transform duration-300"
              >
                <FaInstagram size={28} color="#E4405F" />
              </a>

              <a
                href="https://www.linkedin.com/in/liora-solutions-414869457?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:scale-105 hover:-translate-y-1 transition-transform duration-300"
              >
                <FaLinkedin size={28} color="#0A66C2" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-12 border-t border-black/20" />

        {/* Bottom Section */}
        <div className="text-center text-lg sm:text-base text-secondary">
          <span>LIORA HR SOLUTIONS © All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
};
