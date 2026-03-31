"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';

export default function ServicesPage() {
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
        <div id="services" data-section="services">
            <FeatureCardEight
                title="Our Core Services"
                description="We provide a comprehensive suite of social media solutions tailored for hyper-growth and market dominance."
                textboxLayout="split"
                useInvertedBackground={false}
                features={[
                    { id: 1, title: "Social Strategy", description: "Data-driven blueprints for brand positioning.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/creative-content-strategy-concept-floati-1774945187013-00039eff.png?_wi=2" },
                    { id: 2, title: "Influencer Relations", description: "High-tier partnership management and execution.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/iconographic-representation-of-social-me-1774945182177-a898ed98.png?_wi=2" },
                    { id: 3, title: "Content Production", description: "High-fidelity visual content that drives engagement.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/advertising-performance-concept-digital--1774945182794-01987f17.png?_wi=2" }
                ]}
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
