import { siteConfig } from "../data/siteConfig";

export function BookingForm() {
  return (
    <form className="booking-form" onSubmit={(event) => event.preventDefault()}>
      <div className="field-pair">
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" />
        </label>
        <label>
          Phone
          <input type="tel" name="phone" placeholder="(555) 000-0000" />
        </label>
      </div>
      <label>
        Email
        <input type="email" name="email" placeholder="you@example.com" />
      </label>
      <label>
        Vehicle make/model
        <input type="text" name="vehicle" placeholder="2024 BMW M3" />
      </label>
      <div className="field-pair">
        <label>
          Service interest
          <select name="service" defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {siteConfig.services.map((service) => (
              <option key={service.title}>{service.title}</option>
            ))}
          </select>
        </label>
        <label>
          Preferred date
          <input type="date" name="date" />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" rows={5} placeholder="Tell us about paint condition, goals, timeline, or photos you can send." />
      </label>
      <button type="submit">Request My Free Quote</button>
      <p>No pressure. We’ll recommend the right service for your vehicle.</p>
    </form>
  );
}
