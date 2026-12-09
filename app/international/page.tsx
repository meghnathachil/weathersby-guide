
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

export default function InternationalPage() {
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
      } catch (err) {
        console.error(err);
        setError("Unable to load international members.");
      } finally {
        setLoading(false);
      }
    }

    loadMembers();
  }, []);

  const internationalMembers = members.filter((member) => {
    const country = (member.country || "")
      .trim()
      .toLowerCase();

    const usCountries = [
      "usa",
      "us",
      "u.s.",
      "u.s.a.",
      "united states",
      "united states of america",
    ];

    const isInternational =
      country !== "" && !usCountries.includes(country);

    const query = search.trim().toLowerCase();

    const matchesSearch = [
      member.name,
      member.company,
      member.city,
      member.state,
      member.country,
      member.zip || "",
    ].some((value) =>
      (value || "").toLowerCase().includes(query)
    );

    return isInternational && matchesSearch;
  });

  return (
    <main className="international-page">

      <section className="international-heading">
        <h1>International Members</h1>
        <p>
          Find Weathersby Guild furniture repair
          professionals located outside the United States.
        </p>
      </section>

      <section className="international-content">
        <h2>Find an International Member</h2>

        <p>
          Search by name, company, city, or country.
        </p>

        <input
          type="text"
          className="international-search"
          placeholder="Search international members..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <p>Loading international members...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            <p className="international-count">
              {internationalMembers.length} international members found
            </p>

            <div className="international-table-wrapper">
              <table className="international-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Company</th>
                    <th>City</th>
                    <th>Country</th>
                    <th>Phone</th>
                    <th>Email</th>
                  </tr>
                </thead>

                <tbody>
                  {internationalMembers.map((member) => (
                    <tr key={member.id}>
                      <td>{member.name}</td>
                      <td>{member.company}</td>
                      <td>{member.city}</td>
                      <td>{member.country}</td>
                      <td>{member.phone || "—"}</td>
                      <td>{member.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {internationalMembers.length === 0 && (
              <p>No international members found.</p>
            )}
          </>
        )}
      </section>

    </main>
  );
}
