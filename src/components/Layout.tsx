import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Holiday Hair Salon"
          cta={{
            text: "Book Appointment",
            href: "#contact-plum-form"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="Holiday Hair Salon"
          email="hello@holidayhairif.com"
          address={[
            "490 Broadway St",
            "Idaho Falls, ID 83402",
            "Tue–Sat: 9am – 6pm"
          ]}
          columns={[
            {
              title: "Salon",
              links: [
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Gallery",
                  href: "#gallery"
                },
                {
                  text: "Client Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Information",
              links: [
                {
                  text: "FAQ",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "Contact Us",
                  href: "#contact-plum-form"
                },
                {
                  text: "Find Location",
                  href: "#contact-plum-form"
                }
              ]
            },
            {
              title: "Social",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Facebook",
                  href: "#"
                }
              ]
            }
          ]}
          legal="© 2026 Holiday Hair Salon. All rights reserved."
          toTopText="Back to top"
          phone=""
        />
      </footer>
    </div>
  );
}
