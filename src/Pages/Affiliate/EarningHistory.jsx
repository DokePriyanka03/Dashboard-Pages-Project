import "./EarningHistory.scss";
import { FiRefreshCcw } from "react-icons/fi"; // Refresh
import { FiFilter } from "react-icons/fi"; 
import image from "/src/assets/images/product1.jpg"     // Filter



const EarningHistory = () => {
  const data = [
    {
      id: 1,
      product: "Amrutam Nari Sondarya Malt",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyjRNQIF0SN-fUvKUSiivlNS567Nj0dxhGbw&s",
      date: "19 Oct, 2024",
      time: "04 : 10 PM",
      coupon: "AMU2344",
      commission: "15%",
      earning: "INR 120",
      status: "Paid"
    },
    {
      id: 2,
      product: "Amrutam Nari Sondarya Malt",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyjRNQIF0SN-fUvKUSiivlNS567Nj0dxhGbw&s",
      date: "19 Oct, 2024",
      time: "05 : 10 PM",
      coupon: "AMU2344",
      commission: "15%",
      earning: "INR 112",
      status: "Paid"
    },
    {
      id: 3,
      product: "Amrutam Nari Sondarya Malt",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyjRNQIF0SN-fUvKUSiivlNS567Nj0dxhGbw&s",
      date: "18 Oct, 2024",
      time: "06 : 10 PM",
      coupon: "AMU2344",
      commission: "25%",
      earning: "INR 82",
      status: "Pending"
    },
  ];

  return (
    <div className="earning-history-page">

      <div className="breadcrumb">
        <span>Affiliate</span>
        <span className="arrow">›</span>
        <span>Earning History</span>
      </div>

      <div className="earning-card">
        <div className="header-row">
          <h3>Earning History</h3>

          <div className="controls">
            <input type="text" placeholder="Search here" className="search" />

            <button className="icon-btn">
              <FiRefreshCcw />
            </button>

            <button className="icon-btn">
            </button>

            <button className="icon-btn">
              <FiFilter />
            </button>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th></th>
              <th>S. No.</th>
              <th>Product Name</th>
              <th>Date</th>
              <th>Time</th>
              <th>Coupon/Link</th>
              <th>Commission</th>
              <th>Earning</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => (
              <tr key={item.id}>
                <td>
                  <input type="checkbox" />
                </td>
                <td>{index + 1}.</td>

                <td className="product-cell">
                  <img src={item.image} alt="product" />
                  <span>{item.product}</span>
                  {index === 0 && <span className="new-badge">New</span>}
                </td>

                <td>{item.date}</td>
                <td>{item.time}</td>
                <td>{item.coupon}</td>
                <td>{item.commission}</td>
                <td>{item.earning}</td>

                <td className={`status ${item.status.toLowerCase()}`}>
                  {item.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="pagination">
          <span>Rows per page: 8</span>

          <div className="paging">
            <button>{"<"}</button>
            <span>1–8 of 80</span>
            <button>{">"}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningHistory;
