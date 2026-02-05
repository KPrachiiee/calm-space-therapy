import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Do I really need therapy? Isn't this just life?",
    answer:
      "You're not alone in asking that. Many of my clients are high-functioning—deeply caring, hard-working people who have spent years managing everything on their own. But quietly, they feel exhausted, numb, or like they're going through the motions. Therapy isn't about being 'broken.' It's about creating space for you to come back to yourself, to feel more grounded in your day-to-day life, and to figure out what you need—and learn how to ask for it.",
  },
  {
    question: "What does a typical session look like?",
    answer:
      "Sessions are 50 minutes and happen weekly, especially at the start. We'll work collaboratively—some sessions may feel more structured with specific tools, while others leave room for reflection and processing. I integrate CBT, EMDR, mindfulness, and body-oriented techniques based on what fits your needs. The goal is always to help you feel more regulated, grounded, and connected.",
  },
  {
    question: "Do you offer in-person or online sessions?",
    answer:
      "Both! I offer in-person therapy from my private office in Santa Monica, California, as well as secure telehealth sessions for clients located anywhere in California. Many clients appreciate the flexibility of mixing both formats depending on their schedule and preferences.",
  },
  {
    question: "How do I know if we're a good fit?",
    answer:
      "That's exactly what the free consultation is for. During our brief call, you can share what's bringing you to therapy, ask any questions, and get a sense of whether working together feels right. There's no pressure—finding the right therapist is one of the most important factors in healing, and I want to help you find the best fit, even if it's not me.",
  },
  {
    question: "What are your rates and do you accept insurance?",
    answer:
      "I'm an out-of-network provider, which means I don't bill insurance directly. However, I can provide superbills that many clients use for partial reimbursement through their PPO plans. Please contact me for current rates and we can discuss your specific situation during the consultation.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="section-padding bg-warm-white">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-forest leading-tight mb-4">
            You might be wondering...
          </h2>
          <p className="font-body text-lg text-muted-foreground italic">
            "Do I really need therapy? Isn't this just life?"
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-sage-light rounded-xl px-6 border-none"
            >
              <AccordionTrigger className="font-heading text-lg md:text-xl text-forest text-left py-5 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="font-body text-muted-foreground leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
