
import Link from "next/link";

export default function Services() {
  return (
    <main className="services-page">
      <section className="services-heading">
        <h1>Our Services</h1>
        <p>
          Weathersby Guild members provide furniture
          repair services, inspections, and reports
          to help customers and insurance companies.
        </p>
      </section>

      <section className="services-content">
        <div className="service-box">
          <h2>Furniture Repair</h2>
          <p>
            Our members repair damaged furniture
            and help bring it back to its original
            condition. We work with different types
            of furniture and damage.
          </p>
        </div>

        <div className="service-box">
          <h2>Furniture Restoration</h2>
          <p>
            We help restore old or damaged furniture.
            Our goal is to keep furniture looking
            good while making sure it can still
            be used.
          </p>
        </div>

        <div className="service-box">
          <h2>Damage Inspections</h2>
          <p>
            Our members inspect furniture to find
            damage and decide what repairs are
            needed. This helps customers understand
            the repair process.
          </p>
        </div>

        <div className="service-box">
          <h2>Insurance Claims and Reports</h2>
          <p>
            We provide information and reports
            about furniture damage and repairs.
            These reports can help with insurance
            claims and repair decisions.
          </p>
        </div>
      </section>

      <section className="services-bottom">
        <h2>Find a Weathersby Guild Member</h2>
        <p>
          Need help with furniture repair?
          Find a Guild member near you.
        </p>

        <Link href="/members" className="services-button">
          Find a Member
        </Link>
      </section>
    </main>
  );
}
