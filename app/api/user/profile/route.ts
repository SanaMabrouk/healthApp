import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate profile data
    if (!body.level || !body.sports || !body.objectives) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // In a real app, this would save to a database
    // For now, we return success and let localStorage handle it
    const profile = {
      id: body.id || Math.random().toString(36).substr(2, 9),
      level: body.level,
      sports: body.sports,
      objectives: body.objectives,
      injuries: body.injuries || "Aucun",
      createdAt: body.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    return NextResponse.json(profile, { status: 201 })
  } catch (error) {
    console.error("Error saving profile:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    // In a real app, this would fetch from a database using user session
    // For now, return sample data structure
    const profile = {
      id: "user123",
      level: "Intermédiaire",
      sports: ["Fitness", "Yoga"],
      objectives: "Améliorer ma posture",
      injuries: "Aucun",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    return NextResponse.json(profile)
  } catch (error) {
    console.error("Error fetching profile:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
