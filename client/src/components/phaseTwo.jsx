import { useEffect, useState } from "react";
import API from "../API/API.mjs";
import Dropdown from "react-bootstrap/Dropdown";
import PropTypes from "prop-types";
import { Button } from "react-bootstrap";

export const PhaseTwo = (props) => {
  const [proposals, setProposals] = useState();
  useEffect(() => {
    API.getPreferenceProposals().then((proposals) => {
      setProposals(proposals);
    });
  }, []);
  const handleVote = (proposal_id, vote) => {
    API.votePreference(proposal_id, vote).then(() => {
      API.getPreferenceProposals().then((proposals) => {
        setProposals(proposals);
      });
    });
  };
  return (
    <div>
      <h1 className="zero">step Two</h1>
      <table className="table">
        <thead>
          <tr className="table-danger">
            <th scope="col"> Cost</th>
            <th scope="col">Description</th>
            <th scope="col">Your Preference</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {proposals &&
            proposals.map((proposal) => (
              <tr key={proposal.id}>
                <td>{proposal.estimated_cost}</td>
                <td>{proposal.description}</td>
                <td>{proposal.vote}</td>
                <td>
                  <div className="d-flex justify-content-around">
                    <Dropdown>
                      <Dropdown.Toggle
                        variant="success"
                        id="dropdown-basic"
                        disabled={props.user.id == proposal.user_id}
                      >
                        Vote
                      </Dropdown.Toggle>

                      <Dropdown.Menu>
                        <Dropdown.Item
                          onClick={() => handleVote(proposal.id, 1)}
                        >
                          1
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => handleVote(proposal.id, 2)}
                        >
                          2
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => handleVote(proposal.id, 3)}
                        >
                          3
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                    <Button
                      className="btn btn-danger"
                      onClick={() => handleVote(proposal.id, 0)}
                      disabled={
                        props.user.id == proposal.user_id || proposal.vote == 0
                      }
                    >
                      revoke vote
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      {props.user && props.user.role === "admin" && (
        <div>
          <Button onClick={() => props.changePhase()}>Change Phase</Button>
        </div>
      )}
    </div>
  );
};

PhaseTwo.propTypes = {
  user: PropTypes.object,
  changePhase: PropTypes.func.isRequired,
};
