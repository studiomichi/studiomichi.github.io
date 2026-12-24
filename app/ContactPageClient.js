'use client';

import {
  generalInquiryHref,
  studioEmailAddress,
} from './utils/contactEmail';

const trackEvent = (action, category, extraData = {}) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', action, {
    event_category: category,
    page_path: window.location.pathname,
    ...extraData,
  });
};

export default function ContactPageClient() {
  return (
    <section className="page page-contact">
      <div className="section-header">
        <p className="eyebrow">Let&apos;s talk flowers</p>
        <h1>Contact</h1>
        <p>
          For flower orders, please fill out and submit our flower order form. For any other inquiries, send us an email at <b>{studioEmailAddress}</b>. We&apos;ll get back to you within 1-3 days. For a quicker response, DM us on <b><a href="https://www.instagram.com/studiomichico/" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('external_link_click_instagram', 'external_link', { destination: 'https://www.instagram.com/studiomichico/' })}>Instagram</a></b>!
        </p>
      </div>

      <div>
        <h2 className="card-heading">For flower orders</h2>
        <p>Fill out our flower order form with your contact information, desired bouquet or arrangement style (classic or signature), any specific color/flower preferences, and your preferred pick-up or delivery date.</p>
        <a className="button contact-button" href="/shop-flowers#flower-order" aria-label="Go to the flower order form" onClick={() => trackEvent('navigation_click_flowerorder', 'internal_link', { destination: '/shop-flowers#flower-order' })}>Flower order form</a>
      </div>

      <div>
        <h2 className="card-heading">For events and gatherings</h2>
        <p>For intimate celebrations and private gatherings, please tell us about your day with our event inquiry form.</p>
        <a className="button contact-button" href="/seattle-events#event-inquiry" aria-label="Go to the event inquiry form" onClick={() => trackEvent('navigation_click_eventinquiry', 'internal_link', { destination: '/seattle-events#event-inquiry' })}>Event inquiry form</a>
      </div>

      <div>
        <h2 className="card-heading">For general inquiries</h2>
        <p>Reach out with any questions you may have.</p>
        <a className="button contact-button" href={generalInquiryHref} aria-label="Email Studio Michi with a general question" onClick={() => trackEvent('external_link_click_generalinquiry', 'external_link', { destination: generalInquiryHref })}>Email for general inquiries</a>
      </div>
    </section>
  );
}
