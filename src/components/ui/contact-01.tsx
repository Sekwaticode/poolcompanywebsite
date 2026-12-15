import ContactInfo from "@/components/ui/contact-01-utils/contact-info";
import ContactForm from "@/components/ui/contact-01-utils/contact-form";

const Contact = () => {
  return (
    // Every "Request a Quote" button on the page scrolls here.
    <section id="quote" aria-labelledby="contact-heading" className="scroll-mt-24 py-20 text-neutral-900 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-12 content-center justify-between gap-y-12 md:gap-y-0">
          <div className="col-span-12 w-full md:col-span-6">
            <ContactInfo />
          </div>
          <div className="col-span-1 hidden md:block"></div>
          <div className="col-span-12 w-full md:col-span-5">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
