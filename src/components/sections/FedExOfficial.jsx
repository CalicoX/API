const HIGHLIGHTS = [
  {
    num: "01",
    title: "Near Real-Time Tracking Updates",
    body: "Powered by FedEx official data push, upgrade from hourly polling to near real-time proactive status notifications—keeping customers informed and reducing repeat inquiries.",
  },
  {
    num: "01",
    title: "Proactive Exception Alerts",
    body: "Proactively monitor transit exceptions, delivery delays, and Estimated Delivery Date (EDD) changes with timely push alerts, enabling teams to intervene early and communicate proactively.",
  },
  {
    num: "02",
    title: "Upgraded Proof of Delivery (POD)",
    body: "Access enhanced Proof of Delivery (POD) including delivery photos, with GPS location verification on eligible parcels—bringing full delivery transparency for verification and dispute resolution.",
  },
];

function FedExLogo() {
  return (
    <svg
      className="api-fedex-logo-fedex"
      viewBox="0 8.741 21.755 6.287"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="FedEx"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.46 8.741H10.84v2.58c-.362-.448-.981-.559-1.526-.492-.782.123-1.427.762-1.634 1.514-.254-.958-1.179-1.588-2.157-1.554-.781.009-1.6.365-1.987 1.071v-.818h-1.87v-.9h2.043v-1.4H0v6.287h1.666v-2.644h1.666a7.59 7.59 0 0 0-.082.622c-.013 1.232 1.042 2.27 2.274 2.236a2.204 2.204 0 0 0 2.157-1.432H6.254c-.14.268-.441.38-.73.36-.457.009-.83-.417-.829-.86h2.914c.083 1.027.988 1.966 2.043 1.947a1.53 1.53 0 0 0 1.19-.639v.41H12.46V8.741ZM9.954 14.072c-.54.017-.878-.552-.877-1.04-.01-.507.307-1.123.878-1.105.579-.025.871.6.845 1.103.023.501-.29 1.062-.846 1.042ZM4.743 12.41c.076-.358.403-.67.78-.663a.788.788 0 0 1 .803.663H4.743Z"
        fill="#FFFFFF"
      />
      <path
        d="M12.46 8.741h3.527v1.638h-1.912v.548h1.928v1.613h-1.904v.827h1.904v1.661H12.46V8.741ZM16.003 10.927h2.109l.763.844.74-.844h2.125l-1.815 2.047 1.83 2.054h-2.192l-.754-.86-.754.86h-2.052l1.724-2.046-1.724-2.055Z"
        fill="#FF6600"
      />
    </svg>
  );
}

function Logo17Track() {
  return (
    <svg
      className="api-fedex-logo-17"
      width="124"
      height="20"
      viewBox="0 0 124 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="17TRACK"
    >
      <g clipPath="url(#clip0_9969_16753)">
        <g clipPath="url(#clip1_9969_16753)">
          <g clipPath="url(#clip2_9969_16753)">
            <path d="M4.96667 5H0L2.3125 0H9.93333V20H4.96667V5Z" fill="#FF8C00" />
            <path
              d="M23.1749 0H11.5874V5H20.8624L13.9124 20H18.8791L28.1416 0H23.1749Z"
              fill="#FF8C00"
            />
            <path
              d="M64.5833 7.025C64.5833 4.99583 63.9708 3.40833 62.7708 2.23333C61.3791 0.833333 59.2208 0 56.0958 0H48.4208C48.3103 0 48.2043 0.0438987 48.1262 0.122039C48.048 0.200179 48.0042 0.30616 48.0042 0.416667V19.5833C48.0042 19.6938 48.048 19.7998 48.1262 19.878C48.2043 19.9561 48.3103 20 48.4208 20H52.5583C52.6688 20 52.7748 19.9561 52.8529 19.878C52.9311 19.7998 52.975 19.6938 52.975 19.5833V14.3458H56.0958C56.7324 14.3475 57.3684 14.3085 58 14.2292L59.4875 19.5833C59.5203 19.6967 59.5869 19.7974 59.6785 19.8719C59.7701 19.9464 59.8823 19.9911 60 20H64.1667C64.2185 20.0049 64.2706 19.9963 64.3181 19.9749C64.3655 19.9536 64.4066 19.9203 64.4373 19.8782C64.468 19.8362 64.4872 19.7869 64.4931 19.7352C64.499 19.6835 64.4913 19.6312 64.4708 19.5833L62.4583 12.3958C62.5583 12.3042 62.6583 12.2125 62.7542 12.1125C63.95 10.9375 64.5667 9.35 64.5667 7.32083V7.2625C64.5667 7.23333 64.5667 7.20417 64.5667 7.175C64.5667 7.14583 64.5667 7.11667 64.5667 7.0875L64.5833 7.025ZM53.025 10.0292V5H56.55C58.4292 5 59.5833 5.83333 59.5833 7.38333V7.66667C59.5833 9.12083 58.475 10.0333 56.5458 10.0333L53.025 10.0292Z"
              fill="white"
            />
            <path
              d="M85.1458 19.5833L79.8333 0.416667C79.7998 0.30136 79.7312 0.199322 79.6372 0.124674C79.5431 0.0500254 79.4282 0.00645775 79.3083 0L72.1708 0C72.0509 0.00645775 71.9359 0.0500254 71.8419 0.124674C71.7478 0.199322 71.6793 0.30136 71.6458 0.416667L66.3291 19.5833C66.3086 19.6312 66.301 19.6835 66.3069 19.7352C66.3127 19.7869 66.3319 19.8362 66.3626 19.8782C66.3933 19.9203 66.4344 19.9536 66.4818 19.9749C66.5293 19.9963 66.5815 20.0049 66.6333 20H70.7708C70.8907 19.9935 71.0056 19.95 71.0997 19.8753C71.1937 19.8007 71.2623 19.6986 71.2958 19.5833L72.1083 16.6667H79.3666L80.1791 19.5833C80.2126 19.6986 80.2812 19.8007 80.3752 19.8753C80.4693 19.95 80.5842 19.9935 80.7041 20H84.8416C84.8934 20.0049 84.9456 19.9963 84.9931 19.9749C85.0405 19.9536 85.0816 19.9203 85.1123 19.8782C85.143 19.8362 85.1622 19.7869 85.168 19.7352C85.1739 19.6835 85.1663 19.6312 85.1458 19.5833ZM73.4791 11.6667L75.6124 3.95417C75.6749 3.73333 75.7749 3.73333 75.8333 3.95417L77.9833 11.6667H73.4791Z"
              fill="white"
            />
            <path
              d="M45.9416 0H31.1333L28.8208 5H35.5916V19.5833C35.5916 19.6938 35.6355 19.7998 35.7137 19.878C35.7918 19.9561 35.8978 20 36.0083 20H40.1458C40.2563 20 40.3623 19.9561 40.4404 19.878C40.5186 19.7998 40.5625 19.6938 40.5625 19.5833V5H45.9416C46.0521 5 46.1581 4.9561 46.2363 4.87796C46.3144 4.79982 46.3583 4.69384 46.3583 4.58333V0.416667C46.3583 0.30616 46.3144 0.200179 46.2363 0.122039C46.1581 0.0438987 46.0521 0 45.9416 0Z"
              fill="white"
            />
            <path
              d="M117.196 20H123.333L116.112 10L123.333 0H117.175L110.925 8.67083V0.416667C110.925 0.30616 110.881 0.200179 110.803 0.122039C110.725 0.0438987 110.619 0 110.508 0L106.371 0C106.26 0 106.154 0.0438987 106.076 0.122039C105.998 0.200179 105.954 0.30616 105.954 0.416667V19.5833C105.954 19.6938 105.998 19.7998 106.076 19.878C106.154 19.9561 106.26 20 106.371 20H110.508C110.619 20 110.725 19.9561 110.803 19.878C110.881 19.7998 110.925 19.6938 110.925 19.5833V17.1917L113.05 14.2458L117.196 20Z"
              fill="white"
            />
            <path d="M21.8625 19.9999H26.4875V10.0166L21.8625 19.9999Z" fill="white" />
            <path
              d="M98.5002 0H91.0502C88.171 0 86.0835 1.575 86.0835 3.75V8.12083V11.9083V16.25C86.0835 18.4208 88.1668 20 91.0502 20H98.5002C101.379 20 103.467 18.4208 103.467 16.25V12.0833C103.467 11.9728 103.423 11.8668 103.345 11.7887C103.267 11.7106 103.161 11.6667 103.05 11.6667H98.9168C98.8063 11.6667 98.7003 11.7106 98.6222 11.7887C98.5441 11.8668 98.5002 11.9728 98.5002 12.0833V15H91.8793C91.6583 15 91.4463 14.9122 91.2901 14.7559C91.1338 14.5996 91.046 14.3877 91.046 14.1667V11.625V8.375V5.83333C91.046 5.61232 91.1338 5.40036 91.2901 5.24408C91.4463 5.0878 91.6583 5 91.8793 5H98.5002V7.95833C98.5002 8.06884 98.5441 8.17482 98.6222 8.25296C98.7003 8.3311 98.8063 8.375 98.9168 8.375H103.054C103.165 8.375 103.271 8.3311 103.349 8.25296C103.427 8.17482 103.471 8.06884 103.471 7.95833V3.75C103.467 1.575 101.379 0 98.5002 0Z"
              fill="white"
            />
            <path
              d="M97.675 15.0003H98.5084V14.167C98.5084 14.388 98.4206 14.6 98.2643 14.7562C98.108 14.9125 97.8961 15.0003 97.675 15.0003Z"
              fill="white"
            />
            <path
              d="M98.5001 5H97.6667C97.8878 5 98.0997 5.0878 98.256 5.24408C98.4123 5.40036 98.5001 5.61232 98.5001 5.83333V5Z"
              fill="white"
            />
          </g>
        </g>
      </g>
      <defs>
        <clipPath id="clip0_9969_16753">
          <rect width="123.333" height="20" fill="white" />
        </clipPath>
        <clipPath id="clip1_9969_16753">
          <rect width="123.333" height="20" fill="white" />
        </clipPath>
        <clipPath id="clip2_9969_16753">
          <rect width="123.333" height="20" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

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
          <div
            className="api-fedex-lockup"
            role="img"
            aria-label="FedEx × 17TRACK Official Partnership"
          >
            <FedExLogo />
            <span className="api-fedex-lockup-x" aria-hidden="true">
              <svg viewBox="0 0 12 12" fill="none">
                <path
                  d="M2.5 2.5 9.5 9.5M9.5 2.5 2.5 9.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <Logo17Track />
          </div>
          <h2 className="api-h2" id="api-fedex-title">
            FedEx Official API Data · Upgraded Logistics Visibility
          </h2>
          <p className="api-lead api-fedex-sub">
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
          {HIGHLIGHTS.map((item, index) => (
            <li className={`api-fedex-card ${index === 0 ? "api-fedex-card-primary" : "api-fedex-card-support"}`} key={`${item.num}-${item.title}`}>
              {index > 0 && (
                <span className="api-fedex-num" aria-hidden="true">
                  {item.num}
                </span>
              )}
              {index === 0 && (
                <div className="api-fedex-flow-wrap">
                  <div className="api-fedex-flow" aria-hidden="true">
                    <div className="api-fedex-flow-node api-fedex-flow-node-muted">
                    <strong>Scheduled Polling</strong>
                    <span>Hourly checks</span>
                  </div>
                  <span className="api-fedex-flow-arrow" aria-hidden="true">
                    <i>›</i><i>›</i><i>›</i>
                  </span>
                    <div className="api-fedex-flow-node api-fedex-flow-node-live">
                      <strong>Real-Time Push</strong>
                      <span>FedEx data updates</span>
                    </div>
                  </div>
                </div>
              )}
              <div className="api-fedex-card-body">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {index === 0 && (
                  <div className="api-fedex-benefits" aria-hidden="true">
                    <div><strong>Earlier visibility</strong><span>Reduce support pressure</span></div>
                    <div><strong>Faster customer updates</strong><span>Improve post-purchase experience</span></div>
                  </div>
                )}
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
            <button type="button" className="btn-switch on-dark api-fedex-btn-primary">
              <span className="btn-switch-knob" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="5" cy="12" r="1.4" fill="currentColor" opacity="0.35" />
                  <circle cx="8.2" cy="12" r="1.5" fill="currentColor" opacity="0.55" />
                  <circle cx="11.5" cy="12" r="1.6" fill="currentColor" opacity="0.8" />
                  <path
                    d="M13 7.5L18.5 12 13 16.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="btn-switch-label">Contact Support</span>
            </button>
            <button type="button" className="btn-demo api-fedex-btn-secondary">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
