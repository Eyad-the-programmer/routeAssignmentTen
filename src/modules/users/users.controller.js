import User from "./users.model.js";

// 1. POST /users/signup
export const signup = async (req, res, next) => {
  try {
    const { name, email, password, phone, age } = req.body;

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Email already exists." });

    const user = await User.create({ name, email, password, phone, age });
    res.status(201).json({ message: "User added successfully.", user });
  } catch (err) {
    next(err);
  }
};

// 2. POST /users/login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });
    if (!user)
      return res.status(401).json({ message: "Invalid email or password" });

    // Token skipped per TA instructions
    res.json({ message: "Login successful", userId: user._id });
  } catch (err) {
    next(err);
  }
};

// 3. PATCH /users  — update logged-in user (userId from body since no token)
export const updateUser = async (req, res, next) => {
  try {
    const { userId, email, ...rest } = req.body;

    // If updating email, make sure it doesn't already exist
    if (email) {
      const existing = await User.findOne({ email });
      if (existing && existing._id.toString() !== userId)
        return res.status(400).json({ message: "Email already exists." });
      rest.email = email;
    }

    const user = await User.findByIdAndUpdate(userId, rest, { new: true });
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "User updated", user });
  } catch (err) {
    next(err);
  }
};

// 4. DELETE /users
export const deleteUser = async (req, res, next) => {
  try {
    const { userId } = req.body;
    const user = await User.findByIdAndDelete(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "User deleted" });
  } catch (err) {
    next(err);
  }
};

// 5. GET /users
export const getUser = async (req, res, next) => {
  try {
    const { userId } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    next(err);
  }
};
