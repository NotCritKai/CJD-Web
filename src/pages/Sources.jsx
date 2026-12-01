import { Link } from 'react-router'

export default function Sources() {
  return (
    <>
      <main>
      <h1>Sources</h1>

      <p className="intro-text">
        Here are some sources for information on Creutzfeldt-Jakob Disease (CJD). These sources provide detailed information on the disease, its symptoms, risk factors, diagnosis, and more.
      </p>

      <div className="links-container">
        <a href="https://www.cdc.gov/creutzfeldt-jakob/hcp/clinical-overview/index.html" className="link-section" target="_blank" rel="noopener noreferrer">
          <div className="link-text">
            <h2>Symptoms Source</h2>
            <p>CDC Creutzfeldt-Jakob Disease Clinical Overview</p>
          </div>
          <span className="arrow" aria-hidden="true">&rarr;</span>
        </a>

        <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10714279/" className="link-section" target="_blank" rel="noopener noreferrer">
          <div className="link-text">
            <h2>Risk Factors Source</h2>
            <p>PMC Article: Creutzfeldt-Jakob Disease</p>
          </div>
          <span className="arrow" aria-hidden="true">&rarr;</span>
        </a>

        <a href="https://pubmed.ncbi.nlm.nih.gov/26890785/" className="link-section" target="_blank" rel="noopener noreferrer">
          <div className="link-text">
            <h2>Diagnosis Source</h2>
            <p>PubMed Article: Creutzfeldt-Jakob Disease Diagnosis</p>
          </div>
          <span className="arrow" aria-hidden="true">&rarr;</span>
        </a>

        <a href="https://www.nhs.uk/conditions/creutzfeldt-jakob-disease-cjd/treatment/" className="link-section" target="_blank" rel="noopener noreferrer">
          <div className="link-text">
            <h2>Treatments Source</h2>
            <p>NHS Article: Creutzfeldt-Jakob Disease Treatments</p>
          </div>
          <span className="arrow" aria-hidden="true">&rarr;</span>
        </a>

        <a href="https://my.clevelandclinic.org/health/body/21202-nervous-system" className="link-section" target="_blank" rel="noopener noreferrer">
          <div className="link-text">
            <h2>Cause & Effect Source</h2>
            <p>Cleveland Clinic: Nervous System</p>
          </div>
          <span className="arrow" aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </main>
      <footer>
        <Link to="/sources">View Our Sources</Link>
      </footer>
    </>
  )
}
