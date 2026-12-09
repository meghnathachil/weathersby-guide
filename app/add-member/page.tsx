
"use client";

import { useState } from "react";
import Link from "next/link";

export default function AddMember() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    city: "",
    state: "",
    country: "USA",
    phone: "",
    email: "",
    website: "",
    zip: "",
  });

  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/members", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to add member");
      }

      setMessage("Member added successfully!");

      setForm({
        name: "",
        company: "",
        city: "",
        state: "",
        country: "USA",
        phone: "",
        email: "",
        website: "",
        zip: "",
      });
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <>

      <main className="members-page">
        <h1>Add New Member</h1>
        <p>Enter the information below to add a guild member.</p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            maxWidth: "450px",
            margin: "30px auto",
          }}
        >
          {Object.keys(form).map((field) => (
            <div key={field} style={{ textAlign: "left" }}>
              <label
                htmlFor={field}
                style={{ display: "block", marginBottom: "5px" }}
              >
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>

              <input
                id={field}
                type={field === "email" ? "email" : "text"}
                value={form[field as keyof typeof form]}
                onChange={(e) =>
                  setForm({ ...form, [field]: e.target.value })
                }
                required={[
                  "name",
                  "company",
                  "city",
                  "state",
                  "email",
                ].includes(field)}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                }}
              />
            </div>
          ))}

          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Add Member"}
          </button>
        </form>

        {message && <p role="status">{message}</p>}
      </main>
    </>
  );
}
