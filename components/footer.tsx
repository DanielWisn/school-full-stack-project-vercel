import { TreePine } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card py-12" role="contentinfo">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <TreePine className="h-5 w-5 text-primary" />
              <span className="font-serif text-lg font-bold text-foreground">
                Bialowieza
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {"Europe's last primeval forest. A UNESCO World Heritage Site protecting ancient woodland and the European bison."}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Explore
            </h3>
            <ul className="flex flex-col gap-2">
              {["Wildlife", "Trails", "Statistics", "Book a Visit"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s/g, "")}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Contact
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li>Park Palace 11</li>
              <li>17-230 Bialowieza, Poland</li>
              <li>+48 85 681 29 01</li>
              <li>info@bpn.com.pl</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Opening Hours
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li>
                {"Mon - Fri: "}
                <span className="text-foreground">9:00 - 17:00</span>
              </li>
              <li>
                {"Sat - Sun: "}
                <span className="text-foreground">8:00 - 18:00</span>
              </li>
              <li>
                {"Holidays: "}
                <span className="text-foreground">10:00 - 16:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            {"2026 Bialowieza National Park. All rights reserved."}
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
