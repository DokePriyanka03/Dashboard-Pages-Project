// App.jsx
import Sidebar from "./Components/Sidebar/Sidebar";
import Header from "./Components/Header/Header";
import AppRouter from "./Router/AppRouter";
import "./App.css";

const App = () => {
  return (
    <div className="layout-wrapper">
      <Sidebar />

      <div className="main-area">
        <Header />
        <main className="content-area">
          <AppRouter />
        </main>
      </div>
    </div>
  );
};

export default App;
