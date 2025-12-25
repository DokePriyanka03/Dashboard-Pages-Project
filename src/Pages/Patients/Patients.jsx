import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import "./Patients.scss";

const Patients = () => {
  return (
    <div className="patients-page">
      
      <Breadcrumb
        paths={[
          { label: "Main", to: "/" },
          { label: "Patients" }
        ]}
      />

      <div className="page-header">
        <h2>Patients</h2>
        <input type="text" placeholder="Search patient..." />
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Patient Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>1</td>
              <td>Anjali Mishra</td>
              <td>anjali@mail.com</td>
              <td>9876543210</td>
              <td>Female</td>
              <td>28</td>
              <td className="active">Active</td>
            </tr>

            <tr>
              <td>2</td>
              <td>Sumit Patel</td>
              <td>smith@mail.com</td>
              <td>9904552132</td>
              <td>Male</td>
              <td>34</td>
              <td className="inactive">Inactive</td>
            </tr>

            <tr>
              <td>3</td>
              <td>Alok Kumar</td>
              <td>alok@mail.com</td>
              <td>8808901212</td>
              <td>Male</td>
              <td>30</td>
              <td className="active">Active</td>
            </tr>

            <tr>
              <td>4</td>
              <td>Mohit Sharma</td>
              <td>mohit@mail.com</td>
              <td>9603049559</td>
              <td>Male</td>
              <td>35</td>
              <td className="inactive">Inactive</td>
            </tr>

            <tr>
              <td>5</td>
              <td>Tina Mehta</td>
              <td>tina@mail.com</td>
              <td>8888943232</td>
              <td>Female</td>
              <td>25</td>
              <td className="active">Active</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Patients;
