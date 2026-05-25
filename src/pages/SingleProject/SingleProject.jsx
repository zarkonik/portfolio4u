import "./SingleProject.css";
import { FaExternalLinkAlt } from "react-icons/fa";

function SingleProject({ title, description }) {
  return (
    <>
      <div className="projectContainer">
        <img src="https://png.pngtree.com/png-clipart/20240712/original/pngtree-pop-art-dj-boy-comic-dj-music-artist-stock-png-image_15543148.png" />
        <div className="singleProjectDetails">
          <div className="title">{title}</div>
          <div className="description">{description}</div>
          <div className="Urls">
            <button className="urlButton">
              Demo URL <FaExternalLinkAlt />
            </button>
            <button className="urlButton">
              Repository URL <FaExternalLinkAlt />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default SingleProject;
