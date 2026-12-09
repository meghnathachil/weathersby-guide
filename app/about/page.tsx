
import Link from "next/link";

export default function About() {
  return (
    <main className="about-page">

      <section className="about-heading">
        <h1>About Weathersby Guild</h1>
        <p>
          A network of furniture repair professionals
          combining traditional craftsmanship with
          modern technology.
        </p>
      </section>

      <section className="about-intro">
        <h2>Old World Meets New...</h2>

        <p>
          The Weathersby Guild brings together skilled
          furniture repair professionals who are
          dedicated to quality craftsmanship and
          customer service.
        </p>

        <p>
          Our members combine traditional furniture
          repair techniques with modern reporting
          technology to provide reliable service
          and clear documentation.
        </p>
      </section>

      <section className="about-content">

        <div className="about-box">
          <h2>Our Mission</h2>
          <p>
            Our mission is to provide customers and
            insurance professionals with access to
            experienced furniture repair specialists
            who deliver quality work and dependable
            reporting.
          </p>
        </div>

        <div className="about-box">
          <h2>Our Members</h2>
          <p>
            Weathersby Guild members are furniture
            repair professionals located throughout
            the United States and internationally.
            They help customers with furniture
            inspections, repairs, and restoration.
          </p>
        </div>

        <div className="about-box">
          <h2>Our Experience</h2>
          <p>
            The Guild combines years of furniture
            repair knowledge with modern tools
            that make the inspection and claims
            process easier.
          </p>
        </div>

        <div className="about-box">
          <h2>Our Commitment</h2>
          <p>
            We are committed to providing quality
            craftsmanship, accurate reporting,
            and professional service to customers
            and insurance companies.
          </p>
        </div>

      </section>

      <section className="about-bottom">
        <h2>Find a Weathersby Guild Member</h2>

        <p>
          Looking for a furniture repair professional?
          Explore our member directory.
        </p>

        <Link href="/members" className="about-button">
          Find a Member
        </Link>
      </section>

    </main>
  );
}
