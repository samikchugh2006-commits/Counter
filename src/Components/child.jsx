import { useContext } from "react";
import { MyContext } from "./Context";

function Child() {
  const value = useContext(MyContext);

  return (
    <div>
      <h2>Child Component</h2>
      <p>{value}</p>
    </div>
  );
}

export default Child;