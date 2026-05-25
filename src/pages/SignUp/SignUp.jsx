import "./SignUp.css";
import React, { useState, useEffect, useRef } from "react";
import githubicon from "../../../resources/github.svg";
import { auth, githubProvider, db } from "../../firebase";
import { signInWithPopup } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const [password, setPassword] = useState("");
  const [lowerCaseChar, setLowerCaseChar] = useState(false);
  const [upperCaseChar, setUpperCaseChar] = useState(false);
  const [oneNumber, setOneNumber] = useState(false);
  const [oneSpecialChar, setOneSpecialChar] = useState(false);
  const [eightChars, setEightChars] = useState(false);

  const passwordRef = useRef(null);
  const navigate = useNavigate();
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  const [username, setUsername] = useState("");
  const [pendingUser, setPendingUser] = useState(null);

  const handleGithubSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, githubProvider);
      const userDoc = await getDoc(doc(db, "users", result.user.uid));
      if (userDoc.exists() && userDoc.data().username) {
        navigate("/portfolio");
      } else {
        setPendingUser(result.user);
        setShowUsernameModal(true);
      }
    } catch (error) {
      console.error("GitHub sign-in error:", error.message);
    }
  };

  const handleUsernameSubmit = async () => {
    if (!username.trim()) return;
    try {
      await setDoc(doc(db, "users", pendingUser.uid), {
        username: username.trim(),
      });
      navigate("/portfolio");
    } catch (error) {
      console.error("Error saving username:", error.message);
    }
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  useEffect(() => {
    setLowerCaseChar(/[a-z]/.test(password));
    setUpperCaseChar(/[A-Z]/.test(password));
    setOneNumber(/[0-9]/.test(password));
    setOneSpecialChar(/[^A-Za-z0-9]/.test(password));
    setEightChars(password.length >= 8);
  }, [password]);

  return (
    <div className="signUpContainer">
      <div className="leftRectangle">
        <span className="firstText">Easy Portfolio for Developer</span>
        <span className="secondText">
          As a web developer, having a portfolio is essential for showcasing
          your technical skills and attracting potential clients. A portfolio is
          a museum of your work, with past tech stacks, case studies, and your
          work history.
        </span>
      </div>
      <div className="signUpFormContainer">
        <div className="signUpLabels">
          <span className="createAccountLabel">Create your account</span>
          <div className="enterFieldsBelowMessage">
            Enter the fields below to get started
          </div>
        </div>

        <div className="signUpForm">
          <div className="githubButton" onClick={handleGithubSignIn}>
            <img style={{ marginRight: "5px" }} src={githubicon} />
            Sign in with Github
          </div>
          <span className="orText">or</span>
          <input className="email" type="text" placeholder="Enter email" />
          <input
            type="text"
            className="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Enter password"
          />

          <div className="passwordRequirementsContainer">
            <div className="passwordRequirementCont">
              <div
                className="checkedRadio"
                style={{ backgroundColor: lowerCaseChar ? "blue" : "grey" }}
              >
                &#10003;
              </div>
              <span>one lowercase character</span>
            </div>
            <div className="passwordRequirementCont">
              <div
                className="checkedRadio"
                style={{ backgroundColor: upperCaseChar ? "blue" : "grey" }}
              >
                &#10003;
              </div>
              <span>one uppercase character</span>
            </div>
            <div className="passwordRequirementCont">
              <div
                className="checkedRadio"
                style={{ backgroundColor: oneNumber ? "blue" : "grey" }}
              >
                &#10003;
              </div>
              <span>one number</span>
            </div>
            <div className="passwordRequirementCont">
              <div
                className="checkedRadio"
                style={{ backgroundColor: oneSpecialChar ? "blue" : "grey" }}
              >
                &#10003;
              </div>
              <span>one special character</span>
            </div>
            <div className="passwordRequirementCont">
              <div
                className="checkedRadio"
                style={{ backgroundColor: eightChars ? "blue" : "grey" }}
              >
                &#10003;
              </div>
              <span>8 character minimum</span>
            </div>
          </div>
          <div className="createAccountButton">Create Account</div>
          <div style={{ marginTop: "5px" }}>
            Already have an account?{" "}
            <span style={{ color: "#6466E9" }}>Log in</span>
          </div>
        </div>
      </div>
      {showUsernameModal && (
        <div className="modalOverlay">
          <div className="modalBox">
            <h2>Set your username</h2>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <button onClick={handleUsernameSubmit}>Confirm</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SignUp;
