import "./Dashboard.scss";
import AffiliateIntroModal from "../../Components/Modals/AffiliateIntroModal";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("affiliateIntroSeen");

    if (!seen) {
      setShowModal(true);
      localStorage.setItem("affiliateIntroSeen", "true");
    }
  }, []);
  return (

    <div className="dashboard-page">

      <div className="tabs">
        {showModal && (
          <AffiliateIntroModal onClose={() => setShowModal(false)} />
        )}
        <button className="tab">Today So Far</button>
        <button className="tab">Week So Far</button>
        <button className="tab active">Month So Far</button>
        <button className="tab">Custom</button>
      </div>



      <div className="cards">
        <div className="card">
          <p>Total Coupons Clicks</p>
          <h2>255 <span>/month</span></h2>
        </div>

        <div className="card">
          <p>Total Orders</p>
          <h2>55 <span>/month</span></h2>
        </div>

        <div className="card">
          <p>Total Revenue</p>
          <h2>5,540 <span>/month</span></h2>
        </div>

        <div className="card">
          <p>Total Link/Coupon</p>
          <h2>5 <span>/month</span></h2>
        </div>
      </div>

      <div className="table-wrapper">
        <div className="table-header">
          <h3>Referral Overview</h3>
          <input type="text" placeholder="Search here" />
        </div>

        <table>
          <thead>
            <tr>
              <th>S. No.</th>
              <th>Product Name</th>
              <th>Date</th>
              <th>Time</th>
              <th>Coupon</th>
              <th>Commission</th>
              <th>Clicks</th>
              <th>Orders</th>
              <th>Revenue</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>1</td>
              <td>Andrea Lalema</td>
              <td>19 Oct 2024</td>
              <td>04:10 PM</td>
              <td>AMU2344</td>
              <td>15%</td>
              <td>2</td>
              <td>2</td>
              <td>345</td>
            </tr>

            <tr>
              <td>2</td>
              <td>Smith Bruklin</td>
              <td>19 Oct 2024</td>
              <td>05:10 PM</td>
              <td>AMU2344</td>
              <td>15%</td>
              <td>4</td>
              <td>4</td>
              <td>564</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
