import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import GalleryWindowMerge from "@/components/sections/gallery/GalleryWindowMerge";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Holiday Hair"
          script="Artistry"
          labelLeft="Idaho Falls"
          labelRight="Boutique Salon"
          marquee={[
            "Custom Color",
            "Balayage",
            "Bridal Styling",
            "Precision Cuts"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/elegant-woman-with-shiny-brown-wavy-hair_23-2151968653.jpg"
          imageAlt="back view of long brown hair"
          cta={{
            text: "Our services",
            href: "#services"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Precision Cuts",
              description: "Tailored haircuts designed around your face shape, texture, and routine.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-view-scissors-grey-background_23-2147839856.jpg",
              imageAlt: "professional hair thinning scissors"
            },
            {
              title: "Color Mastery",
              description: "Custom balayage, dimensional highlights, and rich glossy tones.",
              imageSrc: "https://img.b2bpic.net/free-photo/glossy-brown-hair-with-waves_23-2152020218.jpg",
              imageAlt: "glossy brown hair with waves"
            },
            {
              title: "Hydration Spa",
              description: "Targeted restorative treatments that rebuild natural hair shine.",
              imageSrc: "https://img.b2bpic.net/free-photo/brunette-girl-getting-her-hair-washed_23-2148108851.jpg",
              imageAlt: "stylist washing client's hair"
            },
            {
              title: "Bridal Design",
              description: "Elegant, long-lasting wedding hair styling for your special day.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-woman-wearing-spring-flowers-crown_23-2148834852.jpg",
              imageAlt: "woman with flowers in hair"
            },
            {
              title: "Blowout & Style",
              description: "Luxury shampoo, professional blowout, and sleek signature styling.",
              imageSrc: "https://img.b2bpic.net/free-photo/hairdresser-taking-care-her-client_23-2149319809.jpg",
              imageAlt: "stylist using hair dryer on client"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/woman-having-hair-treatment-latino-hair-salon_23-2150555161.jpg"
          imageAlt="Woman having hair treatment of latino hair salon"
          cta={{
            text: "Book hair care",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWindowMerge" data-webild-section-id="GalleryWindowMerge-1" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge
          word="ARTISTRY"
          quote="We blend creative hair design with custom care for every client."
          credit="Callum Coleman, Lead Stylist"
          imageSrc="https://img.b2bpic.net/free-photo/tools-profession-hairdresser_23-2150668439.jpg"
          imageAlt="Tools for the profession of a hairdresser"
          items={[
            {
              title: "Dimensional blonde",
              imageSrc: "https://img.b2bpic.net/free-photo/professional-stylist-working-with-client_23-2147769765.jpg",
              imageAlt: "Professional stylist working with client "
            },
            {
              title: "Textured pixie",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-trans-model-posing_23-2148905626.jpg",
              imageAlt: "Medium shot trans model posing"
            },
            {
              title: "Velvet brunette",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-beautiful-brunette-woman-girl-model-with-nude-makeup-summer-hipster-clothes-posing-near-wall-touching-her-hair_158538-8964.jpg",
              imageAlt: "Portrait of young beautiful brunette woman girl model with nude makeup in summer hipster clothes posing near wall. touching her hair"
            },
            {
              title: "Bridal updo",
              imageSrc: "https://img.b2bpic.net/free-photo/bride-with-wedding-dress_23-2148106126.jpg",
              imageAlt: "Bride with wedding dress"
            },
            {
              title: "Vibrant melt",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-wearing-yellow-ribbon-back-view_23-2149872373.jpg",
              imageAlt: "Woman wearing yellow ribbon back view"
            },
            {
              title: "Architectural bob",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-upset-brunette-girl-with-bob-hair-dressed-casual-wear-feeling-bored-white-background_574295-4540.jpg",
              imageAlt: "Close up upset brunette girl with bob hair dressed in casual wear feeling bored over white background"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "The bridal styling was flawless. My hair held perfectly all evening in Idaho Falls.",
              name: "Jessica Barnes",
              role: "Bridal client"
            },
            {
              quote: "Best balayage experience in town. My hair feels so healthy and shiny every time.",
              name: "Callum Coleman",
              role: "Idaho Falls client"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/closeup-portrait-beautiful-smiling-model-with-afro-curls-hairstyle-dressed-summer-hipster-white-dress_158538-741.jpg"
          imageAlt="Closeup portrait of beautiful smiling model with afro curls hairstyle dressed in summer hipster white dress."
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="BEFORE YOUR APPOINTMENT"
          script="SALON FAQ"
          items={[
            {
              title: "HOW DO I SCHEDULE AN APPOINTMENT?",
              description: "Reach out via our contact form or call our Idaho Falls salon directly. We will confirm your date, preferred time, and stylist availability."
            },
            {
              title: "DO YOU OFFER ON-SITE BRIDAL STYLING?",
              description: "Yes, we provide both in-salon and on-location bridal hair styling for brides and wedding parties across eastern Idaho."
            },
            {
              title: "WHICH HAIR CARE LINES DO YOU USE?",
              description: "We use professional-grade, sulfate-free color formulas and deep nourishing treatments engineered to preserve hair health and vibrant shine."
            },
            {
              title: "WHAT ARE YOUR SALON HOURS?",
              description: "We are open Tuesday through Saturday from 9am to 6pm at 490 Broadway St in downtown Idaho Falls."
            }
          ]}
          cta={{
            text: "CONTACT SALON",
            href: "#contact-plum-form"
          }}
          ariaLabel="Frequently asked questions"
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Connect With Us"
          script="Reserve"
          options={[
            "Cut & Custom Styling",
            "Hair Color & Balayage",
            "Bridal Hair Design",
            "General Salon Inquiry"
          ]}
          submitText="Send Message"
          labels={{
            name: "Full Name",
            email: "Email Address",
            enquiry: "Service Interest",
            message: "Your Message",
            sending: "Sending...",
            sent: "Message Sent",
            error: "Unable to send, please call us directly",
            thanks: "Thank you! We will reach out to confirm."
          }}
        />
      </div>
    </>
  );
}
