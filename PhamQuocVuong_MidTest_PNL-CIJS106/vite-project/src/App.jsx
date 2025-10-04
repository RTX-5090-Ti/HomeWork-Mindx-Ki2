import { useState } from "react";
import { Header } from "./components/Header/Header";
import { Content } from "./components/Content/Content";
import { myData } from "./data";
import "./App.css";

function App() {
  const items = myData.data;
  const [showMovie, setShowMovie] = useState(items[0]);
  console.log(items);
  return (
    <>
      <Header></Header>
      <Content
        // title={showMovie.movieName}
        // linkImg={showMovie.image}
        // desc={showMovie.description}
        // listMovie={items}

        listMovie={items}
        selected={showMovie}
        onSelect={setShowMovie}
      ></Content>
    </>
  );
}

export default App;
