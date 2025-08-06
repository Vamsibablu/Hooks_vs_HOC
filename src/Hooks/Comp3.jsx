import useDimentions from "./useDimentions";

const Comp3 = () => {
  const { width, compRef } = useDimentions();
  return (
    <div ref={compRef} className="comp1">
      Hey I am comp1 width: {width}
    </div>
  );
};

export default Comp3;
