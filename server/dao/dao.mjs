import db from "../db.mjs";
const getCurrentPhase = async () => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM phases";
    db.get(sql, [], (err, row) => {
      if (err) {
        reject(err);
      } else if (!row) {
        resolve({
          phase_number: 0,
        });
      } else {
        resolve(row);
      }
    });
  });
};

const changePhase = async () => {
  return new Promise((resolve, reject) => {
    const sql = "UPDATE phases SET phase_number = phase_number + 1";
    db.run(sql, [], function (err) {
      if (err) {
        reject(err);
      } else {
        const sqlGetPhase = "SELECT * FROM phases";
        db.get(sqlGetPhase, [], (err, row) => {
          if (err) {
            reject(err);
          } else {
            resolve(row);
          }
        });
      }
    });
  });
};

const defineBudget = async (userId, amount) => {
  return new Promise((resolve, reject) => {
    const sql = "INSERT INTO budgets (user_id,amount) VALUES (?,?)";
    db.run(sql, [userId, amount], function (err) {
      if (err) {
        reject(err);
      } else {
        const changePhaseSql = "INSERT INTO phases (phase_number) VALUES (1)";
        db.run(changePhaseSql, [], function (err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id: this.lastID, amount: amount });
          }
        });
      }
    });
  });
};
const getBudgets = async () => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM budgets";
    db.get(sql, [], (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
};
const getProposals = async (user) => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM proposals WHERE user_id = ?";
    db.all(sql, [user.id], (err, rows) => {
      if (err) {
        reject(err);
      } else if (!rows) {
        resolve([]);
      } else {
        resolve(rows);
      }
    });
  });
};
const getAllProposals = async () => {
  return new Promise((resolve, reject) => {
    const sqlGetBudget = "SELECT amount FROM budgets ORDER BY id DESC LIMIT 1";
    const sqlGetProposals = `
          SELECT p.id, p.description, p.estimated_cost, p.user_id,
                 (SELECT COALESCE(SUM(v.score), 0) FROM votes v WHERE v.proposal_id = p.id) AS total_score
          FROM proposals p
          ORDER BY total_score DESC, p.estimated_cost ASC
        `;

    db.get(sqlGetBudget, [], (err, budgetRow) => {
      if (err) {
        reject("Error fetching budget: " + err);
        return;
      }

      const totalBudget = budgetRow ? budgetRow.amount : 0;
      if (totalBudget === 0) {
        resolve({
          approvedProposals: [],
          nonApprovedProposals: [],
        });
        return;
      }

      db.all(sqlGetProposals, [], (err, proposals) => {
        if (err) {
          reject("Error fetching proposals: " + err);
          return;
        }

        let currentBudget = 0;
        let approvedProposals = [];
        let nonApprovedProposals = [];

        for (const proposal of proposals) {
          if (currentBudget + proposal.estimated_cost <= totalBudget) {
            approvedProposals.push(proposal);
            currentBudget += proposal.estimated_cost;
          } else {
            nonApprovedProposals.push({
              id: proposal.id,
              description: proposal.description,
              estimated_cost: proposal.estimated_cost,
              total_score: proposal.total_score,
            });
          }
        }
        const fetchUserDetailsPromises = approvedProposals.map((proposal) => {
          return new Promise((resolve, reject) => {
            const sqlGetUser = "SELECT username, email FROM users WHERE id = ?";
            db.get(sqlGetUser, [proposal.user_id], (err, userRow) => {
              if (err) {
                reject("Error fetching user details: " + err);
                return;
              }
              proposal.user_username = userRow ? userRow.username : null;
              proposal.user_email = userRow ? userRow.email : null;
              resolve(proposal);
            });
          });
        });
        Promise.all(fetchUserDetailsPromises)
          .then((approvedProposalsWithUserDetails) => {
            resolve({
              approvedProposals: approvedProposalsWithUserDetails,
              nonApprovedProposals,
            });
          })
          .catch((fetchUserDetailsError) => {
            reject("Error processing user details: " + fetchUserDetailsError);
          });
      });
    });
  });
};

const getPreferenceProposals = async (user) => {
  return new Promise((resolve, reject) => {
    const sql = `SELECT * FROM proposals`;
    db.all(sql, [], async (err, proposals) => {
      if (err) {
        reject(err);
      } else if (!proposals || proposals.length === 0) {
        resolve([]);
      } else {
        try {
          const votePromises = [];

          proposals.forEach((proposal) => {
            const votesSql = `SELECT * FROM votes WHERE proposal_id = ? AND user_id = ?`;
            votePromises.push(
              new Promise((resolveVote, rejectVote) => {
                db.get(votesSql, [proposal.id, user.id], (err, vote) => {
                  if (err) {
                    rejectVote(err);
                  } else {
                    proposal.vote = vote ? vote.score : 0;
                    resolveVote();
                  }
                });
              })
            );
          });
          Promise.all(votePromises)
            .then(() => {
              resolve(proposals);
            })
            .catch((error) => {
              reject(error);
            });
        } catch (error) {
          reject(error);
        }
      }
    });
  });
};

const addProposal = async (user, estimatedCost, description) => {
  return new Promise((resolve, reject) => {
    const sql =
      "INSERT INTO proposals (user_id, estimated_cost, description, created_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)";
    db.run(sql, [user.id, estimatedCost, description], function (err) {
      if (err) {
        reject(err);
      } else {
        resolve({ id: this.lastID });
      }
    });
  });
};
const deleteProposal = async (user, id) => {
  return new Promise((resolve, reject) => {
    const sql = "DELETE FROM proposals WHERE id = ? AND user_id = ?";
    db.run(sql, [id, user.id], function (err) {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
};

const editProposal = async (user, id, estimatedCost, description) => {
  return new Promise((resolve, reject) => {
    const sql =
      "UPDATE proposals SET estimated_cost = ?, description = ? WHERE id = ? AND user_id = ?";
    db.run(sql, [estimatedCost, description, id, user.id], function (err) {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
};

const votePreference = async (user, id, score) => {
  return new Promise((resolve, reject) => {
    const checkHasVotedSql =
      "SELECT * FROM votes WHERE user_id = ? AND proposal_id = ?";
    db.get(checkHasVotedSql, [user.id, id], (err, row) => {
      if (err) {
        reject(err);
      } else if (row) {
        const updateVoteSql =
          "UPDATE votes SET score = ? WHERE user_id = ? AND proposal_id = ?";
        db.run(updateVoteSql, [score, user.id, id], function (err) {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        });
      } else {
        const insertVoteSql =
          "INSERT INTO votes (user_id, proposal_id, score) VALUES (?, ?, ?)";
        db.run(insertVoteSql, [user.id, id, score], function (err) {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        });
      }
    });
  });
};
const restartVoting = async () => {
  return new Promise((resolve, reject) => {
    const deleteVotesSql = "DELETE FROM votes";
    db.run(deleteVotesSql, [], function (err) {
      if (err) {
        reject(err);
      } else {
        const deleteProposalsSql = "DELETE FROM proposals";
        db.run(deleteProposalsSql, [], function (err) {
          if (err) {
            reject(err);
          } else {
            const deleteBudgetsSql = "DELETE FROM budgets";
            db.run(deleteBudgetsSql, [], function (err) {
              if (err) {
                reject(err);
              } else {
                const deletePhasesSql = "DELETE FROM phases";
                db.run(deletePhasesSql, [], function (err) {
                  if (err) {
                    reject(err);
                  } else {
                    const updatePhaseSql = "UPDATE phases SET phase_number = 0";
                    db.run(updatePhaseSql, [], function (err) {
                      if (err) {
                        reject(err);
                      } else {
                        resolve();
                      }
                    });
                  }
                });
              }
            });
          }
        });
      }
    });
  });
};

export default {
  getCurrentPhase,
  changePhase,
  defineBudget,
  getBudgets,
  getProposals,
  getAllProposals,
  getPreferenceProposals,
  addProposal,
  deleteProposal,
  editProposal,
  votePreference,
  restartVoting,
};
