export default function RiskFactors() {
  return (
    <>
      <main>
        <h1>CJD Risk Factors</h1>

        <p className="intro-text">
          Risk factors for CJD include age, with most cases occurring in
          people between 60 and 70 years old, and certain genetic mutations.
          Other factors may include exposure to contaminated medical
          instruments or tissue from infected individuals.
        </p>

        <div className="info-container">
          <div className="info-card">
            <h2>Gender</h2>
            <p>
              Females are more likely to be diagnosed with Cruetzfeldt-Jakobs
              (CJD) than males, although the margin is small. In a study,
              there were 2873 male cases and 3009 female cases, or in other
              words, 51.2% female and 48.8% male.
            </p>
          </div>

          <div className="info-card">
            <h2>Age</h2>
            <p>
              It differs per type. Sporadic affects people in their 60s,
              Familial/Inherited affects people in their 40s and 50s, and
              variant affects people in their late teens to thirties.
            </p>
          </div>

          <div className="info-card">
            <h2>Ethnicity</h2>
            <p>
              It mostly stays at the normal infection rate, no matter the
              ethnicity, with a few exceptions, which include: Libyan Jewish
              immigrants to Israel, people in rural Czechoslovakia, and North
              African immigrants to France.
            </p>
          </div>

          <div className="info-card">
            <h2>Region</h2>
            <p>
              It is more common in the US, China, Japan, and parts of Europe.
              This is mainly because of the more advanced medicine/medical
              surveillance and higher population. However, there is an
              exception for variant CJD due to the bovine spongiform
              encephalopathy (mad cow disease) outbreak in Britain during the
              1980s and 1990s, which was about 76% of cases globally for vCJD.
            </p>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>
          Source:{" "}
          <a
            href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10714279/"
            target="_blank"
            rel="noopener noreferrer"
          >
            PMC Article: Creutzfeldt-Jakob Disease
          </a>
        </p>
      </footer>
    </>
  );
}
