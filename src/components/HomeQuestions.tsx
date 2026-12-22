import { Plus } from "lucide-react";
import { CustomButton, ReviewButton } from "@/components/Review";

const questions = [
  {
    question: "Do I need a whole new website?",
    answer: (
      <>
        Sometimes a clearer service page or a shorter quote form is enough. I’ll show you three changes you can try on your current site. No sales call or obligation.
        <br />
        <ReviewButton inline />
      </>
    ),
  },
  {
    question: "Can I hire you for a different project?",
    answer: (
      <>
        Yes. The €2,500 offer covers the Local Enquiry System. I quote separately for personal websites, club sites and custom software. You can get in touch with just an idea.
        <br />
        <CustomButton />
      </>
    ),
  },
  {
    question: "What do you need from me?",
    answer: "Tell me which jobs you want and where you work. I’ll need photos of recent jobs, reviews you have permission to use and access to the accounts we’re setting up or updating.",
  },
  {
    question: "Who writes the content for my website?",
    answer: "I do. We’ll spend 45 minutes talking about your business, the jobs you want and the areas you cover. I’ll write the pages and send them to you for approval.",
  },
  {
    question: "What if I don’t like the design?",
    answer: "You’ll see the homepage before I build the rest of the site. If you’re still unhappy after one revision, you can walk away and I’ll refund your deposit in full.",
  },
  {
    question: "Will my customers need an app?",
    answer: "No. They can request a quote and attach photos in their browser. The alert goes to your phone, and they get a confirmation by email.",
  },
  {
    question: "Do I need to pay for Google Ads?",
    answer: "No. Our family roofing business received 45 website quote requests in a year with €0 spent on Google Ads. Your results will depend on local demand, competition and how easily customers can find you.",
  },
  {
    question: "Will I own the website?",
    answer: "Yes. You own the website and accounts. You can manage them yourself, hire someone else or keep working with me.",
  },
  {
    question: "What will I pay after launch?",
    answer: "There’s no required monthly fee from me. Allow for domain renewal and any paid services you choose, such as business email. Care costs €99 a month. Growth costs €349 a month. I quote separately for custom automation.",
  },
];

export function HomeQuestions() {
  return (
    <section className="wrap split services" id="faq" aria-labelledby="faq-title">
      <div>
        <div className="label">Common questions</div>
        <h2 id="faq-title">Before you <em>decide.</em></h2>
      </div>
      <div>
        {questions.map(({ question, answer }) => (
          <details key={question} className="group border-b border-line last:border-0">
            <summary className="flex cursor-pointer items-center justify-between gap-3 py-3">
              {question}
              <Plus className="shrink-0 transition-transform group-open:rotate-45 group-open:text-blue" aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
