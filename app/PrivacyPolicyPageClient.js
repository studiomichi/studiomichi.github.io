'use client';

const trackEvent = (action, category, extraData = {}) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', action, {
    event_category: category,
    page_path: window.location.pathname,
    ...extraData,
  });
};

export default function PrivacyPolicyPageClient() {
  return (
    <section className="page page-privacy-policy">
      <div className="section-header">
        <p className="eyebrow">Effective Date: December 23rd, 2026</p>
        <h1>Privacy Policy</h1>
        <p>
          Studio Michi (&quot;we&quot;, &quot;us&quot; or &quot;our&quot;) values your privacy and is committed to protecting the personal information you share with us.
          This Privacy Policy explains how we collect, use, and protect your information when you visit our website, place an order, submit an inquiry, or otherwise interact with us.
        </p>
      </div>

      <div className="content-stack">
        <h2 className="card-heading">Information We Collect</h2>
        <p>When you use one of our inquiry forms, the website creates a draft email in your email application. The website does not submit the form to a server or store the form information in a website database. You choose whether to send the draft through your email application.</p>
        <p>If you send the draft email, we may receive and retain the following information:</p>
        <ul>
          <li>Name and contact details</li>
          <li>Email address</li>
          <li>Phone number</li>
          <li>Delivery address and delivery instructions, if provided</li>
          <li>Event, flower order, color, budget, or other details you provide</li>
          <li>Communications you send to us by email</li>
        </ul>
        <p>The website also uses Google Analytics to collect basic website usage information, such as pages visited, clicks, visit duration, browser and device information, and approximate geographic location. Google Analytics may use cookies or similar technologies. We do not use Google Analytics to identify individual visitors.</p>

        <h2 className="card-heading">How We Use Your Information</h2>
        <p>We use information received by email to respond to inquiries, prepare proposals, coordinate orders or event services, arrange delivery or pickup, communicate with you, and maintain relevant business records. We use Google Analytics information to understand website usage and improve the website.</p>

        <h2 className="card-heading">Sharing Information</h2>
        <p>We do not sell or rent your personal information. We may share information with trusted third-party services when necessary to operate our business, including:</p>
        <ul>
          <li>Google Analytics for website usage analytics</li>
          <li>Your email application or email provider when you send an inquiry email</li>
          <li>Venmo or Zelle when you choose to make a payment through either service</li>
        </ul>
        <p>We do not collect or process payment details through this website. Venmo and Zelle handle payment information under their own privacy policies and terms. We only receive the payment details those services provide to us, such as your name, payment amount, and any message included with the payment.</p>

        <h2 className="card-heading">Cookies and Analytics Choices</h2>
        <p>Google Analytics may set cookies or use similar technologies. You can control cookies through your browser settings or use Google&apos;s available analytics opt-out tools. Blocking cookies may affect website analytics but does not prevent you from using the site or submitting an inquiry email.</p>

        <h2 className="card-heading">Data Retention</h2>
        <p>Form information is not stored by the website. Information received by email is retained only as long as reasonably necessary to respond to your inquiry, fulfill an order or event agreement, maintain business records, or meet applicable legal, accounting, or recordkeeping requirements. Google Analytics data is retained according to Google&apos;s analytics settings and policies.</p>

        <h2 className="card-heading">Data Security</h2>
        <p>We take reasonable measures to protect information received by email from unauthorized access, disclosure, alteration, or destruction. However, no method of electronic transmission or storage is completely secure, and we cannot guarantee absolute security. Your email application and email provider are responsible for the security of messages sent through their services.</p>

        <h2 className="card-heading">Your Rights</h2>
        <p>You may:</p>
        <ul>
          <li>Choose not to provide certain personal information, though this may limit our ability to respond to your inquiry or complete an order.</li>
          <li>Request access to personal information we received from you by email.</li>
          <li>Request corrections or updates to that information.</li>
          <li>Request deletion of that information, subject to applicable legal, accounting, or recordkeeping requirements.</li>
        </ul>
        <p>To make a request, email us at the address below. We may need to verify your identity before completing your request. We will respond as required by applicable law.</p>

        <h2 className="card-heading">Children&apos;s Privacy</h2>
        <p>Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children.</p>

        <h2 className="card-heading">Changes to this Policy</h2>
        <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.</p>

        <h2 className="card-heading">Contact Us</h2>
        <p>If you have questions about this Privacy Policy or how your information is handled, please contact us at <a href="mailto:studiomichico@gmail.com?subject=Privacy%20Policy%20Inquiry" onClick={() => trackEvent('external_link_click_PrivacyPolicyInquiry', 'external_link', { destination: 'mailto:studiomichico@gmail.com?subject=Privacy%20Policy%20Inquiry' })}>studiomichico@gmail.com</a>.</p>
      </div>
    </section>
  );
}
