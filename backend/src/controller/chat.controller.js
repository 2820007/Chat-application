import { generateStreamToken } from "../lib/stream.js"

export async function getStreamToken(req, res) {
  try {
    // get userId from auth middleware (JWT/session)
    const userId = req.user?.id  

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: no userId" })
    }

    const token = generateStreamToken(userId) // 👈 call the function
    res.status(200).json({ token })
  } catch (error) {
    console.error(
      "error in generateStreamToken user controllers:",
      error.message
    )

    res.status(500).json({
      message: "Internal server error...",
    })
  }
}
