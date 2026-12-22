import React from 'react'
import "../../styles/Home.css";

export const ClientLogos = () => {
  const clientLogos = [
    {
      name: "Client 1",
      src: "/images/NUTECH-Power.jpeg"
    },
    {
      name: "Client 2",
      src: "/images/LIV-SIGNITY.jpeg"
    },
    {
      name: "Client 3",
      src: "/images/Seven-Hills.jpeg"
    }, {
      name: "Client 4",
      src: "/images/Grow-Controls.jpeg"
    }, {
      name: "Client 5",
      src: "/images/GR-Powers.jpeg"
    },
    {
      name: "Client 6",
      src: "/images/GROWTHERM-logo.png"
    }
  ]
  return (
    <div className="w-full bg-primary pad">
      <section className="marquee-section">
        <span class="block watermark font-dm-sans max-sm:hidden top-10 text-center left-0 w-full text-8xl ">Our Clients</span>
        <h2 className="text-secondary relative z-2 mb-10">Trusted by Leading Companies</h2>
        <div className="marquee-container">
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group}>
                {clientLogos.map((logo, index) => (
                  <div className="logo-item" key={index}>
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className="logo-img"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
