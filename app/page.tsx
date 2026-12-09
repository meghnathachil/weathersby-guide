
import Link from "next/link";

export default function Home() {
  return (
    <>

      <main>
        <section className="hero">
          <h1>A Century of Furniture Repair Experience</h1>
          <h2>Old World Meets New...</h2>

          <p>
            With our Old World craftsmanship, advanced
            reporting technology and industry expertise,
            you can quickly reduce repair costs and
            establish reliable documentation.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "15px",
              marginTop: "30px",
            }}
          >
            <Link
              href="/members"
              style={{
                backgroundColor: "#e8a58b",
                color: "#3b0a18",
                padding: "14px 25px",
                borderRadius: "6px",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Find a Member
            </Link>

            <Link
              href="/services"
              style={{
                border: "2px solid #e8a58b",
                color: "#e8a58b",
                padding: "12px 25px",
                borderRadius: "6px",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              Our Services
            </Link>
          </div>
        </section>

        <section className="find-member">
          <h2>Find a Weathersby Guild Member Near You</h2>
          <p>
            It's easy to find a Weathersby Guild Member
            to serve your claim. Select either our domestic
            or international directory.
          </p>
        </section>

        <section className="directories">
          <Link href="/domestic" className="directory">
            <h2>Domestic</h2>
            <p>
              Members throughout the Continental
              United States and Hawaii.
            </p>
            <span>+</span>
          </Link>

          <Link href="/international" className="directory">
            <h2>International</h2>
            <p>
              A growing roster of talented
              members in Europe.
            </p>
            <span>+</span>
          </Link>
        </section>

        <section
          style={{
            textAlign: "center",
            padding: "60px 20px",
          }}
        >
          <h2>Become a Weathersby Guild Member</h2>

          <p style={{ marginBottom: "25px" }}>
            Join our growing network of furniture repair
            professionals.
          </p>

          <Link
            href="/add-member"
            style={{
              display: "inline-block",
              backgroundColor: "#e8a58b",
              color: "#3b0a18",
              padding: "14px 28px",
              borderRadius: "6px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            + Add Member
          </Link>
        </section>
      </main>
    </>
  );
}
