const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getAllCandidatates = async (req, res) => {
  try {
    const candidates = await prisma.candidate.findMany();

    res.status(200).json({
      statusCode: 200,
      data: candidates,
    });
  } catch (error) {
    console.error("Error : ", error);

    res.status(404).json({
      statusCode: 404,
      message: "Cannot fetch the data!",
    });
  }
};

exports.getCandidatesById = async (req, res) => {
  try {
    const parsedCandidateId = parseInt(req.params.id);

    if (!parsedCandidateId) {
      res.status(401).json({
        statusCode: 401,
        message: "Data with that id is not found.",
      });
    }

    const candidate = await prisma.candidate.findUnique({
      where: { id: parsedCandidateId },
    });

    res.status(200).json({
      statusCode: 200,
      data: candidate,
    });
  } catch (error) {
    console.error("Error : ", error);

    res.status(404).json({
      statusCode: 404,
      message: "Error! Cannot fetch the data.",
    });
  }
};

exports.addCandidates = async (req, res) => {
  try {
    const { name, age, position, status } = req.body;

    const addData = {
      name,
      age,
      position,
      status,
    };

    await prisma.candidate.create({
      data: addData,
    });

    res.status(201).json({
      statusCode: 201,
      message: "Successfully add new data!",
    });
  } catch (error) {
    console.error("Error : ", error);
  }
};

exports.updateCandidate = async (req, res) => {
  try {
    const { name, age, position, status } = req.body;
    const parsedCandidateId = parseInt(req.params.id);

    if (!parsedCandidateId) {
      res.status(401).json({
        statusCode: 401,
        message: "Data with that ID is not found",
      });
    }

    const updateData = {
      name,
      age,
      position,
      status,
    };

    await prisma.candidate.update({
      where: { id: parsedCandidateId },
      data: updateData,
    });

    res.status(200).json({
      statusCode: 200,
      message: "Successfully update the data!",
    });
  } catch (error) {
    console.error("Error : ", error);

    res.status(404).json({
      statusCode: 404,
      message: "Cannot update the data!",
    });
  }
};

exports.deleteCandidate = async (req, res) => {
  try {
    const parsedCandidateId = parseInt(req.params.id);

    await prisma.candidate.delete({
      where: { id: parsedCandidateId },
    });

    res.status(200).json({
      statusCode: 200,
      message: "Successfully delete the data",
    });
  } catch (error) {
    console.error("Cannot delete the data!", error);

    res.status(404).json({
      statusCode: 404,
      message: "Error! Cannot delete data.",
    });
  }
};
