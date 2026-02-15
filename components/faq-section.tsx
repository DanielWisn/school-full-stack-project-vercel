"use client";

import { InfoAccordion } from "@/components/info-accordion";

const FAQ_ITEMS = [
  {
    id: "entry",
    question: "How do I enter the Strict Reserve?",
    answer:
      "The Strict Reserve can only be visited with a licensed guide. Tours must be booked in advance through the park office or authorized tour operators. Groups are limited to 20 people to minimize ecological impact.",
  },
  {
    id: "season",
    question: "What is the best season to visit?",
    answer:
      "Each season offers a unique experience. Spring brings wildflowers and bird migrations. Summer offers lush greenery and the longest days. Autumn displays stunning foliage colors. Winter reveals animal tracks in the snow and a serene, quiet forest.",
  },
  {
    id: "bison",
    question: "Can I see European bison in the wild?",
    answer:
      "Yes! While sightings are never guaranteed, guided tours through the bison habitats offer the best chances. The park is home to the largest free-roaming herd of European bison in the world, with approximately 700 individuals.",
  },
  {
    id: "accessibility",
    question: "Is the park accessible for wheelchairs?",
    answer:
      "Several trails have been adapted for wheelchair access, including the Nature-Education Centre trails and parts of the Woodpecker Trail. The park museum and visitor center are fully accessible. Contact the park office for detailed accessibility information.",
  },
  {
    id: "accommodation",
    question: "Where can I stay near the park?",
    answer:
      "The village of Bialowieza offers a range of accommodations from guesthouses and hotels to forest campsites. Many options are within walking distance of the park entrance. We recommend booking early during peak summer months.",
  },
];

export function FaqSection() {
  return (
    <section
      className="bg-background py-20 md:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Information
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-serif text-3xl font-bold text-foreground md:text-4xl text-balance"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <InfoAccordion.Root className="rounded-lg border bg-card px-6">
            {FAQ_ITEMS.map((item) => (
              <InfoAccordion.Item key={item.id} id={item.id}>
                <InfoAccordion.Trigger>{item.question}</InfoAccordion.Trigger>
                <InfoAccordion.Content>{item.answer}</InfoAccordion.Content>
              </InfoAccordion.Item>
            ))}
          </InfoAccordion.Root>
        </div>
      </div>
    </section>
  );
}
