import { Link } from "react-router-dom";

function Onboarding() {
  return (
    <div className="screen center">
      <div className="illustration">📱</div>
      <h2>Get Organized Your Life</h2>
      <p>
        A simple and effective to-do list and task manager app which helps you
        manage time.
      </p>
      <Link to="/home">
        <button className="btn-primary">Get Started</button>
      </Link>
    </div>
  );
}

export default Onboarding;
