import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";

const Breadcrumb = ({ paths = [] }) => {
  return (
    <div style={styles.container}>
      {paths.map((item, index) => (
        <span key={index} style={styles.item}>
          {item.to ? (
            <Link to={item.to} style={styles.link}>
              {item.label}
            </Link>
          ) : (
            <span style={styles.current}>{item.label}</span>
          )}

          {index !== paths.length - 1 && (
            <FiChevronRight style={styles.icon} />
          )}
        </span>
      ))}
    </div>
  );
};

export default Breadcrumb;

// ✅ Add the missing styles object
const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "15px 0",
    fontSize: "14px",
    color: "#777",
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  link: {
    color: "#777",
    textDecoration: "none",
  },
  current: {
    fontWeight: "600",
    color: "#000",
  },
  icon: {
    color: "#aaa",
    fontSize: "16px",
  },
};
