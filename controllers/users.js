import Users from "../models/users.js";

const getUsers = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 5);
    const skip = (page - 1) * limit;

    const [total, users] = await Promise.all([
      Users.countDocuments(),
      Users.find()
        .skip(skip)
        .limit(limit)
        .select(["fullName", "email", "role", "gender", "status", "address"]),
    ]);
    res.status(200).json({
      success: true,
      message: "Data fetched successfully",
      data: users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      error: null,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      data: null,
      message: "Internal server error",
    });
  }
};

export { getUsers };
