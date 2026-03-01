import Profile from "./components/ProfileCard";
import "./components/profile.css";

function App() {
  return (
    <div className="App">
      <Profile name={"Name: Kaniz Fatma"} age={"Age: 20"} profession={"Profession: Student"}/>
      <Profile name={"Name: Zinat Fatma"} age={"Age: 17"} profession={"Profession: Student"}/>
      <Profile name={"Name: Saleha Naaz"} age={"Age: 13"} profession={"Profession: Student"}/>
    </div>
  );
}

export default App;
