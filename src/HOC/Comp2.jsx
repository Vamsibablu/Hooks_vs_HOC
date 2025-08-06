import { forwardRef } from "react";
import withDimension from "./WithDimention";
const Comp2 = (props, ref) => {
  return (
    <div ref={ref} className="comp2">
      Hey I am comp2 width: {props.width}
    </div>
  );
};

export default withDimension(forwardRef(Comp2));
