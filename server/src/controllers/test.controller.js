import Test from "../models/Test.model.js"

export const createTest = async (req, res) => {
  const test = await Test.create({ message: "MongoDB is working" });
  res.status(201).json(test);
};

export const getTests = async (req, res) => {
  const tests = await Test.find();
  res.json(tests);
};
