
import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get("type");
    const search = searchParams.get("search")?.trim() || "";

    let query = "SELECT * FROM members";
    const values: string[] = [];

    if (search) {
      if (type === "name") {
        query += " WHERE SUBSTRING_INDEX(name, ' ', -1) LIKE ?";
        values.push(`%${search}%`);
      } else if (type === "state") {
        query += " WHERE state LIKE ?";
        values.push(`%${search}%`);
      } else if (type === "zip") {
        query += " WHERE zip LIKE ?";
        values.push(`${search}%`);
      }
    }

    const [rows] = await db.query(query, values);

    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch members" },
      { status: 500 }
    );
  }
}
export async function POST(request: Request) {
  try {
    const data = await request.json();

    const {
      name,
      company,
      city,
      state,
      country,
      phone,
      email,
      website,
      zip,
    } = data;

    if (!name || !company || !city || !state || !email) {
      return NextResponse.json(
        { error: "Please fill in all required fields" },
        { status: 400 }
      );
    }

    await db.query(
      `INSERT INTO members
       (name, company, city, state, country, phone, email, website, zip)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        company,
        city,
        state,
        country || "USA",
        phone || null,
        email,
        website || null,
        zip || null,
      ]
    );

    return NextResponse.json(
      { message: "Member added successfully!" },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to add member" },
      { status: 500 }
    );
  }
}