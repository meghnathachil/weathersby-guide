
import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const memberId = Number(id);

    if (!Number.isSafeInteger(memberId) || memberId <= 0) {
      return NextResponse.json(
        { error: "Invalid member ID" },
        { status: 400 }
      );
    }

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

    const [result] = await db.query(
      `UPDATE members
       SET name = ?, company = ?, city = ?, state = ?,
           country = ?, phone = ?, email = ?, website = ?, zip = ?
       WHERE id = ?`,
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
        memberId,
      ]
    );

    const updated = result as { affectedRows: number };

    if (updated.affectedRows === 0) {
      return NextResponse.json(
        { error: "Member not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Member updated successfully!",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to update member" },
      { status: 500 }
    );
  }
}
