'use client';

import { useEffect, useRef, useState } from 'react';
import { buildMailtoLink, studioEmailAddress } from './utils/contactEmail';

const trackEvent = (action, category, extraData = {}) => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', action, {
    event_category: category,
    page_path: window.location.pathname,
    ...extraData,
  });
};

const orderDeliveryNote = 'All orders are available for scheduled complimentary pick-up in Seattle/Central District (Wednesday - Saturday between 10am - 7pm) or delivery within 10 miles of the studio (Wednesday - Saturday between 10am - 1pm). Delivery outside of this location and time range is available for a fee (starting from $10 based on zip code).';

const preferenceNote = 'While we\'ll try to accommodate any flower preferences, the overall selection of flowers is designer\'s choice based on your color palette preferences, and seasonal and market availability. The example photos shown are for reference only on style and size. The final arrangement will be unique to your order.';

const disclaimerNote = 'Note that due to the perishable nature of our work, all sales are final.';

const budgetOptionsByArrangement = {
  'Classic bouquet': ['$100 - $150', '$150 - $200', '$200+'],
  'Signature bouquet': ['$180 - $230', '$230 - $280', '$280+'],
  'Classic arrangement': ['$100 - $150', '$150 - $200', '$200+'],
  'Signature arrangement': ['$200 - $250', '$250 - $300', '$300+'],
  'Subscription arrangement': ['$100 - $150', '$150 - $200', '$200+'],
};

const getBudgetOptions = (arrangement) =>
  budgetOptionsByArrangement[arrangement] || [
    'Select an arrangement first'
  ];

const getFulfillmentTimeDescription = (fulfillment) => {
  if (fulfillment === 'Pick-up') {
    return 'Pick-up is available near Central District (Wednesday-Saturday between 10am - 7pm).';
  }
  if (fulfillment === 'Delivery') {
    return 'Delivery is available within 10 miles of the studio (Wednesday - Saturday between 10am - 1pm). Delivery outside of this location and time range is available for a fee (starting from $10 based on zip code).';
  }
  return 'Choose pick-up or delivery to see the available time frame.';
};

const serviceItems = [
  {
    id: 'bouquets',
    title: 'Bouquets',
    intro: 'Our hand-tied bouquets feature a mix of fresh seasonal and premium blooms intentionally designed for you. Each bouquet is wrapped in water-resistant paper with a ribbon and comes in our flower bag with a water box.',
    orderNote: 'Each arrangement is made to order with fresh blooms, so we recommend placing orders at least 5 days in advance. If you need specific flowers, please order at least 3 weeks in advance.',
    bulletList: [
      { label: 'Classic (starting from $100)', text: 'Our just-because bouquet full of seasonal blooms and greenery to bring a little joy and beauty into everyday moments.' },
      { label: 'Signature (starting from $180)', text: 'Our signature bouquet featuring a beautiful mix of seasonal and premium blooms, thoughtfully designed to make someone feel truly special.' },
    ],
    images: [
      { src: '/images/orange-summer-bouquet1.jpg', alt: 'A hand-tied classic bouquet with warm-toned summer blooms wrapped in orange and cream paper with an orange ribbon. Seasonal flowers featured include orange marigolds, deep red dahlias, chocolate cosmos, orange and red rudbeckia, yellow solidago, and deep red carnations.', caption: 'Classic bouquet' },
      { src: '/images/orange-summer-bouquet3.jpg', alt: 'A hand-tied classic bouquet featuring orange marigolds, yellow and peach dahlias, yellow solidago, and peach roses wrapped in peachy and white wrapping paper and tied with a light orange ribbon.', caption: 'Classic bouquet' },
      { src: '/images/pastel-signature-bouquet.jpg', alt: 'A colorful and pastel signature bouquet full of purple delphiniums and scabiosas, pink and peach roses, pink carnations, pink lisianthus, pink-purple snapdragons, yellow billy balls, and hints of blue tweeida. All wrapped in a pink and white wrapping with pink and purple ribbons.', caption: 'Signature bouquet' },
    ],
  },
  {
    id: 'arrangements',
    title: 'Arrangements',
    intro: 'Our floral arrangements are curated for your space and moment. Each arrangement features a mix of fresh seasonal and premium blooms designed in a ceramic or glass vase.',
    orderNote: 'Each arrangement is made to order with fresh blooms, so we recommend placing orders at least 5 days in advance. If you need specific flowers, please order at least 3 weeks in advance.',
    bulletList: [
      { label: 'Classic (starting from $100)', text: 'Our classic arrangement of fresh blooms and lush greenery designed to brighten and bring an extra bit of joy to your space.' },
      { label: 'Signature (starting from $200)', text: 'Our signature arrangement is perfect if you need a bit more of a statement piece for your space or if you\'re hosting.' },
    ],
    images: [
      { src: '/images/pink-peony-arrangement.jpg', alt: 'A signature flower arrangement with romantic lush garden vibes featuring pink peonies, pink and cream ranunculus, cream and yellow butterfly ranunculus, pink sweetpea vines, and white scabiosas.', caption: 'Signature arrangement' },
      { src: '/images/dahlia-meadow-arrangement.jpg', alt: 'A classic flower arrangement giving meadowy vibes featuring flowy ferns, yellow solidago, peachy dahlias, purple campanula bellflowers, and orange-red coreopsis.', caption: 'Classic arrangement' },
      { src: '/images/orange-fall-dahlia-arrangement1.jpg', alt: 'A bright fall arrangement featuring peachy carnations and dahlias, red rosehips and pincushions, pink and peachy anthuriums, orange-red gomphrenas, and caramel antike roses in a gold compote vase.', caption: 'Signature arrangement' },
      { src: '/images/rose-dahlia-classic-arrangement.jpg', alt: 'A classic flower arrangement with a mix of peach roses, pink dahlias, pink lisianthus, purple scabiosas, peachy carnations, yellow billy balls, explosion grass and bunny tail grass.', caption: 'Classic arrangement' },
    ],
  },
  {
    id: 'subscriptions',
    title: 'Subscriptions',
    intro: 'Our monthly subscription service delivers fresh, seasonal blooms straight to your home or business. Monthly arrangements come in a vase, which we\'ll swap out each month.',
    preferenceNote: 'Subscription arrangements are designer\'s choice, guided by your color palette preferences and seasonal and market availability. The example photos shown are for reference only on style and size.',
    bulletList: [
      { label: 'Classic (starting from $100)', text: 'Our classic arrangement of fresh blooms and lush greenery designed to brighten and bring an extra bit of joy to your space.' },
    ],
    images: [
      { src: '/images/dahlia-meadow-arrangement2.jpg', alt: 'A classic flower arrangement giving meadowy vibes featuring flowy ferns, yellow solidago, peachy dahlias and purple scabiosas.', caption: 'Classic arrangement' },
      { src: '/images/fall-dahlia-arrangement.jpg', alt: 'A classic flower arrangement with orange and burgundy dahlias, marigolds and carnations.', caption: 'Classic arrangement' }
    ],
  }
];

// Returns the minimum date for flower orders (5 days from today)
function getMinimumOrderDate() {
  const date = new Date();
  date.setDate(date.getDate() + 5);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

const flowerOrderFields = [
  { name: 'name', label: 'Full name', autoComplete: 'name', required: true, description: 'We\'ll use this as the sender name for deliveries unless otherwise specified.' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true, description: 'Receipts will be sent to this email address.' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: true },
  {
    name: 'arrangement',
    label: 'Flower order',
    required: true,
    placeholder: 'Select an arrangement',
    options: [
      'Classic bouquet',
      'Signature bouquet',
      'Classic arrangement',
      'Signature arrangement',
      'Subscription arrangement',
    ],
  },
  {
    name: 'colorPreferences',
    label: 'Color preferences',
    required: true,
    placeholder: 'Select a color palette',
    options: ['Soft pastels', 'White and green', 'Monochromatic (designer\'s choice)', 'Other (please specify in additional notes)'],
  },
  {
    name: 'budget',
    label: 'Budget',
    required: true,
    placeholder: 'Select a budget range',
    getOptions: getBudgetOptions,
  },
  {
    name: 'fulfillment',
    label: 'Pick-up or delivery',
    required: true,
    gridRow: 4,
    gridColumn: 1,
    description: getFulfillmentTimeDescription,
    placeholder: 'Select pick-up or delivery',
    options: ['Pick-up', 'Delivery'],
  },
  {
    name: 'includeCard',
    label: 'Include a card?',
    gridRow: 4,
    gridColumn: 2,
    type: 'checkbox',
    showForPickup: true,
  },
  {
    name: 'date',
    label: 'Preferred pick-up or delivery date',
    gridRow: 5,
    gridColumn: 1,
    description: getFulfillmentTimeDescription,
    descriptionOnlyOnMobile: true,
    type: 'date',
    required: true,
  },
  {
    name: 'timeFrame',
    label: 'Preferred time frame',
    gridRow: 5,
    gridColumn: 2,
    description: getFulfillmentTimeDescription,
    descriptionOnlyOnMobile: true,
    placeholder: 'E.g., 11am',
    required: true,
  },
  {
    name: 'deliveryAddress',
    label: 'Delivery address',
    gridRow: 6,
    gridColumn: 1,
    autoComplete: 'street-address',
    placeholder: 'Street address, unit, city, state, zip code',
    required: true,
    showForDelivery: true,
  },
  {
    name: 'recipientName',
    label: 'Recipient name',
    gridRow: 6,
    gridColumn: 2,
    required: true,
    showForCard: true,
  },
  {
    name: 'deliveryNotes',
    label: 'Delivery notes',
    gridRow: 7,
    gridColumn: 1,
    description: "Please let us know of any special delivery instructions, such as if it's a gated community or requires a door/access code.",
    type: 'textarea',
    maxLength: 500,
    required: true,
    placeholder: 'E.g., leave at front door or frontdesk, call at door, etc.',
    showForDelivery: true,
  },
  {
    name: 'cardMessage',
    label: 'Card message',
    gridRow: 7,
    gridColumn: 2,
    type: 'textarea',
    description: 'Handwrittten message (max 200 characters) on a card to include with the flowers.',
    maxLength: 200,
    required: true,
    showForCard: true,
  },
  {
    name: 'notes',
    label: 'Additional notes or requests',
    gridRow: 8,
    gridColumn: 1,
    type: 'textarea',
    placeholder: 'Share your color preferences, the vibe you have in mind, or flower preferences. Specific flowers depend on seasonal and market availability.',
  },
  {
    name: 'referralSource',
    label: 'How did you hear about me?',
    gridRow: 8,
    gridColumn: 2,
    placeholder: 'Select an option',
    options: ['Google', 'Instagram', 'Pinterest', 'TikTok', 'Word of mouth', 'Other'],
  },
];

function ServiceCarousel({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const showPrevious = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="service-carousel">
      <div className="carousel-slides" aria-live="polite">
        {images.map((image, index) => (
          <div
            key={`${title}-${image.alt}`}
            id={`carousel-panel-${title}-${index}`}
            className="carousel-image-frame"
            role="tabpanel"
            aria-labelledby={`carousel-tab-${title}-${index}`}
            hidden={index !== activeIndex}
            aria-hidden={index !== activeIndex}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
            <div className="carousel-caption">{image.caption}</div>
          </div>
        ))}
      </div>

      <div className="carousel-controls">
        <button type="button" className="carousel-button" onClick={showPrevious} aria-label={`Show previous ${title} image`}>
          ←
        </button>

        <div className="carousel-dots" role="tablist" aria-label={`${title} image gallery`}>
          {images.map((image, index) => (
            <button
              key={image.alt}
              id={`carousel-tab-${title}-${index}`}
              type="button"
              role="tab"
              className={`carousel-dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${title} image ${index + 1}`}
              aria-selected={index === activeIndex}
              aria-controls={`carousel-panel-${title}-${index}`}
              tabIndex={index === activeIndex ? 0 : -1}
            />
          ))}
        </div>

        <button type="button" className="carousel-button" onClick={showNext} aria-label={`Show next ${title} image`}>
          →
        </button>
      </div>
    </div>
  );
}

export default function ShopFlowersPageClient() {
  const formFieldRef = useRef(null);
  const hasTrackedOrderStart = useRef(false);
  const [activeFormStep, setActiveFormStep] = useState(0);
  const [order, setOrder] = useState(
    Object.fromEntries(flowerOrderFields.map(({ name }) => [name, ''])),
  );
  const visibleOrderFields = flowerOrderFields.filter(
    (field) =>
      (!field.showForDelivery || order.fulfillment === 'Delivery') &&
      (!field.showForPickup || order.fulfillment === 'Pick-up') &&
      (!field.showForCard ||
        order.fulfillment === 'Delivery' ||
        (order.fulfillment === 'Pick-up' && order.includeCard)),
  );
  const currentFormStep = visibleOrderFields[activeFormStep];
  const formProgress = Math.round(((activeFormStep + 1) / visibleOrderFields.length) * 100);

  useEffect(() => {
    if (!window.matchMedia('(max-width: 640px)').matches) return;
    formFieldRef.current?.focus();
  }, [activeFormStep]);

  const updateOrder = (event) => {
    const { name, type, checked, value } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    if (name === 'date') {
      const selectedDay = value ? new Date(`${value}T00:00:00`).getDay() : null;
      const isUnavailable = selectedDay !== null && selectedDay <= 2;
      event.target.setCustomValidity(
        isUnavailable ? 'Please choose a Wednesday-Saturday date.' : '',
      );
      if (isUnavailable) {
        event.target.value = '';
        event.target.reportValidity();
        setOrder((currentOrder) => ({ ...currentOrder, [name]: '' }));
        return;
      }
    }
    if (!hasTrackedOrderStart.current && window.gtag) {
      hasTrackedOrderStart.current = true;
      trackEvent('start_flower_order_inquiry', 'form');
    }
    setOrder((currentOrder) => {
      const updatedOrder = { ...currentOrder, [name]: nextValue };
      if (
        name === 'arrangement' &&
        !getBudgetOptions(nextValue).includes(currentOrder.budget)
      ) {
        updatedOrder.budget = '';
      }
      return updatedOrder;
    });
  };

  const renderOrderField = (field, ref, isMobileView = false) => {
    const options = field.getOptions
      ? field.getOptions(order.arrangement)
      : field.options;
    const showDescription =
      field.description &&
      (!field.descriptionOnlyOnMobile || isMobileView);
    const description = showDescription
      ? typeof field.description === 'function'
        ? field.description(order.fulfillment)
        : field.description
      : undefined;
    const viewName = isMobileView ? 'mobile' : 'desktop';
    const labelId = `flower-order-${field.name}-${viewName}-label`;
    const descriptionId = description
      ? `flower-order-${field.name}-${viewName}-description`
      : undefined;
    const isPickupCardField =
      order.fulfillment === 'Pick-up' && order.includeCard;
    const isPickupWithoutCard =
      order.fulfillment === 'Pick-up' && !order.includeCard;
    const gridRow =
      isPickupCardField && field.name === 'recipientName'
        ? 7
        : isPickupCardField && field.name === 'cardMessage'
          ? 7
          : isPickupWithoutCard &&
              (field.name === 'notes' || field.name === 'referralSource')
            ? 7
          : field.gridRow;
    const gridColumn =
      isPickupCardField && field.name === 'recipientName'
        ? 1
        : isPickupCardField && field.name === 'cardMessage'
          ? 2
          : field.gridColumn;

    return (
      <label
        className={`events-field ${field.type === 'checkbox' ? 'events-field-checkbox' : ''}`}
        key={field.name}
        style={
          !isMobileView && gridRow
            ? { gridRow, gridColumn }
            : undefined
        }
      >
      <span id={labelId}>
        {field.label}
        {field.required && <span aria-hidden="true"> *</span>}
      </span>
      {description && (
        <small id={descriptionId} className="events-field-description">
          {description}
        </small>
      )}
      {options ? (
        <select
          ref={ref}
          name={field.name}
          value={order[field.name]}
          onChange={updateOrder}
          required={field.required}
          aria-labelledby={labelId}
          aria-describedby={descriptionId}
        >
          <option value="" disabled>{field.placeholder}</option>
          {options.map((option) => (
            <option value={option} key={option}>{option}</option>
          ))}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea
          ref={ref}
          name={field.name}
          value={order[field.name]}
          onChange={updateOrder}
          rows="5"
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          required={field.required}
          aria-labelledby={labelId}
          aria-describedby={descriptionId}
        />
      ) : (
        <input
          ref={ref}
          name={field.name}
          type={field.type || 'text'}
          autoComplete={field.autoComplete}
          min={field.type === 'date' ? getMinimumOrderDate() : undefined}
          value={field.type === 'checkbox' ? undefined : order[field.name]}
          checked={
            field.type === 'checkbox' ? Boolean(order[field.name]) : undefined
          }
          onChange={updateOrder}
          maxLength={field.maxLength}
          placeholder={field.placeholder}
          required={field.required}
          aria-labelledby={labelId}
          aria-describedby={descriptionId}
        />
      )}
      </label>
    );
  };

  const handleOrderSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    if (isMobile) {
      if (!formFieldRef.current?.reportValidity()) return;
      if (activeFormStep < visibleOrderFields.length - 1) {
        setActiveFormStep((currentStep) => currentStep + 1);
        return;
      }
    } else {
      const invalidField = Array.from(
        form.querySelectorAll(
          '.events-form-desktop input, .events-form-desktop select, .events-form-desktop textarea',
        ),
      ).find((field) => !field.checkValidity());

      if (invalidField) {
        invalidField.reportValidity();
        return;
      }
    }

    // Flower order inquiry email body
    const body = [
      `Name/sender: ${order.name}`,
      `Email: ${order.email}`,
      `Phone: ${order.phone}`,
      `Flower order: ${order.arrangement}`,
      `Color preferences: ${order.colorPreferences}`,
      `Budget: ${order.budget}`,
      `Pick-up or delivery: ${order.fulfillment}`,
      ...(order.fulfillment === 'Delivery'
        ? [
          `Delivery address: ${order.deliveryAddress}`,
          `Delivery notes: ${order.deliveryNotes}`,
          `Recipient name: ${order.recipientName}`,
          `Card message: ${order.cardMessage}`,
        ]
        : []),
      ...(order.fulfillment === 'Pick-up'
        ? [
          `Include a card: ${order.includeCard ? 'Yes' : 'No'}`,
          ...(order.includeCard
            ? [
              `Recipient name: ${order.recipientName}`,
              `Card message: ${order.cardMessage}`,
            ]
            : []),
        ]
        : []),
      `Preferred date: ${order.date}`,
      `Preferred time frame: ${order.timeFrame}`,
      `Additional notes or requests: ${order.notes}`,
      `How did you hear about me?: ${order.referralSource}`,
    ].join('\n\n');

    trackEvent('submit_flower_order_inquiry', 'form', {
      flower_order: order.arrangement,
      fulfillment: order.fulfillment,
    });

    window.location.href = buildMailtoLink({
      subject: 'Flower Order Inquiry',
      body,
    });
  };

  return (
    <section className="page page-services">
      <div className="section-header">
        <p className="eyebrow">Flower offerings</p>
        <h1>Shop Flowers</h1>
        <nav className="service-nav" aria-label="Jump to service sections">
          <a href="#bouquets" className="service-pill" aria-label="Jump to bouquets section" onClick={() => trackEvent('navigation_click_bouquets', 'internal_link', { destination: '#bouquets' })}>Bouquets</a>
          <a href="#arrangements" className="service-pill" aria-label="Jump to arrangements section" onClick={() => trackEvent('navigation_click_arrangements', 'internal_link', { destination: '#arrangements' })}>Arrangements</a>
          <a href="#subscriptions" className="service-pill" aria-label="Jump to subscriptions section" onClick={() => trackEvent('navigation_click_subscriptions', 'internal_link', { destination: '#subscriptions' })}>Subscriptions</a>
        </nav>
      </div>

      <section className="events-form-section" id="flower-order" aria-labelledby="flower-order-title">
        <div className="section-header">
          <h2 id="flower-order-title">Flower order form</h2>
          <p>
            Tell us what you&apos;re looking for and we&apos;ll follow up about
            availability, payment and next steps. Orders are available for scheduled
            pick-up or delivery; delivery fees may apply.
          </p>
        </div>

        <form className="events-form" onSubmit={handleOrderSubmit} noValidate>
          <div className="events-form-desktop">
            <div className="events-form-grid">
              {visibleOrderFields.map((field) => renderOrderField(field))}
            </div>
            <div className="events-form-submit">
              <button className="button" type="submit">Prepare email</button>
              <p>
                This opens your email app with the order details for you to
                review and send. You can also email us at{' '}
                <a href={`mailto:${studioEmailAddress}`}>{studioEmailAddress}</a>.
              </p>
            </div>
          </div>

          <div className="events-form-mobile">
            <div
              className="events-form-progress-track"
              role="progressbar"
              aria-label="Flower order form progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={formProgress}
              aria-valuetext={`${formProgress}% complete`}
            >
              <span style={{ width: `${formProgress}%` }} />
            </div>
            {renderOrderField(currentFormStep, formFieldRef, true)}
            <div className="events-form-submit">
              <div className="events-form-navigation">
                {activeFormStep > 0 && (
                  <button
                    className="button events-form-back"
                    type="button"
                    onClick={() => setActiveFormStep((currentStep) => currentStep - 1)}
                  >
                    Back
                  </button>
                )}
                <button className="button" type="submit">
                  {activeFormStep === visibleOrderFields.length - 1 ? 'Prepare order email' : 'Continue'}
                </button>
              </div>
              {activeFormStep === visibleOrderFields.length - 1 && (
                <p>
                  This opens your email app with the order details for you to
                  review and send. You can also email us at{' '}
                  <a href={`mailto:${studioEmailAddress}`}>{studioEmailAddress}</a>.
                </p>
              )}
            </div>
          </div>
        </form>
      </section>
      
      <div className="service-section-list">
        {serviceItems.map((item) => (
          <article key={item.id} id={item.id} className="section-card service-detail-card">
            <div className="service-detail-copy">
              <h3>{item.title}</h3>
              <p>{item.intro} {item.preferenceNote || preferenceNote}</p>
              <br/>
              <ul>
                {item.bulletList.map((bullet) => (
                  <li key={bullet.label}>
                    <b>{bullet.label}</b>: {bullet.text}
                  </li>
                ))}
              </ul>
              <br/>
              <p>{item.orderDeliveryNote || orderDeliveryNote} {item.orderNote}</p>
              <br/>
              <p><b>{item.disclaimerNote || disclaimerNote}</b></p>
              <br/>
            </div>
            <ServiceCarousel images={item.images} title={item.title} />
          </article>
        ))}
      </div>
    </section>
  );
}
