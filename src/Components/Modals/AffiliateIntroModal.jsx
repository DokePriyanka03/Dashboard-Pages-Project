import "./AffiliateIntroModal.scss";

const AffiliateIntroModal = ({ onClose }) => {
  return (
    <div className="affiliate-modal-overlay">
      <div className="affiliate-modal">
        <button className="close-btn" onClick={onClose}>×</button>

        <img
          src="https://elements-resized.envatousercontent.com/elements-cover-images/76a8cdf5-c398-40a6-9d2e-2332b7311f9c?w=433&cf_fit=scale-down&q=85&format=auto&s=a72d4e81445f81c3f0e346919f608589d3f376b01b69a3bd9a20559e89e25fe2"
          alt="Affiliate Intro"
          className="modal-image"
        />

        <h2>Introducing Affiliate Earnings</h2>

        <p>
          Start earning by recommending Amrutam products in your patient
          routines.
          <br />
          Get commissions for every successful referral through your unique
          link or coupon.
        </p>

        <button className="get-started-btn" onClick={onClose}>
          Get Started
        </button>
      </div>
    </div>
  );
};

export default AffiliateIntroModal;
