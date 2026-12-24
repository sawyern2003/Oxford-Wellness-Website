import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { CONSULTATION_WHATSAPP_MESSAGE, whatsappHref } from "@/lib/whatsapp";
import { useSEO } from "@/hooks/useSEO";
import { useBreadcrumbSchema } from "@/hooks/useBreadcrumbSchema";
import { useJsonLdSchema, createMedicalClinicSchema, createFAQPageSchema } from "@/hooks/useJsonLdSchema";
import { isPainRoute } from "@/lib/brand";
import JotformEmbed from "@/components/contact/JotformEmbed";
import ParkingMap from "@/components/contact/ParkingMap";
import "./clinic-folio.css";

const PARKING_FAQ = {
  q: "Is there parking?",
  a: "There's no clinic car park, and the Belsyre Court courtyard is private. Free short-stay bays are available on Bevington Road (max 2 hours, right beside the clinic) and on Winchester Road nearby. Please always check the sign by the bay on the day, as rules vary and can change.",
};

const fieldStyle =
  "h-11 rounded-none border-0 border-b border-primary/40 bg-transparent px-0 text-base shadow-none focus-visible:ring-primary";

function ClinicDetails() {
  return (
    <dl className="grid gap-6 text-sm leading-relaxed text-muted-foreground">
      <div>
        <dt className="mb-1 font-serif text-3xl text-primary">Belsyre Court</dt>
        <dd>
          Second floor, 57 Woodstock Road
          <br />
          Oxford OX2 6HJ, United Kingdom
        </dd>
      </div>
      <div>
        <dt className="mb-1 font-serif text-3xl text-primary">Hours</dt>
        <dd>
          Monday, Thursday, Friday, Saturday, Sunday 9:00 to 19:00
          <br />
          Closed Tuesday and Wednesday
        </dd>
      </div>
      <div className="flex flex-col items-start gap-2 text-primary">
        <dt className="sr-only">Call or email</dt>
        <dd>
          <a href="tel:+44-7739-309380" className="clinic-link">
            07739 309380
          </a>
        </dd>
        <dd>
          <a href="mailto:info@theoxfordwellnessdoctor.com" className="clinic-link [overflow-wrap:anywhere]">
            info@theoxfordwellnessdoctor.com
          </a>
        </dd>
      </div>
    </dl>
  );
}

export default function Contact() {
  const [location] = useLocation();
  const pain = isPainRoute(location);

  useBreadcrumbSchema(
    pain
      ? [
          { name: "The Oxford Pain Doctor", path: "/oxford-pain-doctor" },
          { name: "Contact", path: "/oxford-pain-doctor/contact" },
        ]
      : [{ name: "Contact", path: "/contact" }],
  );
  useSEO(
    pain
      ? {
          title: "Contact The Oxford Pain Doctor | Chronic Pain Consultation Oxford",
          description:
            "Enquire about a chronic pain consultation with Dr Richard Sawyer in Oxford. Call 07739 309380 or send a message.",
          canonical: "https://www.theoxfordwellnessdoctor.com/oxford-pain-doctor/contact",
        }
      : {
          title: "Contact The Oxford Wellness Doctor | Book Consultation Oxford",
          description:
            "Book your women's health & medical aesthetics consultation in Oxford. Now at Belsyre Court. Call 07739 309380 or email. Open Monday, Thursday, Friday, Saturday, Sunday 9:00 to 19:00.",
          canonical: "https://www.theoxfordwellnessdoctor.com/contact",
        },
  );

  useJsonLdSchema(
    pain ? createFAQPageSchema([PARKING_FAQ]) : [createMedicalClinicSchema(), createFAQPageSchema([PARKING_FAQ])],
    pain ? "contact-faq-schema" : "contact-page-schemas",
  );
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: pain ? "Chronic pain consultation" : "",
    message: "",
    gdprConsent: false,
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const subject = params.get("subject");
    if (subject) {
      setFormData((prev) => ({ ...prev, subject }));
    } else if (pain) {
      setFormData((prev) => ({ ...prev, subject: prev.subject || "Chronic pain consultation" }));
    }
  }, [pain]);

  useEffect(() => {
    if (window.location.hash !== "#parking") return;
    const el = document.getElementById("parking");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
  }, [location]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      setStatus("success");
      setFormData({ firstName: "", lastName: "", email: "", subject: "", message: "", gdprConsent: false });
      window.location.href = "/thank-you";
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "Failed to send message. Please try again.");
    }
  };

  return (
    <div className="home-paper clinic-folio folio-contact">
      <div className="container-page">
        <header className="relative mb-12 text-center md:mb-20">
          <div className="mx-auto md:w-[62%]">
            <h1 className="mb-5">
              {pain ? (
                "Contact"
              ) : (
                <>
                  Contact <em>the clinic</em>
                </>
              )}
            </h1>
            <p className="mx-auto max-w-[51ch] text-[15px] leading-relaxed text-muted-foreground md:text-base">
              {pain
                ? "Send a message about a chronic pain consultation with Dr Richard Sawyer. Replies are usually within one working day."
                : "Need help choosing an appointment with Dr Inga? Call or send an enquiry. Replies are usually within one working day."}
            </p>
            <a
              className="js-call-cta mt-5 inline-block font-serif text-4xl leading-tight underline decoration-primary/30 decoration-1 underline-offset-8 hover:decoration-primary md:text-5xl"
              href="tel:+447739309380"
            >
              07739 309380
            </a>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm font-medium">
              <a href="#enquiry" className="clinic-link">
                {pain ? "Send a message" : "Send an enquiry"}
              </a>
              {!pain && (
                <>
                  <a
                    className="js-whatsapp-cta clinic-link"
                    href={whatsappHref(CONSULTATION_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                  <Link href="/book" className="js-book-cta clinic-link">
                    Book online
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="folio-street">
            <img src="/images/visit/chestnut-576.webp" alt="" width={576} height={560} className="folio-plate" />
            <img
              src="/images/visit/frontage.webp"
              alt="Belsyre Court on Woodstock Road"
              width={1024}
              height={768}
              className="folio-plate"
            />
          </div>
          <address className="mx-auto mt-4 text-sm not-italic leading-relaxed md:mt-10 md:w-[54%]">
            Belsyre Court, 57 Woodstock Road, Oxford OX2 6HJ
            <a href="#parking" className="clinic-link mx-auto mt-2 block w-fit font-medium">
              Directions and parking
            </a>
          </address>
        </header>

        <section id="enquiry" className="scroll-mt-28 border-t border-primary/25 pt-8 md:pt-12">
          {pain ? (
            <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
              <div>
                <h2 className="mb-6">
                  Send <em>a message</em>
                </h2>

                {status === "success" ? (
                  <div
                    role="status"
                    className="flex flex-col items-center justify-center py-12 text-center space-y-4"
                    data-testid="success-message"
                  >
                    <CheckCircle className="w-16 h-16 text-green-600" />
                    <h3>Message Sent</h3>
                    <p className="text-muted-foreground">
                      Thank you for your enquiry. We will get back to you as soon as possible.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="clinic-link mt-4 text-sm"
                      data-testid="button-send-another"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    {status === "error" && (
                      <div
                        role="alert"
                        className="flex items-center space-x-2 border-l border-red-600 pl-4"
                        data-testid="error-message"
                      >
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                        <p className="text-red-700 text-sm">{errorMessage}</p>
                      </div>
                    )}

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="firstName" className="text-sm text-muted-foreground">
                          First name
                        </label>
                        <Input
                          id="firstName"
                          autoComplete="given-name"
                          name="firstName"
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className={fieldStyle}
                          placeholder="Jane"
                          data-testid="input-first-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="lastName" className="text-sm text-muted-foreground">
                          Last name
                        </label>
                        <Input
                          id="lastName"
                          autoComplete="family-name"
                          name="lastName"
                          required
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className={fieldStyle}
                          placeholder="Doe"
                          data-testid="input-last-name"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm text-muted-foreground">
                        Email
                      </label>
                      <Input
                        id="email"
                        autoComplete="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={fieldStyle}
                        placeholder="jane@example.com"
                        data-testid="input-email"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm text-muted-foreground">
                        Treatment interest
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className={fieldStyle}
                        placeholder={
                          pain ? "e.g. Chronic pain consultation" : "e.g. Menopause Consultation, Dermal Fillers"
                        }
                        data-testid="input-subject"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm text-muted-foreground">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`${fieldStyle} min-h-[100px] resize-y`}
                        placeholder="How can we help you?"
                        data-testid="input-message"
                      />
                    </div>

                    <div className="space-y-3">
                      <label className="flex items-start gap-3 cursor-pointer group" data-testid="label-gdpr">
                        <input
                          type="checkbox"
                          required
                          checked={formData.gdprConsent}
                          onChange={(e) => setFormData({ ...formData, gdprConsent: e.target.checked })}
                          className="mt-1 w-4 h-4 flex-shrink-0 border-border accent-primary"
                          data-testid="input-gdpr-consent"
                        />
                        <span className="text-xs text-muted-foreground leading-relaxed">
                          I consent to {pain ? "The Oxford Pain Doctor" : "The Oxford Wellness Doctor"} processing my
                          personal data to respond to this enquiry, in accordance with the{" "}
                          <a
                            href="/privacy-policy"
                            className="text-primary hover:underline"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Privacy Policy
                          </a>
                          . I understand I can withdraw consent at any time by contacting the clinic.{" "}
                          <span className="text-red-500">*</span>
                        </span>
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={status === "sending" || !formData.gdprConsent}
                      className="clinic-action disabled:cursor-not-allowed disabled:opacity-60"
                      data-testid="button-submit"
                    >
                      {status === "sending" ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="w-4 h-4 motion-safe:animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        "Send Enquiry"
                      )}
                    </button>
                  </form>
                )}
              </div>

              <ClinicDetails />
            </div>
          ) : (
            <>
              <h2 className="mb-3">
                Send <em>an enquiry</em>
              </h2>
              <JotformEmbed />
            </>
          )}
        </section>

        <ParkingMap companion={pain ? undefined : <ClinicDetails />} />

        <section className="mt-16 grid gap-5 md:grid-cols-[1fr_2fr]" aria-labelledby="parking-heading">
          <h2 id="parking-heading">Parking</h2>
          <div className="max-w-2xl">
            <p className="text-[15px] text-muted-foreground leading-relaxed mb-5">
              There's no clinic car park, and the Belsyre Court courtyard is private. The nearest street parking:
            </p>
            <ul className="space-y-4 mb-5">
              <li className="text-[15px] text-muted-foreground leading-relaxed">
                <span className="font-medium text-foreground">Bevington Road</span>, right beside Belsyre Court (2 to 4
                min walk): free short-stay bays, max 2 hours, 8am–6.30pm. Some bays are permit-only.
              </li>
              <li className="text-[15px] text-muted-foreground leading-relaxed">
                <span className="font-medium text-foreground">Winchester Road</span> (about 5 min walk north): free
                short-stay bays of 1, 2 or 3 hours depending on the bay, Mon to Sat 8am–6.30pm. Some bays are resident
                permit-only.
              </li>
            </ul>
            <p className="text-[15px] text-muted-foreground leading-relaxed">
              Short-stay bays need no ticket as long as you keep to the time limit. Please always check the sign by the
              bay on the day, as rules vary and can change.
            </p>
          </div>
        </section>

        <section
          className="mt-12 grid gap-5 border-t border-primary/20 pt-10 md:grid-cols-[1fr_2fr]"
          aria-labelledby="contact-faq-heading"
        >
          <h2 id="contact-faq-heading">
            Frequently <em>asked questions</em>
          </h2>
          <div className="max-w-2xl">
            <h3 className="mb-3">{PARKING_FAQ.q}</h3>
            <p className="text-[15px] text-muted-foreground leading-relaxed">{PARKING_FAQ.a}</p>
          </div>
        </section>

        <div className="mt-20 text-center md:mt-28">
          <h2 className="mb-3 italic">{pain ? "Ready to enquire?" : "Ready to book?"}</h2>
          <p className="text-muted-foreground text-[15px] mb-6">
            {pain
              ? "Send a message using the form above, or call the clinic directly."
              : "Book a consultation online when it suits you."}
          </p>
          {pain ? (
            <a href="#enquiry" className="clinic-action">
              Send a message <ArrowRight aria-hidden size={18} />
            </a>
          ) : (
            <Link href="/book" className="js-book-cta clinic-action">
              Book a consultation <ArrowRight aria-hidden size={18} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
