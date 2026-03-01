import Profile from "./components/ProfileCard";
import "./components/profile.css";

function App() {
  function clicker() {
    console.log(1);
  }
  return (
    <div className="App">
      <Profile name="Kaniz Fatma" age={20} profession="Student" key={33}>
        {/* <button onClick={clicker}>Click Me</button>
        <button>Click Me</button>
        <button>Click Me</button> */}
      </Profile>
      <Profile name="Zinat Fatma" age={17} profession="Student"/>
      <Profile name="Saleha Naaz" age={13} profession="Student"/>
    </div>
  );
}

export default App;
