import PropTypes from "prop-types";
import { useEffect } from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import './Header.css';
export const Header = (props) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    props.onLogout();
  };
  useEffect(() => {
    if (!props.user) {
      props.getUser();
    }
  });
  return (
    <header
    
      className= "header"
      //style={{ borderBottom: "1px solid gray" }}
    >

      <h1>Welcome {props.user?.username}</h1>
      {props.user ? (
        <div>
          <Button onClick={() => handleLogout()}>Logout</Button>
        </div>
      ) : (
        <div>
          <Button onClick={() => navigate("/login")}>Login</Button>
        </div>
      )}
    </header>
  );
};

Header.propTypes = {
  user: PropTypes.object,
  onLogout: PropTypes.func.isRequired,
  getUser: PropTypes.func.isRequired,
};
