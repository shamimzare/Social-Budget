import { Form, Button } from "react-bootstrap";
import API from "../API/API.mjs";
import { useState } from "react";
import PropTypes from "prop-types";
import './PhaseZero.css';

export const PhaseZero = (props) => {
  const [budget, setBudget] = useState();
  const defineBudget = (e) => {
    e.preventDefault();
    if(budget>0)
    API.defineBudget(budget).then(() => {
      props.phaseCheck();
    });
  };
  return (
    <div className="d-flex justify-content-center">
      <div>
        <h1 className="zero" >step  Zero</h1>
        {props.user && props.user.role === "admin" && (
          <div>
            <h2>Allocate Budget</h2>
            <p>Budget for Next step  to be Set by Admins</p>
            <Form onSubmit={defineBudget}>
              <Form.Group>
                <Form.Label>Budget (EUR)</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Enter budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                />
              </Form.Group>
              <Button variant="primary" type="submit" className="mt-4">
                Submit
              </Button>
            </Form>
          </div>
        )}
        {props.user && props.user.role === "member" && (
          <div>
            <h2>Pending Admin's Budget Definition</h2>
          </div>
        )}
      </div>
    </div>
  );
};

PhaseZero.propTypes = {
  user: PropTypes.oneOfType([PropTypes.object, PropTypes.oneOf([null])]),
  phaseCheck: PropTypes.func.isRequired,
};
