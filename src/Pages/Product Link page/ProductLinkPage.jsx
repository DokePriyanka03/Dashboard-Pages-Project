import { useState } from "react";
import { FiCopy } from "react-icons/fi";
import "./ProductLinkPage.scss";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb.jsx";


const ProductLinkPage = () => {
  const [product, setProduct] = useState("Amrutam Nari Sondarya Malt");

  const productData = {
    name: "Amrutam Nari Sondarya Malt",
    image:
      "https://i.ytimg.com/vi/E26Tb5qDZn4/mqdefault.jpg",
    link: "https://www.amrutam.global//nari-sondarya-malt?",
    coupon: "AMU7382478",
    referral: 255,
    orders: 55,
    revenue: "5,540",
    totalLinks: 5,
  };

  return (
    <div className="product-page">
       <Breadcrumb
  paths={[
    { label: "Affiliate", to: "/affiliate" },
    { label: "Referral Tool", to: "/affiliate/referral" },
    { label: "Amrutam Nari Sondarya Malt" }
  ]}
/>
        


     

      <div className="card product-select-card">
        <label>Enter the name of Product <span className="required">*</span></label>

        <select
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        >
          <option>Amrutam Nari Sondarya Malt</option>
          <option>Amrutam Ultra Hair Oil</option>
          <option>Amrutam Skincare Pack</option>
        </select>

        <p className="hint">Enter or select the name of the product you want to refer to your patient.</p>
      </div>

      <div className="card product-details-card">
        <img className="product-img" src={productData.image} alt="Product" />

        <div className="details">

          <label>Product Link</label>
          <div className="input-row">
            <input type="text" value={productData.link} readOnly />
            <button className="btn green">Copy</button>
          </div>

          <label>Product Coupon Code</label>
          <div className="input-row">
            <input type="text" value={productData.coupon} readOnly />
            <button className="btn green">Copy</button>
          </div>

          <p className="note">
            Note: Share this Link/Coupon with your patient.  
            For every purchase someone makes using your Link/Coupon. You get credit.
          </p>
        </div>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <p>Total Referral</p>
          <h2>{productData.referral}</h2>
        </div>

        <div className="kpi-card">
          <p>Total Orders</p>
          <h2>{productData.orders}</h2>
        </div>

        <div className="kpi-card">
          <p>Total Revenue</p>
          <h2>{productData.revenue}</h2>
        </div>

        <div className="kpi-card">
          <p>Total Link/Coupon</p>
          <h2>{productData.totalLinks}</h2>
        </div>
      </div>

      <div className="card cart-card">
        <label>Cart Discount</label>
        <div className="input-row">
          <input type="text" value="DRLIAM2374" readOnly />
          <button className="btn green">Copy</button>
        </div>

        <p className="note">
          Note: Share this Link/Coupon with your patient.  
          For every purchase someone makes using your Link/Coupon. You get credit.
        </p>
      </div>
    </div>
  );
};

export default ProductLinkPage;
