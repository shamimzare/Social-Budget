import { useEffect, useState } from "react";
import API from "../API/API.mjs";
import PropTypes from "prop-types";

export const PhaseThree = (props) => {
  const [approvedProposals, setApprovedProposals] = useState();
  const [unapprovedProposals, setUnapprovedProposals] = useState();
  useEffect(() => {
    API.getAllProposals().then((proposals) => {
      setApprovedProposals(proposals.approvedProposals);
      setUnapprovedProposals(proposals.nonApprovedProposals);
    });
  }, []);
  const handleRestart = () => {
    API.restartVoting().then(() => {
      props.phaseCheck();
    });
  };
  return (
    <div>
      <h1 className="zero">Phase Three</h1>
      <h2>Approved Proposals</h2>
      <table className="table">
        <thead>
          <tr className="table-danger">
            <th scope="col">User</th>
            <th scope="col"> Cost</th>
            <th scope="col">Total Score</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {approvedProposals &&
            approvedProposals.map((proposal) => (
              <tr key={proposal.id}>
                <td>{proposal.user_username}</td>
                <td>{proposal.estimated_cost}</td>
                <td>{proposal.total_score}</td>
                <td>{proposal.description}</td>
              </tr>
            ))}
        </tbody>
      </table>

      {props.user && unapprovedProposals && unapprovedProposals.length > 0 && (
        <div>
          <h2>Unapproved Proposals</h2>
          <table className="table">
            <thead>
              <tr className="table-danger" >
                <th scope="col">Estimated Cost</th>
                <th scope="col">Total Score</th>
                <th scope="col">Description</th>
              </tr>
            </thead>
            <tbody>
              {unapprovedProposals.map((proposal) => (
                <tr key={proposal.id}>
                  <td>{proposal.estimated_cost}</td>
                  <td>{proposal.total_score}</td>
                  <td>{proposal.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {props.user && props.user.role === "admin" && (
        <button className="btn btn-primary" onClick={() => handleRestart()}>
          Restart
        </button>
      )}
    </div>
  );
};
PhaseThree.propTypes = {
  user: PropTypes.object,
  phaseCheck: PropTypes.func.isRequired,
};
