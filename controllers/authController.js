import User from "../models/users.js";
import bcrypt from "bcrypt";

// Register
async function register(req, res) {
  try {
    const { username, email, password, role } = req.body;

    // Validate required fields
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Handle profile picture if uploaded
    let profilePicture = "";
    if (req.file) {
      profilePicture = `uploads/profiles/${req.file.filename}`;
    }

    // Create new user with role
    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
      profilePicture,
      role: role || "user" // <-- use provided role or default to "user"
    });

    // Remove password from response
    const { password: pw, ...safeData } = newUser._doc;
    return res.status(201).json(safeData);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

// Login
async function login(req, res) {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid email or password" });

    const { password: pw, ...safeData } = user._doc;
    return res.status(200).json(safeData);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

export { register, login };
