import coursesModel from "@/models/course";
import teachersModel from "@/models/teacher";
import connectToDB from "@/utils/db";
import courseValidator from "@/validators/course"

const handler = async (req, res) => {
  connectToDB();

  if (req.method === "GET") {
    if (req.query.q) {
      const { q } = req.query;
      const courses = await coursesModel.find({ title: { $regex: q } });
      res.json(courses);
    } else {
      const courses = await coursesModel
        // .find({}, "-__v -updatedAt")
        .find({}, "-__v")
        .populate("teacher", "name");
      return res.json(courses);
    }
  } else if (req.method === "POST") {

    const validationResult = courseValidator(req.body);
    if (validationResult !== true) {
      return res.status(422).json(validationResult);
    }


    try {
      const { title, price, teacher } = req.body;
      if (!title.trim() || title.length < 8) {
        return res.status(422).json({ message: "Title is not valid !!" });
      }
      //Refrence
      // await coursesModel.create({ title, price, teacher });
      //Embeded Relation
      const mainTeacher = await teachersModel.findOne({ _id: teacher });

      await coursesModel.create({ title, price, teacher: mainTeacher });
      return res
        .status(201)
        .json({ message: "Course created successfully :))" });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "UnKnown internal server error !!", error: err });
    }
  }
};

export default handler;
