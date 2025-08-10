const Course = require('../models/course.model');
const Enrollment = require('../models/enrollment.model');

exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    await Enrollment.updateMany(
      { courseId: req.params.id },
      { isActive: false }
    );
    res.status(200).json({ message: 'Course and enrollments deactivated.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStudentsByCourse = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      courseId: req.params.id,
      isActive: true,
    }).populate({
      path: 'studentId',
      match: { isActive: true },
    });

    const students = enrollments
      .filter(e => e.studentId !== null)
      .map(e => e.studentId);

    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
