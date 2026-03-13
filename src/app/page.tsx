"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { CheckCircle, Sparkles, Star, Phone, HelpCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="small"
      sizing="largeSmall"
      background="floatingGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="L M Tiling Contractors"
          navItems={[
            { name: "Home", id: "home" },
            { name: "Services", id: "services" },
            { name: "Portfolio", id: "portfolio" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "reviews" },
            { name: "Contact", id: "contact" }
          ]}
          bottomLeftText="Blackpool, FY4 1LA"
          bottomRightText="07960 560297"
        />
      </div>

      <div id="hero-hero-billboard" data-section="hero-hero-billboard">
        <HeroBillboardTestimonial
          title="Expert Wall & Floor Tiling in Blackpool"
          description="High-quality tiling with precision craftsmanship and outstanding customer service. Transform your space with professional bathroom, kitchen, and floor tiling."
          tag="Professional Tiling Services"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Get a Free Quote", href: "#contact" },
            { text: "Call Now: 07960 560297", href: "tel:07960560297" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "floatingGradient" }}
          testimonials={[
            {
              name: "Sarah Johnson",              handle: "@sarah_j",              testimonial: "Lea has done an amazing job on our hallway. We are so pleased with the result. Highly professional and punctual.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-lawyer-portrait_23-2151202435.jpg?_wi=1",              imageAlt: "Professional portrait headshot"
            },
            {
              name: "Michael Chen",              handle: "@michael_chen",              testimonial: "From quote to completion everything was first class. The attention to detail is exceptional. Would recommend to anyone.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/male-executive-with-glasses_1098-760.jpg?_wi=1",              imageAlt: "Professional portrait headshot"
            },
            {
              name: "Emma Williams",              handle: "@emma_w",              testimonial: "Best bathroom tiling I've seen. Lea's professionalism and craftsmanship exceeded all expectations. 5 stars!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-businessman-conference-room-thinking-about-future_482257-25787.jpg?_wi=1",              imageAlt: "Professional portrait headshot"
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/tidy-bathroom-with-shiny-tiles_1203-1501.jpg"
          imageAlt="Modern luxury bathroom tile installation"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="social-proof-trust" data-section="social-proof-trust">
        <SocialProofOne
          title="Why Customers Choose L M Tiling Contractors"
          description="Trusted by hundreds of satisfied customers across Blackpool for professional, high-quality tiling services."
          tag="5-Star Rated"
          tagIcon={Star}
          tagAnimation="slide-up"
          names={[
            "5.0 Star Rated",            "Trusted Local Tiler",            "Clean & Professional",            "Competitive Quotes",            "Expert Craftsmanship",            "Fast Completion",            "Fully Insured"
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          showCard={true}
        />
      </div>

      <div id="feature-services" data-section="feature-services">
        <FeatureCardSixteen
          title="Our Tiling Services"
          description="Comprehensive tiling solutions for every room in your home. From bathroom wet rooms to kitchen splashbacks, we handle all aspects of professional tile installation."
          tag="Full Service Tiling"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          negativeCard={{
            items: [
              "Poor quality materials",              "Rushed installations",              "Lack of aftercare",              "Hidden costs"
            ]
          }}
          positiveCard={{
            items: [
              "Premium ceramic & porcelain tiles",              "Meticulous craftsmanship",              "Full guarantee included",              "Transparent pricing"
            ]
          }}
          animationType="slide-up"
        />
      </div>

      <div id="product-portfolio" data-section="product-portfolio">
        <ProductCardFour
          title="Portfolio Gallery"
          description="Explore our recent tiling projects. Each installation showcases our commitment to precision, quality, and customer satisfaction."
          tag="Recent Projects"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          gridVariant="bento-grid"
          animationType="slide-up"
          products={[
            {
              id: "portfolio-1",              name: "Luxury Bathroom Tiling",              price: "Completed",              variant: "Ceramic & Marble",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-shot-modern-house-bathroom-with-technology-art_181624-2980.jpg",              imageAlt: "Completed bathroom tile installation"
            },
            {
              id: "portfolio-2",              name: "Kitchen Splashback",              price: "Completed",              variant: "Professional Finish",              imageSrc: "http://img.b2bpic.net/free-photo/master-glassmaker-workshop_268835-7403.jpg",              imageAlt: "Kitchen splashback tile installation"
            },
            {
              id: "portfolio-3",              name: "Large Format Floor Tiles",              price: "Completed",              variant: "Porcelain Tiles",              imageSrc: "http://img.b2bpic.net/free-photo/crop-couple-protecting-floor-with-sheet_23-2147782334.jpg",              imageAlt: "Professional floor tiling installation"
            },
            {
              id: "portfolio-4",              name: "Hallway Renovation",              price: "Completed",              variant: "Modern Design",              imageSrc: "http://img.b2bpic.net/free-photo/man-doing-professional-home-cleaning-service_23-2150358959.jpg",              imageAlt: "Hallway tiling installation completed"
            },
            {
              id: "portfolio-5",              name: "Feature Wall Tiling",              price: "Completed",              variant: "Designer Tiles",              imageSrc: "http://img.b2bpic.net/free-photo/geometric-patterned-wall-empty-room-authentic-interior-design_53876-111109.jpg",              imageAlt: "Feature wall tile installation"
            },
            {
              id: "portfolio-6",              name: "Shower Room Renovation",              price: "Completed",              variant: "Waterproof Installation",              imageSrc: "http://img.b2bpic.net/free-photo/three-shower-niches-ambient-light-stone-minimalism_169016-68895.jpg",              imageAlt: "Shower room tile installation"
            }
          ]}
        />
      </div>

      <div id="about-company" data-section="about-company">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "About L M Tiling Contractors" }
          ]}
          useInvertedBackground={false}
          buttons={[
            { text: "Contact Us Today", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonial-reviews" data-section="testimonial-reviews">
        <TestimonialCardTwelve
          cardTitle="Trusted by 100+ Happy Customers"
          cardTag="5-Star Reviews"
          cardTagIcon={Star}
          cardAnimation="slide-up"
          useInvertedBackground={true}
          testimonials={[
            {
              id: "testimonial-1",              name: "Sarah Johnson",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-lawyer-portrait_23-2151202435.jpg?_wi=2",              imageAlt: "Sarah Johnson"
            },
            {
              id: "testimonial-2",              name: "Michael Chen",              imageSrc: "http://img.b2bpic.net/free-photo/male-executive-with-glasses_1098-760.jpg?_wi=2",              imageAlt: "Michael Chen"
            },
            {
              id: "testimonial-3",              name: "Emma Williams",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-businessman-conference-room-thinking-about-future_482257-25787.jpg?_wi=2",              imageAlt: "Emma Williams"
            },
            {
              id: "testimonial-4",              name: "David Thompson",              imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-holding-shopping-bags-cup-coffee_23-2148728596.jpg",              imageAlt: "David Thompson"
            },
            {
              id: "testimonial-5",              name: "Lisa Brown",              imageSrc: "http://img.b2bpic.net/free-photo/selfie-portrait-videocall_23-2149186144.jpg",              imageAlt: "Lisa Brown"
            },
            {
              id: "testimonial-6",              name: "James Miller",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-female-with-hair-bun-having-joyful-look-smiling-cheerfully-happy-with-some-positive-news_273609-9042.jpg",              imageAlt: "James Miller"
            }
          ]}
        />
      </div>

      <div id="faq-section" data-section="faq-section">
        <FaqBase
          title="Frequently Asked Questions"
          description="Everything you need to know about our tiling services, process, and pricing."
          tag="Get Answers"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          animationType="smooth"
          showCard={true}
          faqs={[
            {
              id: "faq-1",              title: "How long does a typical tiling project take?",              content: "Most bathroom projects take 3-5 days, while kitchen splashbacks typically take 1-2 days. Floor tiling projects vary depending on room size. We'll provide an accurate timeline during your free quote consultation."
            },
            {
              id: "faq-2",              title: "Do you provide a guarantee on your work?",              content: "Yes, we provide a full guarantee on all workmanship. We use premium materials and stand behind the quality of every installation. Your satisfaction is our priority."
            },
            {
              id: "faq-3",              title: "Can you match existing tiles?",              content: "We can source matching tiles for most standard products. If exact matches aren't available, we'll suggest the closest alternatives that blend seamlessly with your existing installation."
            },
            {
              id: "faq-4",              title: "What types of tiles do you work with?",              content: "We specialize in ceramic tiles, porcelain tiles, natural stone, and glass tiles. We work with any quality tile material you choose for your project."
            },
            {
              id: "faq-5",              title: "How much does a free quote cost?",              content: "Our free quotes are completely obligation-free. We'll visit your property, assess your project, and provide a detailed estimate with transparent pricing breakdown."
            },
            {
              id: "faq-6",              title: "Are you fully insured?",              content: "Yes, L M Tiling Contractors is fully insured for all public liability and professional indemnity. Your home is fully protected during our work."
            }
          ]}
        />
      </div>

      <div id="contact-cta" data-section="contact-cta">
        <ContactCTA
          tag="Get In Touch"
          tagIcon={Phone}
          tagAnimation="slide-up"
          title="Ready for Your Perfect Tiling Project?"
          description="Contact L M Tiling Contractors today for a free quote and consultation. We're here to transform your space with professional, high-quality tiling work."
          buttons={[
            { text: "Request a Free Quote", href: "#quote" },
            { text: "Call: 07960 560297", href: "tel:07960560297" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="L M Tiling Contractors"
          columns={[
            {
              items: [
                { label: "Home", href: "#home" },
                { label: "Services", href: "#services" },
                { label: "Portfolio", href: "#portfolio" },
                { label: "Reviews", href: "#reviews" }
              ]
            },
            {
              items: [
                { label: "Bathroom Tiling", href: "#services" },
                { label: "Kitchen Tiling", href: "#services" },
                { label: "Floor Tiling", href: "#services" },
                { label: "Wall Tiling", href: "#services" }
              ]
            },
            {
              items: [
                { label: "Call: 07960 560297", href: "tel:07960560297" },
                { label: "77 Rosebery Ave, Blackpool FY4 1LA", href: "#" },
                { label: "Monday-Saturday, 8am Onwards", href: "#" },
                { label: "Email: info@lmtilingcontractors.com", href: "mailto:info@lmtilingcontractors.com" }
              ]
            },
            {
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Insurance", href: "#" },
                { label: "Guarantee", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
