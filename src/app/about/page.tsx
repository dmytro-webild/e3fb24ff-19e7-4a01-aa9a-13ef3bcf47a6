"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import MediaAbout from '@/components/sections/about/MediaAbout';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';

export default function AboutPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="medium"
        background="fluid"
        cardStyle="gradient-mesh"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
            <NavbarStyleApple
              navItems={[
                { name: "About", id: "/about" },
                { name: "Services", id: "/services" },
                { name: "Results", id: "/metrics" },
                { name: "Contact", id: "/#contact" },
              ]}
              brandName="AgencyElite"
            />
        </div>
        <div id="about" data-section="about">
            <MediaAbout
                title="About AgencyElite"
                description="We are a team of social media strategists, content creators, and data analysts dedicated to building high-growth social identities for premium brands."
                imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/professional-team-working-in-a-modern-lu-1774945182632-8b571e7d.png?_wi=2"
                useInvertedBackground={false}
            />
        </div>
        <div id="footer" data-section="footer">
            <FooterLogoEmphasis
              columns={[
                { items: [{ label: "About", href: "/about" }, { label: "Services", href: "/services" }] },
                { items: [{ label: "Results", href: "/#metrics" }, { label: "Contact", href: "/#contact" }] },
                { items: [{ label: "Terms", href: "#" }, { label: "Privacy", href: "#" }] },
              ]}
              logoText="AgencyElite"
            />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
