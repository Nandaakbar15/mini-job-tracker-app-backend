const express = require("express");
const router = express();
const {
  getAllCandidatates,
  getCandidatesById,
  addCandidates,
  deleteCandidate,
  updateCandidate,
} = require("../controller/jobCandidateController");

router.get("/api/v1/getallcandidates", getAllCandidatates);

router.get("/api/v1/getcandidatesbyid/:id", getCandidatesById);

router.post("/api/v1/addnewcandidates", addCandidates);

router.put("/api/v1/updatecandidates/:id", updateCandidate);

router.delete("/api/v1/deletecandidates/:id", deleteCandidate);

module.exports = router;
