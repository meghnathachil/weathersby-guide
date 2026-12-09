
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Member = {
  id: number;
  name: string;
  company: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  email: string;
  website: string | null;
  zip: string | null;
};

export default function Members() {
  const [search, setSearch] = useState("");
  const [searchType, setSearchType] = useState("name");
  const [submitted, setSubmitted] = useState("");
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMembers() {
      try {
        const res = await fetch("/api/members");

        if (!res.ok) {
          throw new Error("Failed to load members");
        }

        const data: Member[] = await res.json();
        setMembers(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load members.");
      } finally {
        setLoading(false);
      }
    }

    loadMembers();
  }, []);

  async function handleSearch(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setSubmitted(search.trim());
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        type: searchType,
        search: search.trim(),
      });

      const res = await fetch(
        `/api/members?${params.toString()}`
      );

      if (!res.ok) {
        throw new Error("Failed to search members");
      }

      const data: Member[] = await res.json();
      setMembers(data);
    } catch (err) {
      console.error(err);
      setError("Unable to search members.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>

      <main className="members-page">
        <h1>Member Directory</h1>

        {/* Add Member Button */}
        <div
          style={{
            textAlign: "right",
            marginBottom: "20px",
          }}
        >
          <Link
            href="/add-member"
            style={{
              display: "inline-block",
              backgroundColor: "#e8a58b",
              color: "#3b0a18",
              padding: "12px 22px",
              borderRadius: "6px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            + Add Member
          </Link>
        </div>

        <p>
          Search for Weathersby Guild members
          <br />
          by last name, state, or ZIP code.
        </p>

        <form onSubmit={handleSearch}>
          <select
            value={searchType}
            onChange={(e) => {
              setSearchType(e.target.value);
              setSearch("");
              setSubmitted("");
            }}
          >
            <option value="name">Last Name</option>
            <option value="state">State</option>
            <option value="zip">ZIP Code</option>
          </select>

          <input
            type="text"
            placeholder="Enter your search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            required
          />

          <button type="submit">Search</button>
        </form>

        {submitted && (
          <p>
            Searching by {searchType}: {submitted}
          </p>
        )}

        <h2>Guild Members</h2>

        {error && <p>{error}</p>}

        {loading ? (
          <p>Loading members...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Company</th>
                <th>Location</th>
                <th>Phone</th>
                <th>Email</th>
              </tr>
            </thead>

            <tbody>
              {members.length > 0 ? (
                members.map((member) => (
                  <tr key={member.id}>
                    <td>{member.name}</td>
                    <td>{member.company}</td>
                    <td>
                      {member.city}, {member.state}
                    </td>
                    <td>{member.phone}</td>
                    <td>{member.email}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5}>
                    No members found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </main>
    </>
  );
}
