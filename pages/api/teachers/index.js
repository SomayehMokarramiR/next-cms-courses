import teachersModel from "@/models/teacher";
import connectToDB from "@/utils/db";

const handler = async (req, res) => {
  connectToDB();
if (req.method === "POST") {
    try {
      const { name} = req.body;
      if (!name.trim() || name.length < 4) {
        return res.status(422).json({ message: "Name is not valid !!" });
      }
      await teachersModel.create({ name });
      return res
        .status(201)
        .json({ message: "Teacher created successfully :))" });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "UnKnown internal server error !!" });
    }
  }
};

export default handler;
