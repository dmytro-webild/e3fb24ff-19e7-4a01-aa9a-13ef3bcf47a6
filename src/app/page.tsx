"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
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
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Results",
          id: "metrics",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="AgencyElite"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Scaling Brands Through Premium Social Strategy"
      description="We architect high-impact social media narratives for the world's most ambitious brands. Data-driven, creative-first, and results-obsessed."
      testimonials={[
        {
          name: "Alex Rivers",
          handle: "@arivers",
          testimonial: "The scale we achieved in 6 months was unprecedented. Pure talent.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/a-high-end-premium-social-media-agency-h-1774945183013-4b126bd4.png?_wi=1",
          imageAlt: "A high-end, premium social media agency hero scene. Abstract digital connectivity, holographic nodes",
        },
        {
          name: "Maria Lopez",
          handle: "@mlopez",
          testimonial: "Elite level creativity and strategy. A game changer for our brand.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/professional-team-working-in-a-modern-lu-1774945182632-8b571e7d.png",
          imageAlt: "Professional team working in a modern, luxury high-tech office. Deep blue ambient lighting, architec",
        },
        {
          name: "James Chen",
          handle: "@jchen",
          testimonial: "Unparalleled depth in social analytics and execution.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/iconographic-representation-of-social-me-1774945182177-a898ed98.png",
          imageAlt: "Iconographic representation of social media growth, analytics charts glowing in blue and neon on a d",
        },
        {
          name: "Sarah V.",
          handle: "@sarahv",
          testimonial: "Transformed our digital presence into a revenue powerhouse.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/creative-content-strategy-concept-floati-1774945187013-00039eff.png?_wi=1",
          imageAlt: "Creative content strategy concept, floating digital assets, professional aesthetic, blue and dark pu",
        },
        {
          name: "David Thorne",
          handle: "@dthorne",
          testimonial: "The best creative partners we've had in 10 years of business.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/advertising-performance-concept-digital--1774945182794-01987f17.png",
          imageAlt: "Advertising performance concept, digital arrows upward, premium aesthetic, blue gradient lights.",
        },
      ]}
      buttons={[
        {
          text: "Start Partnership",
          href: "#contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/a-high-end-premium-social-media-agency-h-1774945183013-4b126bd4.png?_wi=2"
      imageAlt="Premium agency hero visual"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/professional-headshot-of-a-business-exec-1774945182140-b28a8a84.png",
          alt: "Client A",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/professional-headshot-of-a-female-entrep-1774945182545-1db22682.png",
          alt: "Client B",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/professional-headshot-of-a-young-creativ-1774945182929-8a8aad8a.png",
          alt: "Client C",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/professional-headshot-of-a-marketing-man-1774945182710-81eb47a4.png",
          alt: "Client D",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/a-high-end-premium-social-media-agency-h-1774945183013-4b126bd4.png",
          alt: "Client E",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Brand Elevation",
        },
        {
          type: "text",
          text: "Audience Intelligence",
        },
        {
          type: "text",
          text: "Cinematic Storytelling",
        },
        {
          type: "text",
          text: "Performance Scaling",
        },
        {
          type: "text",
          text: "Global Reach",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Refining Digital Presence"
      description={[
        "At AgencyElite, we blend high-end aesthetics with rigorous data science. We don't just post content; we cultivate cult-like brand loyalty.",
        "Our approach is bespoke, treating every client's social identity as a unique piece of digital architecture.",
      ]}
      buttons={[
        {
          text: "Our Approach",
          href: "#services",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Specialized Social Services"
      description="Premium service suites for rapid brand expansion."
      accordionItems={[
        {
          id: "s1",
          title: "Social Strategy",
          content: "Comprehensive blueprints to dominate your market niche.",
        },
        {
          id: "s2",
          title: "Influencer Relations",
          content: "High-tier partnerships with vetted industry leaders.",
        },
        {
          id: "s3",
          title: "Content Production",
          content: "Cinematic social media assets delivered at scale.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/creative-content-strategy-concept-floati-1774945187013-00039eff.png?_wi=2"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "150M+",
          description: "Monthly Content Impressions",
        },
        {
          id: "m2",
          value: "240%",
          description: "Average Account Engagement",
        },
        {
          id: "m3",
          value: "45+",
          description: "Vetted Brand Partners",
        },
      ]}
      title="Real-World Impact"
      description="Quantifiable growth for premium partners."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          handle: "@sarahj",
          testimonial: "AgencyElite turned our social presence into our strongest revenue driver.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/professional-headshot-of-a-business-exec-1774945182140-b28a8a84.png?_wi=1",
        },
        {
          id: "t2",
          name: "Mark D.",
          handle: "@markd",
          testimonial: "The level of strategic foresight is unmatched in the industry.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/professional-headshot-of-a-female-entrep-1774945182545-1db22682.png",
        },
        {
          id: "t3",
          name: "Chloe T.",
          handle: "@chloe",
          testimonial: "They understand luxury branding better than anyone else.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/professional-headshot-of-a-young-creativ-1774945182929-8a8aad8a.png",
        },
        {
          id: "t4",
          name: "Ryan B.",
          handle: "@ryanb",
          testimonial: "Exceptional team. Results speak for themselves.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/professional-headshot-of-a-marketing-man-1774945182710-81eb47a4.png",
        },
        {
          id: "t5",
          name: "Elena R.",
          handle: "@elena",
          testimonial: "A transformation that far exceeded our original KPI goals.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/professional-headshot-of-a-business-exec-1774945182140-b28a8a84.png?_wi=2",
        },
      ]}
      title="Voices of Success"
      description="What our clients say after scaling with us."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How do we get started?",
          content: "We begin with a strategic audit of your current digital footprint.",
        },
        {
          id: "f2",
          title: "What is the typical timeline?",
          content: "Initial strategy development takes two weeks, followed by full execution.",
        },
        {
          id: "f3",
          title: "Do you work with non-tech brands?",
          content: "Yes, we partner with any brand aiming for high-growth and elite presence.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bhd3tnR6Ef3j2OxNQUqTKBTN2s/sophisticated-minimalist-digital-questio-1774945182675-9fd6ec1a.png"
      title="Agency Expectations"
      description="Common questions regarding our premium partnership process."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Inquiry"
      title="Begin Your Agency Journey"
      description="Apply for a partnership consultation. Only 2 openings currently available."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          items: [
            {
              label: "Results",
              href: "#metrics",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Terms",
              href: "#",
            },
            {
              label: "Privacy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="AgencyElite"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
