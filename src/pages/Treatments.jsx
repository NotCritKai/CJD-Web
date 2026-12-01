import { Link } from 'react-router'

export default function Treatments() {
  return (
    <>
      <main>
      <h1>CJD Treatments</h1>

      <p class="intro-text">
        There is currently no cure for CJD, and treatment primarily focuses on alleviating symptoms and providing supportive care. This may include medications to manage pain, muscle stiffness, and psychiatric symptoms, as well as physical therapy and palliative care to improve quality of life.
      </p>

      <div class="info-container">
        <div class="info-card">
          <h2>Treatments</h2>
          <p>There are <u>no known treatments for CJD currently</u>, however there are ways to make them more comfortable before death.</p>
        </div>

        <div class="info-card">
          <h2>Communication</h2>
          <p>Early in the disease, they can draw up an advanced directive. This is used so they can communicate their decisions in case they become too ill in the later stages. This can decide the place of treatment, medicines, feeding tube, organ donation, and resuscitation.</p>
        </div>

        <div class="info-card">
          <h2>Comfortable Places</h2>
          <p>Places of treatments include if they want to be cared for at home, in hospice, or in a hospital, with each person having a preference.</p>
        </div>

        <div class="info-card">
          <h2>Support</h2>
          <p> They and their families each have a specialist team to offer clinical and emotional support. </p>
        </div>
      </div>
    </main>
      <footer>
        <p>Source: <a href="https://www.nhs.uk/conditions/creutzfeldt-jakob-disease-cjd/treatment/" target="_blank" rel="noopener noreferrer">NHS Article: Creutzfeldt-Jakob Disease Treatments</a></p>
      </footer>
    </>
  )
}
