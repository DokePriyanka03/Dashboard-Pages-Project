import "./ReferralTool.scss";
import { useNavigate } from "react-router-dom";


const ReferralTool = () => {
  const navigate = useNavigate();

  const goToCouponPage = () => {
    navigate("/Affiliate/product-link");
  };

  return (
    <div className="referral-page">
      <div className="card-section">
        <h3>Product Link/Coupon</h3>

        <label>Enter the name of Product <span className="required">*</span></label>

        <div className="input-row">
          <input
            type="text"
            placeholder="Enter or select the name of product you want to refer"
          />
          <button className="btn green" onClick={goToCouponPage} >Get</button>
        </div>
      </div>

      <div className="card-section">
        <h3>Cart Discount</h3>

        <div className="input-row">
          <input type="text" value="DRLIAM2374" readOnly />
          <button className="btn green">Copy</button>
        </div>

        <p className="note">
          Note: Share this Link/Coupon with your patient.
          For every purchase someone makes using your Link/Coupon, you get credit.
        </p>
      </div>
    </div>
  );
};

export default ReferralTool;
