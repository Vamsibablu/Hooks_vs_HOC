import Comp1 from "./HOC/Comp1";
import Comp2 from "./HOC/Comp2";
import Comp3 from "./Hooks/Comp3";

export default function App() {
  return (
    <>
      <div className="App">
        <Comp1 />
        <Comp2 />
      </div>
      {/* Using Hooks */}
      <div className="App">
        <Comp3 />
      </div>
    </>
  );
}
