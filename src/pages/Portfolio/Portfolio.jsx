import SingleProject from "../SingleProject/SingleProject";
import "./Portfolio.css";
import { FaEnvelope } from "react-icons/fa";

function Portfolio() {
  return (
    <>
      <div className="coverImage"></div>
      <div className="informationContainer">
        <h1 className="fullName">Zarko Nikolic</h1>
        <div className="jobTitle">Full Stack Developer</div>
        <div className="contactContainer">
          <button className="contactButton">
            <FaEnvelope /> Contact
          </button>
        </div>
        <label className="bioLabel">Bio</label>
        <div className="bio">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book. It has survived not only
          five centuries, but also the leap into electronic typesetting,
          remaining essentially unchan
        </div>

        <div className="projectLabel">Projects</div>

        <div className="projectsContainer">
          <SingleProject
            title="My Music Project"
            description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a ga"
          />
          <SingleProject
            title="Portfolio Project"
            description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a ga"
          />
        </div>
      </div>
    </>
  );
}
export default Portfolio;
