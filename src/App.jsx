import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [currentImage, setCurrentImage] = useState(0);

  const prevClick = () => {
    if (currentImage === 0) {
      setCurrentImage(data.length - 1);
    } else {
      setCurrentImage((currentImage - 1) % data.length);
    }
  };

  const nextClick = () => {
    setCurrentImage((currentImage + 1) % data.length);
  };

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    let timer = setTimeout(() => {
      nextClick();
    }, 3000);
    return () => clearTimeout(timer);
  }, [currentImage]);

  return (
    <>
      <div className="imageCarousel">
        <button className="prev" onClick={prevClick}>
          {"<"}
        </button>
        {data &&
          data.map((item, i) => {
            return <img src={item.image} alt={item.category} key={item.id} className={currentImage === i ? "img" : "hide"} />;
          })}
        <button className="next" onClick={nextClick}>
          {">"}
        </button>
      </div>
    </>
  );
}

export default App;
