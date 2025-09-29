import companyLogo from "./assets/veloxLogoLight.png";
import "./App.css";

function App() {
  return (
    <>
      <div>
        <a href="http://150.242.18.30:48097" target="_blank">
          <img src={companyLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>
        <span
          style={{
            color: "#E82717",
            fontSize: "60px",
            fontFamily: "Arial, sans-serif",
            fontWeight: "bold",
            textShadow: "2px 2px 4px #000000",
          }}
        >
          ESMS
        </span>{" "}
        <br /> Employee Schedule Management System
      </h1>
      <div>
        <p>Velox Automation</p>
      </div>
    </>
  );
}

export default App;
