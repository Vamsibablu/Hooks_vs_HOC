import { useEffect, useRef, useState } from "react";

export default function useDimentions() {
  const compRef = useRef();
  const [width, setWidth] = useState(null);
  const [height, setHeight] = useState(null);
  useEffect(() => {
    if (compRef.current) {
      setWidth(compRef.current.offsetWidth);
      setHeight(compRef.current.offsetHeight);
    }
  }, []);
  return { width, compRef };
}
