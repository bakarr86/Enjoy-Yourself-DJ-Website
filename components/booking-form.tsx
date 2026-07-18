"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { packages } from "@/data/packages";
import { services } from "@/data/services";
import {
  BUDGET_RANGES,
  CONTACT_METHODS,
  EVENT_TYPES,
  SETTING_TYPES,
  VENUE_TYPES,
  type BookingInput,
  type BookingResponse,
} from "@/features/bookings/booking-schema";

type SubmitState =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "error"; message: string; fieldErrors?: Record<string, string[]> };

const steps = ["Contact", "Event", "Venue", "Experience", "Review"] as const;

function text(data: FormData, name: string) {
  const value = data.get(name);
  return typeof value === "string" ? value : "";
}

export function BookingForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [submitState, setSubmitState] = useState<SubmitState>({ type: "idle" });
  const [selectedServices, setSelectedServices] = useState<string[]>(["DJ + MC"]);
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [formStartedAt] = useState(() => Date.now());
  const [review, setReview] = useState<Record<string, string>>({});

  const progress = useMemo(() => `${((step + 1) / steps.length) * 100}%`, [step]);

  function toggleService(name: string) {
    setSelectedServices((current) =>
      current.includes(name)
        ? current.filter((service) => service !== name)
        : [...current, name],
    );
  }

  function captureReview(form: HTMLFormElement) {
    const data = new FormData(form);
    setReview({
      contact: `${text(data, "fullName")} • ${text(data, "preferredContact")}`,
      event: `${text(data, "eventType")} • ${text(data, "eventDate")}`,
      schedule: `${text(data, "startTime")} to ${text(data, "endTime")}`,
      location: `${text(data, "venueName") || "Venue pending"} • ${text(data, "city")}`,
      services: selectedServices.join(", "),
      budget: text(data, "budgetRange"),
    });
  }

  function advance(event: FormEvent<HTMLButtonElement>) {
    setSubmitState({ type: "idle" });
    const form = event.currentTarget.form;
    if (!form) return;
    const section = form.querySelector<HTMLElement>(`[data-step="${step}"]`);
    const fields = Array.from(
      section?.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        "input, select, textarea",
      ) ?? [],
    ).filter((field) => !field.disabled && field.type !== "hidden");
    const valid = fields.every((field) => field.reportValidity());

    if (step === 3 && selectedServices.length === 0) {
      setSubmitState({ type: "error", message: "Select at least one entertainment service." });
      return;
    }

    if (!valid) return;
    if (step === 3) captureReview(form);
    setStep((current) => Math.min(current + 1, steps.length - 1));
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function back() {
    setSubmitState({ type: "idle" });
    setStep((current) => Math.max(0, current - 1));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitState({ type: "submitting" });
    const data = new FormData(event.currentTarget);

    const payload: BookingInput = {
      fullName: text(data, "fullName"),
      email: text(data, "email"),
      phone: text(data, "phone"),
      preferredContact: text(data, "preferredContact") as BookingInput["preferredContact"],
      bestContactTime: text(data, "bestContactTime"),
      organizationName: text(data, "organizationName"),
      eventType: text(data, "eventType") as BookingInput["eventType"],
      eventDate: text(data, "eventDate"),
      alternateDate: text(data, "alternateDate"),
      dateFlexible: data.get("dateFlexible") === "yes",
      startTime: text(data, "startTime"),
      endTime: text(data, "endTime"),
      guestCount: Number(text(data, "guestCount")),
      guestAgeRange: text(data, "guestAgeRange"),
      venueName: text(data, "venueName"),
      city: text(data, "city"),
      venueType: text(data, "venueType") as BookingInput["venueType"],
      settingType: text(data, "settingType") as BookingInput["settingType"],
      setupTime: text(data, "setupTime"),
      powerAvailable: text(data, "powerAvailable") as BookingInput["powerAvailable"],
      accessNotes: text(data, "accessNotes"),
      venueContact: text(data, "venueContact"),
      insuranceRequired: text(data, "insuranceRequired") as BookingInput["insuranceRequired"],
      services: selectedServices,
      packagePreference: text(data, "packagePreference"),
      budgetRange: text(data, "budgetRange") as BookingInput["budgetRange"],
      musicStyle: text(data, "musicStyle"),
      mustPlay: text(data, "mustPlay"),
      doNotPlay: text(data, "doNotPlay"),
      cleanMusic: text(data, "cleanMusic") as BookingInput["cleanMusic"],
      culturalDetails: text(data, "culturalDetails"),
      mcNeeds: text(data, "mcNeeds"),
      themeColors: text(data, "themeColors"),
      keyMoments: text(data, "keyMoments"),
      eventVision: text(data, "eventVision"),
      logisticsNotes: text(data, "logisticsNotes"),
      howHeard: text(data, "howHeard"),
      consent: true,
      marketingConsent: data.get("marketingConsent") === "yes",
      website: text(data, "website"),
      formStartedAt,
      idempotencyKey,
    };

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "idempotency-key": idempotencyKey,
        },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as BookingResponse;

      if (!response.ok || !result.ok) {
        throw Object.assign(
          new Error(result.ok ? "We could not submit your request." : result.error.message),
          { fieldErrors: result.ok ? undefined : result.error.fieldErrors },
        );
      }

      router.push(`/booking/thank-you?ref=${encodeURIComponent(result.data.referenceCode)}`);
    } catch (error) {
      const typedError = error as Error & { fieldErrors?: Record<string, string[]> };
      setSubmitState({
        type: "error",
        message: typedError.message || "Something went wrong. Please call 404-491-3731.",
        fieldErrors: typedError.fieldErrors,
      });
    }
  }

  const fieldError = (name: string) =>
    submitState.type === "error" ? submitState.fieldErrors?.[name]?.[0] : undefined;

  return (
    <form className="booking-form" onSubmit={submitBooking} ref={formRef} noValidate>
      <div className="booking-progress" aria-label={`Step ${step + 1} of ${steps.length}`}>
        <div className="progress-topline">
          <span>Step {step + 1} of {steps.length}</span>
          <strong>{steps[step]}</strong>
        </div>
        <div className="progress-track"><span style={{ width: progress }} /></div>
        <ol className="progress-labels" aria-hidden="true">
          {steps.map((label, index) => <li className={index <= step ? "is-current" : ""} key={label}>{label}</li>)}
        </ol>
      </div>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <section className={step === 0 ? "form-step is-active" : "form-step"} data-step="0">
        <div className="form-heading">
          <span>01</span>
          <div><h2>Who are we planning with?</h2><p>We only use this information to respond to your event request.</p></div>
        </div>
        <div className="field-grid">
          <label><span>Your full name *</span><input name="fullName" autoComplete="name" required aria-describedby={fieldError("fullName") ? "fullName-error" : undefined} />{fieldError("fullName") && <small id="fullName-error" className="field-note">{fieldError("fullName")}</small>}</label>
          <label><span>Organization or planner name</span><input name="organizationName" autoComplete="organization" placeholder="Optional" /></label>
          <label><span>Email address *</span><input name="email" type="email" autoComplete="email" required /></label>
          <label><span>Mobile phone *</span><input name="phone" type="tel" autoComplete="tel" placeholder="(404) 555-0123" required /></label>
          <label><span>Best way to reach you *</span><select name="preferredContact" required defaultValue="Text message">{CONTACT_METHODS.map((method) => <option key={method}>{method}</option>)}</select></label>
          <label><span>Best time to contact</span><input name="bestContactTime" placeholder="Weekdays after 5 PM" /></label>
        </div>
      </section>

      <section className={step === 1 ? "form-step is-active" : "form-step"} data-step="1">
        <div className="form-heading">
          <span>02</span>
          <div><h2>Tell us what you’re celebrating.</h2><p>The schedule and crowd help us recommend the right setup.</p></div>
        </div>
        <div className="field-grid">
          <label><span>Event type *</span><select name="eventType" required defaultValue=""><option value="" disabled>Select an event type</option>{EVENT_TYPES.map((type) => <option key={type}>{type}</option>)}</select></label>
          <label><span>Event date *</span><input name="eventDate" type="date" min={new Date().toISOString().slice(0, 10)} required /></label>
          <label><span>Alternate date</span><input name="alternateDate" type="date" min={new Date().toISOString().slice(0, 10)} /></label>
          <label><span>Estimated guest count *</span><input name="guestCount" type="number" min="1" max="5000" placeholder="150" required /></label>
          <label><span>Entertainment start *</span><input name="startTime" type="time" required /></label>
          <label><span>Entertainment end *</span><input name="endTime" type="time" required /></label>
          <label className="field-wide"><span>Guest age range</span><input name="guestAgeRange" placeholder="Example: mostly adults, mixed ages, grades 9–12" /></label>
        </div>
        <label className="check-row"><input name="dateFlexible" type="checkbox" value="yes" /><span>My date is flexible.</span></label>
      </section>

      <section className={step === 2 ? "form-step is-active" : "form-step"} data-step="2">
        <div className="form-heading">
          <span>03</span>
          <div><h2>Help us plan the setup.</h2><p>Venue details prevent surprises with power, access, and load-in.</p></div>
        </div>
        <div className="field-grid">
          <label><span>Venue name</span><input name="venueName" placeholder="Venue or location" /></label>
          <label><span>City or ZIP code *</span><input name="city" placeholder="Atlanta, GA" required /></label>
          <label><span>Venue type *</span><select name="venueType" required defaultValue=""><option value="" disabled>Select one</option>{VENUE_TYPES.map((type) => <option key={type}>{type}</option>)}</select></label>
          <label><span>Setting *</span><select name="settingType" required defaultValue=""><option value="" disabled>Select one</option>{SETTING_TYPES.map((type) => <option key={type}>{type}</option>)}</select></label>
          <label><span>Earliest setup/load-in time</span><input name="setupTime" type="time" /></label>
          <label><span>Reliable power near setup? *</span><select name="powerAvailable" required defaultValue="Not sure"><option>Yes</option><option>No</option><option>Not sure</option></select></label>
          <label><span>Certificate of insurance required? *</span><select name="insuranceRequired" required defaultValue="Not sure"><option>Yes</option><option>No</option><option>Not sure</option></select></label>
          <label><span>Venue contact</span><input name="venueContact" placeholder="Name, phone, or email" /></label>
          <label className="field-wide"><span>Stairs, elevators, long carries, parking, or restricted access?</span><textarea name="accessNotes" rows={3} placeholder="Tell us anything that affects equipment load-in." /></label>
          <label className="field-wide"><span>Other venue or accessibility details</span><textarea name="logisticsNotes" rows={2} placeholder="Outdoor backup plan, noise limits, guest accessibility, etc." /></label>
        </div>
      </section>

      <section className={step === 3 ? "form-step is-active" : "form-step"} data-step="3">
        <div className="form-heading">
          <span>04</span>
          <div><h2>Design the guest experience.</h2><p>Choose what you need now. We can refine everything during the follow-up.</p></div>
        </div>
        <fieldset className="service-picker">
          <legend>Which services interest you? *</legend>
          <div className="service-options">
            {services.map((service) => {
              const checked = selectedServices.includes(service.name);
              return (
                <label className={checked ? "service-option is-checked" : "service-option"} key={service.slug}>
                  <input checked={checked} name="services" onChange={() => toggleService(service.name)} type="checkbox" value={service.name} />
                  <span>{service.number}</span><strong>{service.name}</strong>
                </label>
              );
            })}
          </div>
        </fieldset>
        <div className="field-grid">
          <label><span>Package preference</span><select name="packagePreference" defaultValue="Help me choose"><option>Help me choose</option>{packages.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
          <label><span>Entertainment budget *</span><select name="budgetRange" required defaultValue=""><option value="" disabled>Select a range</option>{BUDGET_RANGES.map((range) => <option key={range}>{range}</option>)}</select></label>
          <label><span>Music styles or crowd mix</span><input name="musicStyle" placeholder="Hip-hop, R&B, Afrobeats, Latin, mixed ages…" /></label>
          <label><span>Clean/radio-edit music? *</span><select name="cleanMusic" required defaultValue="Not sure"><option>Yes</option><option>No</option><option>Some portions</option><option>Not sure</option></select></label>
          <label><span>Must-play songs or artists</span><input name="mustPlay" placeholder="Songs that make the event yours" /></label>
          <label><span>Do-not-play songs or content</span><input name="doNotPlay" placeholder="Restrictions and special requests" /></label>
          <label><span>MC involvement</span><select name="mcNeeds" defaultValue="Balanced guidance"><option>Minimal announcements</option><option>Balanced guidance</option><option>High-energy crowd engagement</option><option>Not sure yet</option></select></label>
          <label><span>Theme or colors</span><input name="themeColors" placeholder="Purple and gold, formal black tie…" /></label>
          <label className="field-wide"><span>Cultural traditions, genres, languages, or pronunciations</span><textarea name="culturalDetails" rows={3} placeholder="Share traditions, priority music, family contacts, or names we should practice." /></label>
          <label className="field-wide"><span>Key timeline moments</span><textarea name="keyMoments" rows={3} placeholder="Introductions, speeches, first dance, awards, cake, special performances…" /></label>
          <label className="field-wide"><span>What should guests remember about this event?</span><textarea name="eventVision" rows={3} placeholder="Describe the energy, theme, and feeling you want us to create." /></label>
        </div>
      </section>

      <section className={step === 4 ? "form-step is-active" : "form-step"} data-step="4">
        <div className="form-heading">
          <span>05</span>
          <div><h2>Review your request.</h2><p>Submitting checks availability. It does not charge you or confirm the date.</p></div>
        </div>
        <dl className="booking-review">
          <div><dt>Contact</dt><dd>{review.contact}</dd></div>
          <div><dt>Event</dt><dd>{review.event}</dd></div>
          <div><dt>Schedule</dt><dd>{review.schedule}</dd></div>
          <div><dt>Location</dt><dd>{review.location}</dd></div>
          <div><dt>Services</dt><dd>{review.services}</dd></div>
          <div><dt>Budget</dt><dd>{review.budget}</dd></div>
        </dl>
        <label className="field-wide review-select"><span>How did you hear about E.Y.E.?</span><select name="howHeard" defaultValue=""><option value="">Select one</option><option>Referral</option><option>Facebook or Instagram</option><option>Google search</option><option>Previous event</option><option>School or organization</option><option>Atlanta Culture</option><option>Other</option></select></label>
        <label className="consent-row"><input name="consent" type="checkbox" value="yes" required /><span>I agree that Enjoy Yourself Entertainment may contact me about this request. *</span></label>
        <label className="consent-row optional"><input name="marketingConsent" type="checkbox" value="yes" /><span>I would also like occasional E.Y.E. event updates and offers. Optional.</span></label>
        <div className="booking-assurance"><strong>No automatic charge.</strong><span>This is an availability and quote request—not a confirmed booking or payment.</span></div>
      </section>

      <div className="form-actions">
        {step > 0 && <button className="button button-quiet" type="button" onClick={back}>← Back</button>}
        {step < steps.length - 1 ? (
          <button className="button button-primary form-next" type="button" onClick={advance}>Continue <span aria-hidden="true">→</span></button>
        ) : (
          <button className="button button-primary form-next" disabled={submitState.type === "submitting"} type="submit">
            {submitState.type === "submitting" ? "Sending securely…" : "Request availability"}
          </button>
        )}
      </div>
      {submitState.type === "error" && <p className="form-error form-error-banner" role="alert">{submitState.message}</p>}
    </form>
  );
}
