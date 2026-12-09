
"use client";

import { useEffect, useState } from "react";

type Member = {
  id: number;
  name: string;
  company: string;
  city: string;
  state: string;
  country: string;
  phone: string | null;
  email: string;
  website: string | null;
  zip: string | null;
};

export default function DomesticPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMembers() {
      try {
        const response = await fetch("/api/members");

        if (!response.ok) {
          throw new Error("Failed to load members");
        }

        const data: Member[] = await response.json();
        setMembers(data);
      } catch (error) {
        console.error(error);
        setError("Unable to load members.");
      } finally {
        setLoading(false);
      }
    }

    loadMembers();
  }, []);

  const domesticMembers = members.filter((member) => {
    const country = (member.country || "")
      .trim()
      .toLowerCase();

    const isDomestic = [
      "usa",
      "us",
      "u.s.",
      "u.s.a.",
      "united states",
      "united states of america",
    ].includes(country);

    const query = search.toLowerCase().trim();

    const matchesSearch = [
      member.name,
      member.company,
      member.city,
      member.state,
      member.zip || "",
    ].some((value) =>
      (value || "").toLowerCase().includes(query)
    );

    return isDomestic && matchesSearch;
  });

  return (
    <main className="domestic-page">

      <section className="domestic-heading">
        <h1>Domestic Members</h1>
        <p>
          Find a Weathersby Guild furniture repair
          professional in the United States.
        </p>
      </section>

      <section className="domestic-content">
        <h2>Find a Member Near You</h2>

        <p>
          Search by name, company, city, state, or ZIP code.
        </p>

        <input
          type="text"
          className="domestic-search"
          placeholder="Search members..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <p>Loading members...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            <p className="domestic-count">
              {domesticMembers.length} domestic members found
            </p>

            <div className="domestic-table-wrapper">
              <table className="domestic-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Company</th>
                    <th>City</th>
                    <th>State</th>
                    <th>ZIP</th>
                    <th>Phone</th>
                    <th>Email</th>
                  </tr>
                </thead>

                <tbody>
                  {domesticMembers.map((member) => (
                    <tr key={member.id}>
                      <td>{member.name}</td>
                      <td>{member.company}</td>
                      <td>{member.city}</td>
                      <td>{member.state}</td>
                      <td>{member.zip || "—"}</td>
                      <td>{member.phone || "—"}</td>
                      <td>{member.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {domesticMembers.length === 0 && (
              <p>No domestic members found.</p>
            )}
          </>
        )}
      </section>

    </main>
  );
}
