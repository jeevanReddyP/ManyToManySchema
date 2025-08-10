const Student = require('../models/student.model');
const Enrollment = require('../models/enrollment.model');

exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    await Enrollment.updateMany(
      { studentId: req.params.id },
      { isActive: false }
    );
    res.status(200).json({ message: 'Student and enrollments deactivated.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCoursesByStudent = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      studentId: req.params.id,
      isActive: true,
    }).populate({
      path: 'courseId',
      match: { isActive: true },
    });

    const courses = enrollments
      .filter(e => e.courseId !== null)
      .map(e => e.courseId);

    res.status(200).json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
