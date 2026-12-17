const HIGHLIGHTS = [
  {
    num: "01",
    title: "Near Real-Time Tracking Updates",
    body: "Powered by FedEx official data push, upgrade from hourly polling to near real-time proactive status notifications—keeping customers informed and reducing repeat inquiries.",
  },
  {
    num: "02",
    title: "Officially Authorized & Trusted Data",
    body: "As one of FedEx's largest officially authorized and compliant partners, 17TRACK guarantees compliant data sourcing with higher accuracy and reliability for trusted logistics visibility.",
  },
  {
    num: "03",
    title: "Proactive Exception Alerts",
    body: "Proactively monitor transit exceptions, delivery delays, and Estimated Delivery Date (EDD) changes with timely push alerts, enabling teams to intervene early and communicate proactively.",
  },
  {
    num: "04",
    title: "Upgraded Proof of Delivery (POD)",
    body: "Access enhanced Proof of Delivery (POD) including delivery photos, with GPS location verification on eligible parcels—bringing full delivery transparency for verification and dispute resolution.",
  },
];

/** FedEx Official Partnership — placed below Enterprise */
export default function FedExOfficial() {
  return (
    <section
      className="api-fedex"
      id="fedex-official"
      aria-labelledby="api-fedex-title"
    >
      <div className="api-wrap">
        <div className="api-fedex-head">
          <span className="api-fedex-pill">FedEx Official Partner</span>
          <h2 className="api-h2" id="api-fedex-title">
            FedEx Official API Data · Upgraded Logistics Visibility
          </h2>
          <p className="api-fedex-sub">
            Access FedEx officially authorized data through 17TRACK for timelier
            parcel updates, earlier transit alerts, and verifiable final delivery.
          </p>
        </div>

        <div className="api-fedex-pricing">
          <div className="api-fedex-rate">
            <span className="api-fedex-rate-label">Standard List Price</span>
            <strong className="api-fedex-rate-num">5</strong>
            <span className="api-fedex-rate-unit">Credits / Tracking</span>
          </div>
          <div className="api-fedex-note">
            <p>
              Billed by actual tracking volume · Officially compliant data
              integration
            </p>
            <p>
              For detailed billing rules and onboarding plans, please contact our
              support team or your account manager.
            </p>
          </div>
        </div>

        <ul className="api-fedex-grid">
          {HIGHLIGHTS.map((item) => (
            <li className="api-fedex-card" key={item.num}>
              <span className="api-fedex-num" aria-hidden="true">
                {item.num}
              </span>
              <div className="api-fedex-card-body">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="api-fedex-cta">
          <div className="api-fedex-cta-copy">
            <h3>Explore FedEx Official API Integration</h3>
            <p>
              Contact our official support team or your account manager for
              detailed pricing, onboarding steps, and trial access.
            </p>
          </div>
          <div className="api-fedex-cta-actions">
            <button type="button" className="api-fedex-btn api-fedex-btn--solid">
              Contact Support
            </button>
            <button type="button" className="api-fedex-btn api-fedex-btn--ghost">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
