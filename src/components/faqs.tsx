import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const items = [
  {
    value: "item-1",
    trigger: "What does a digital marketing agency in Bangalore do?",
    content:
      "A digital marketing agency helps businesses reach and engage customers through online channels. Depending on the business, this can include SEO, paid advertising, social media marketing, content, website development and conversion optimisation. Sunrisers Digital Hub helps businesses plan and coordinate these activities around clear goals.",
  },
  {
    value: "item-2",
    trigger:
      "Which digital marketing services does Sunrisers Digital Hub offer?",
    content:
      "Our service areas include digital marketing, SEO, website design and development, creative design, and IT and digital solutions. The right combination depends on your audience, current online presence and business objectives.",
  },
  {
    value: "item-3",
    trigger: "How long does SEO take to show results?",
    content:
      "SEO is a gradual process. The time needed depends on your website's current condition, competition, target keywords, content quality and the work required. Some technical improvements can be made quickly, while meaningful organic growth usually requires consistent work and monitoring over time.",
  },
  {
    value: "item-4",
    trigger: "Do you manage Google Ads and social media campaigns?",
    content:
      "We can plan and manage paid digital campaigns across relevant platforms, including search and social channels. Campaign scope, platforms and budgets are agreed based on your audience and objectives.",
  },
  {
    value: "item-5",
    trigger: "Can you redesign or develop our business website?",
    content:
      "Yes. We provide website design and development focused on responsive layouts, clear navigation, useful content and conversion paths. Project scope is shaped around your requirements, content and functionality.",
  },
  {
    value: "item-6",
    trigger: "Do you work with businesses outside Bangalore?",
    content:
      "Sunrisers Digital Hub is based in Bangalore and can discuss projects with businesses in other locations. The suitable engagement depends on the services required, target market and project scope.",
  },
  {
    value: "item-7",
    trigger:
      "Can you guarantee first-page Google rankings or AI recommendations?",
    content:
      "No responsible agency can guarantee a specific Google ranking or an AI platform recommendation. Search results change and depend on many factors. We focus on sound optimisation, useful content, technical quality and transparent performance reviews.",
  },
  {
    value: "item-8",
    trigger: "How do we get started?",
    content:
      "Start by sharing your website, business goals and the areas you want to improve. We can discuss your current situation and identify the next practical steps.",
  },
];

export default function Faqs() {
  return (
    <section className={"pt-14 space-y-6"}>
      <h2 className="text-3xl text-center sm:text-4xl font-extrabold text-foreground tracking-tight">
        Frequently Asked <span className="text-primary">Questions</span>
      </h2>
      <Accordion
        type="single"
        collapsible
        defaultValue="item-1"
        className="max-w-xl mx-auto"
      >
        {items.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
