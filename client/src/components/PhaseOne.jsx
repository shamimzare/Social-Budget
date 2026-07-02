import { useEffect, useState } from "react";
import API from "../API/API.mjs";
import { Button, Form } from "react-bootstrap";
import PropTypes from "prop-types";

export const PhaseOne = (props) => {
  const [budget, setBudget] = useState();
  const [proposals, setProposals] = useState();
  const [estimatedCost, setEstimatedCost] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [proposalId, setProposalId] = useState();
  useEffect(() => {
    API.getBudgets().then((budgets) => {
      setBudget(budgets.amount);
    });
    API.getProposals().then((proposals) => {
      setProposals(proposals);
    });
  }, []);

  const addProposal = (e) => {
    e.preventDefault();
    if (estimatedCost && description && estimatedCost <= budget) {
      if (!editMode) {
        API.addProposal(estimatedCost, description).then(() => {
          API.getProposals().then((proposals) => {
            setProposals(proposals);
          });
        });
      } else {
        API.editProposal(proposalId, estimatedCost, description).then(() => {
          API.getProposals().then((proposals) => {
            setProposals(proposals);
            setEditMode(false);
          });
        });
      }
      setEstimatedCost("");
      setDescription("");
      setError("");
    } else if (estimatedCost > budget) {
      setError("Verify Cost Does Not Exceed Budget");
    } else if (!estimatedCost || !description) {
      setError("Fill In All Required Fields");
    }
  };
  const onDelete = (id) => {
    API.deleteProposal(id).then(() => {
      API.getProposals().then((proposals) => {
        setProposals(proposals);
      });
    });
  };
  const onEditClick = (proposal) => {
    setEditMode(true);
    setProposalId(proposal.id);
    setEstimatedCost(proposal.estimated_cost);
    setDescription(proposal.description);
  };
  return (
    <div className="d-flex justify-content-center">
      <div>
       <h1 className="zero" >step  One</h1>
        <h3 >You can provide three recommendations.</h3>
        <h6>Allocated Budget for This step  :  {budget} </h6>

        <h2>Proposals</h2>
        <table className="table">
          <thead>
            <tr className="table-danger" >
              <th>NO</th>
              <th>Amount</th>
              <th>Description</th>
              <th>Created at</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {proposals &&
              proposals.map((proposal, index) => (
                <tr key={proposal.id}>
                  <td>{index + 1}</td>
                  <td>{proposal.estimated_cost}</td>
                  <td>{proposal.description}</td>
                  <td>{proposal.created_at}</td>
                  <td>
                    <Button
                      variant="danger"
                      onClick={() => onDelete(proposal.id)}
                    >
                      Delete
                    </Button> 
                    <Button
                      variant="success"
                      onClick={() => onEditClick(proposal)}
                    >
                      Edit
                    </Button>
                  </td>
                </tr>
              ))}
            {proposals && proposals.length === 0 && (
              <tr>
                <td>No proposals</td>
              </tr>
            )}
          </tbody>
        </table>
        {proposals && (proposals.length < 3||editMode) && (
          <Form onSubmit={addProposal} className="mt-4">
            <Form.Group>
              <Form.Label>Recommendation</Form.Label>
            </Form.Group>
            <Form.Group>
              <Form.Label> Cost</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter Cost"
                value={estimatedCost}
                onChange={(e) => setEstimatedCost(e.target.value)}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Description </Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>
            <p className="text-danger">{error}</p>
            <Button variant="primary" type="submit" className="mt-4">
              {editMode ? "Edit" : "Submit"}
            </Button>
          </Form>
        )}

        {props.user && props.user.role === "admin" && (
          <div>
            <Button onClick={() => props.changePhase()}>Change Phase</Button>
          </div>
        )}
      </div>
    </div>
  );
};

PhaseOne.propTypes = {
  user: PropTypes.object,
  changePhase: PropTypes.func.isRequired,
};
