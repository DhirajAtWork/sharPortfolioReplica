import { useState } from "react";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { PiLinkSimpleBold, PiFolderOpenDuotone } from "react-icons/pi";
import { HiOutlineDocumentText } from "react-icons/hi2";
import { IoMailOpenOutline } from "react-icons/io5";

import "./App.css";
import PageLayout from "./components/PageLayout";
import About from "./components/About";
import Link from "./components/Link";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Faq from "./components/Faq";

function App() {
  let [isOpen, setIsOpen] = useState(false);
  let [currentId, setCurrentId] = useState("");

  let handleOnClick = (e) => {
    let clickedCurrentId = e.target.id;
    let audio = new Audio("./sounds/open.wav");
    audio.play();
    console.log(clickedCurrentId);
    setCurrentId(clickedCurrentId);
    setIsOpen(true);
  };

  let handleClose = () => {
    let audio = new Audio("./sounds/close.mp3");
    audio.play();
    setIsOpen(false);
  };

  let renderPage = () => {
    switch (currentId) {
      case "about":
        return <About handleClose={handleClose} />;
      case "link":
        return <Link handleClose={handleClose} />;
      case "work":
        return <Work handleClose={handleClose} />;
      case "contact":
        return <Contact handleClose={handleClose} />;
      case "faq":
        return <Faq handleClose={handleClose} />;
    }
  };

  return (
    <>
      <div className="container">
        <PageLayout
          markerText="Home"
          closeOption={false}
          handleClose={handleClose}
        >
          <div className="content-container">
            <h1>
              hi! <span>i'm dhiraj</span>
            </h1>
            <p>illustrator , animator and developer</p>
          </div>
          <div className="buttons">
            <button onClick={handleOnClick} id="about" className="btn about">
              <span id="about">
                <IoMdInformationCircleOutline id="about" />
              </span>
              <p id="about">about</p>
            </button>
            <button onClick={handleOnClick} id="link" className="btn">
              <span id="link">
                <PiLinkSimpleBold id="link" />
              </span>
              <p id="link">link</p>
            </button>
            <button onClick={handleOnClick} id="work" className="btn">
              <span id="work">
                <PiFolderOpenDuotone id="work" />
              </span>
              <p id="work">work</p>
            </button>
            <button onClick={handleOnClick} id="faq" className="btn">
              <span id="faq">
                <HiOutlineDocumentText id="faq" />
              </span>
              <p id="faq">faq</p>
            </button>
            <button onClick={handleOnClick} id="contact" className="btn">
              <span id="contact">
                <IoMailOpenOutline id="contact" />
              </span>
              <p id="contact">contact</p>
            </button>
          </div>
        </PageLayout>

        {isOpen && renderPage()}
      </div>
    </>
  );
}

export default App;
