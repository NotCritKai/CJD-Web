// Router components for handling navigation and routes
import { BrowserRouter, Routes, Route, useSearchParams } from 'react-router'
// React hook for managing state
import { useState } from 'react'
// Import all page components
import Symptoms from './pages/Symptoms'
import RiskFactors from './pages/RiskFactors'
import Diagnosis from './pages/Diagnosis'
import Treatments from './pages/Treatments'
import CauseAndEffect from './pages/CauseAndEffect'
import Sources from './pages/Sources'
import Quiz from './pages/Quiz'
// Import shared components
import Header from './components/Header'
import Overview from './pages/Overview'



// SearchResults component - displays search results from all pages
function SearchResults() {
  // Get the search query from the URL parameters
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  // Sample data structure mapping pages to searchable content from actual page content
  const searchableContent = {
    '/': {
      title: 'Overview',
      content: 'Creutzfeldt-Jakob disease CJD is a rare, degenerative, and fatal brain disorder. It is characterized by rapid mental deterioration, usually within a few months. Early symptoms include memory loss, behavioral changes, and coordination problems. Cruetzfeldt-Jakobs primarily affects the nervous system. The nervous system is composed of your brain, spinal cord, and nerves. Using electric signals, which work as messages, they communicate across the body. Functions of a properly functioning nervous system are blushing, sweating, and blinking, while also helping to regulate thoughts, memory, learning, emotions, balance, senses, wound healing, sleep, heartbeat and breathing patterns, stress response, digestion and other body processes like puberty and aging. There are 3 different types of neurons: motor neurons, sensory neurons, and interneurons. Motor neurons take signals from the brain and spinal cord to your muscles, helping you move. Sensory neurons take information from your senses to your brain. Interneurons communicate between the former two types and regulate movement in response to sensory information. The nervous system can be grouped into two groups: central nervous system (CNS) and peripheral nervous system (PNS). The CNS is made up of the brain and spinal cord, with the brain processing information. The PNS is made of a network of nerves, which work together to relay information to and from the brain. The four types of CJD are: Sporadic CJD (Occurs randomly and is the most common form), Variant CJD (Linked to consuming contaminated beef), Iatrogenic CJD (Acquired through medical procedures), Inherited/Familial CJD (Caused by genetic mutations).'
    },
    '/symptoms': {
      title: 'Symptoms',
      content: 'Symptoms Early Symptoms Poor Coordination, Walking and Balance Problems, Confusion, Delusions, Issues With Thinking, Memory, and Judgement, Behavior Changes including Depression, Mood Swings, and Anxiety, Speech Difficulty, Insomnia or Changes In Sleep Patterns, Vision Changes, Hallucinations, Dizziness, and Tremors. Later Symptoms Weakness of the Arms and Legs, Blindness, Paralysis, Problems Swallowing and Becoming Comatose (deep, unresponsive state of unconsciousness). Why? All of these occur because of the abnormal prions slowly killing the brain, which destroys functionality of the nervous system.'
    },
    '/risk-factors': {
      title: 'Risk Factors',
      content: 'CJD Risk Factors include age, with most cases occurring in people between 60 and 70 years old, and certain genetic mutations. Other factors may include exposure to contaminated medical instruments or tissue from infected individuals. Gender: Females are more likely to be diagnosed with Cruetzfeldt-Jakobs (CJD) than males, although the margin is small. In a study, there were 2873 male cases and 3009 female cases, or in other words, 51.2% female and 48.8% male. Age: It differs per type. Sporadic affects people in their 60s, Familial/Inherited affects people in their 40s and 50s, and variant affects people in their late teens to thirties. Ethnicity: It mostly stays at the normal infection rate, no matter the ethnicity, with a few exceptions, which include: Libyan Jewish immigrants to Israel, people in rural Czechoslovakia, and North African immigrants to France. Region: It is more common in the US, China, Japan, and parts of Europe. This is mainly because of the more advanced medicine/medical surveillance and higher population. However, there is an exception for variant CJD due to the bovine spongiform encephalopathy (mad cow disease) outbreak in Britain during the 1980s and 1990s, which was about 76% of cases globally for vCJD.'
    },
    '/diagnosis': {
      title: 'Diagnosis',
      content: 'CJD Diagnosis typically involves a combination of clinical evaluation, medical history, and specialized tests. These may include neurological exams, brain imaging (MRI), cerebrospinal fluid analysis, and electroencephalography (EEG). Definitive diagnosis often requires brain biopsy or autopsy. CJD typically is diagnosed by one or a combination of four tests. These are a neurological exam, an electroencephalography (EEG), an MRI (magnetic resonance imaging), and/or a cerebrospinal fluid (CSF) test. What This Shows: A neurological exam can show symptoms of CJD like a change in reflexes, muscle twitching/spasms, poor coordination, and vision problems/blindness. A positive result would be if the patient showed these symptoms. An electroencephalography uses the brain\'s electrical patterns to detect an abnormality that appears in some types of CJD. A positive result using this depends on the stage and type. In sporadic CJD, the early stages produce periodic sharp wave complexes (PSWC) while in later stages, reactive coma traces or alpha coma patterns can be found. An MRI creates images with a magnetic field and radio waves to detect brain changes that happen in 90% of CJD cases. A "positive result" would be if there are abnormalities in DWI, ADC, T2/FLAIR, or possibly T1 scans. A CSF test evaluates the fluid around the brain and spinal cord. A positive result would be if there are abnormal proteins or other markers indicative of CJD.'
    },
    '/treatments': {
      title: 'Treatments',
      content: 'CJD Treatments: There is currently no cure for CJD, and treatment primarily focuses on alleviating symptoms and providing supportive care. This may include medications to manage pain, muscle stiffness, and psychiatric symptoms, as well as physical therapy and palliative care to improve quality of life. There are no known treatments for CJD currently, however there are ways to make them more comfortable before death. Communication: Early in the disease, they can draw up an advanced directive. This is used so they can communicate their decisions in case they become too ill in the later stages. This can decide the place of treatment, medicines, feeding tube, organ donation, and resuscitation. Comfortable Places: Places of treatments include if they want to be cared for at home, in hospice, or in a hospital, with each person having a preference. Support: They and their families each have a specialist team to offer clinical and emotional support.'
    },
    '/cause-and-effect': {
      title: 'Cause & Effect',
      content: 'Creutzfeldt-Jakob disease (CJD) is caused by abnormal prion proteins that lead to brain damage. Cause: Cruetzfeldt-Jakobs (CJD) is a disease caused by abnormal prions in the brain. There are four types of CJD, being Sporadic CJD, Variant CJD, Iatrogenic CJD, and Inherited/Familial CJD. There is currently no cure and all treatments are aimed to make the infected person as comfortable as possible. After symptoms begin, infected people have a median time of 4-5 months before they pass. During this time, Prions are clumping together and building up in brain tissue. This can lead to nerve cell loss and other brain damage. Effect: Cruetzfeldt-Jakobs primarily affects the nervous system. The nervous system is composed of your brain, spinal cord, and nerves. Using electric signals, which work as messages, they communicate across the body. Functions of a properly functioning nervous system are blushing, sweating, and blinking, while also helping to regulate thoughts, memory, learning, emotions, balance, senses, wound healing, sleep, heartbeat and breathing patterns, stress response, digestion and other body processes like puberty and aging. When CJD affects the nervous system, it can lead to rapid mental deterioration, memory loss, behavioral changes, and coordination problems.'
    },
    '/sources': {
      title: 'Sources',
      content: 'Sources for information on Creutzfeldt-Jakob Disease (CJD). These sources provide detailed information on the disease, its symptoms, risk factors, diagnosis, and more. Symptoms Source: CDC Creutzfeldt-Jakob Disease Clinical Overview. Risk Factors Source: PMC Article: Creutzfeldt-Jakob Disease. Diagnosis Source: PubMed Article: Creutzfeldt-Jakob Disease Diagnosis. Treatments Source: NHS Article: Creutzfeldt-Jakob Disease Treatments. Cause & Effect Source: Cleveland Clinic: Nervous System.'
    }
  }

  // Filter results based on search query - only show results that match
  const results = Object.entries(searchableContent).filter(([_, page]) => 
    page.title.toLowerCase().includes(query.toLowerCase()) ||
    page.content.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <main style={{ padding: '20px' }}>
      <h1>Search Results for "{query}"</h1>
      {results.length > 0 ? (
        <div>
          <p>Found {results.length} result(s):</p>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {results.map(([path, page]) => (
              <li key={path} style={{ marginBottom: '15px' }}>
                <a href={path} style={{ fontSize: '18px', fontWeight: 'bold', color: '#0066cc' }}>
                  {page.title}
                </a>
                <p style={{ margin: '5px 0', color: '#666' }}>
                  {page.content.substring(0, 100)}...
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>No results found for "{query}". Try searching for different keywords.</p>
      )}
    </main>
  )
}

// Main App component - root component for the entire application
export default function App() {
  // Update searchQuery and navigate to search results page
  const handleSearch = (query) => {
    // Navigate to search results with the query as a URL parameter
    window.location.href = `/search-results?q=${encodeURIComponent(query)}`
  }

  return (
    <BrowserRouter>
      {/* Display the site header with search bar on the right */}
      <Header onSearch={handleSearch} />
      {/* Define all the routes for the application */}
      <Routes>
        {/* Home page route */}
        <Route path="/" element={<Overview />} />
        {/* CJD information pages */}
        <Route path="/symptoms" element={<Symptoms />} />
        <Route path="/risk-factors" element={<RiskFactors />} />
        <Route path="/diagnosis" element={<Diagnosis />} />
        <Route path="/treatments" element={<Treatments />} />
        <Route path="/cause-and-effect" element={<CauseAndEffect />} />
        <Route path="/sources" element={<Sources />} />
        {/* Quiz/learning page */}
        <Route path="/quiz" element={<Quiz />} />
        {/* Search results page - displays matching content from all pages */}
        <Route path="/search-results" element={<SearchResults />} />
        {/* Catch-all route for pages that don't exist */}
        <Route path="*" element={<main><h1>Page not found</h1><p>Choose a page from the navigation above.</p></main>} />
      </Routes>
    </BrowserRouter>
  )
}
