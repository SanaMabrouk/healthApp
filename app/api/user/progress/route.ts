import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate request
    if (!body.userId || !body.exerciseId || body.minutesSpent === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const minutesSpent = Math.max(1, Math.min(120, body.minutesSpent))
    const pointsEarned = Math.round(minutesSpent * 5)

    const progressUpdate = {
      userId: body.userId,
      exerciseId: body.exerciseId,
      pointsEarned,
      totalPoints: body.totalPoints + pointsEarned,
      level: Math.floor((body.totalPoints + pointsEarned) / 1000) + 1,
      timestamp: new Date().toISOString(),
    }

    return NextResponse.json(progressUpdate, { status: 200 })
  } catch (error) {
    console.error("Error updating progress:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    // Return sample progress data structure
    const progress = {
      userId: "user123",
      points: 250,
      completedExercises: ["squat", "pushup"],
      streak: 5,
      level: 1,
      totalMinutesTracked: 45,
      lastActivityDate: new Date().toISOString(),
    }

    return NextResponse.json(progress)
  } catch (error) {
    console.error("Error fetching progress:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
