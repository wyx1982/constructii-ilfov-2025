use client;

import React from react;
import { Facebook, Instagram, Phone, Mail } from lucide-react;
import { MinimalistHero } from ./ui/minimalist-hero;

const MinimalistHeroDemo = () => {
  const navLinks = [
    { label: HOME, href: / },
    { label: SERVICII, href: #servicii },
    { label: PRETURI, href: /preturi },
    { label: CONTACT, href: /contact },
  ];

  const socialLinks = [
    { icon: Facebook, href: # },
    { icon: Instagram, href: # },
    { icon: Phone, href: tel:0700000000 },
    { icon: Mail, href: mailto:contact@constructii.ro },
  ];

  return (
    <MinimalistHero
      logoText=CONSTRUCTII ILFOV
      navLinks={navLinks}
      mainText=Echipa specializata în structuri de rezisten?a, case la ro?u ?i funda?ii. Respectam proiectul, termenele ?i bugetul stabilit.
      readMoreLink=/preturi
      imageSrc=https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1000&auto=format&fit=crop
      imageAlt=Construc?ie profesionala
      overlayText={{
        part1: Nu vindem,
        part2: vise.,
      }}
      socialLinks={socialLinks}
      locationText=Ilfov ?i Bucure?ti
    />
  );
};

export default MinimalistHeroDemo;
