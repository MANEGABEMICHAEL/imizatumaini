import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home'), [isMenuOpen, setIsMenuOpen] = useState(false), [donationAmount, setDonationAmount] = useState(''), [selectedPaymentMethod, setSelectedPaymentMethod] = useState('orange'), [currentSlide, setCurrentSlide] = useState(0)
  const [communityProposals, setCommunityProposals] = useState([
    {id:1,title:"Gestion des finances familiales",votes:15,author:"Marie Kabongo",date:"2024-01-15"},
    {id:2,title:"Informatique de base pour seniors",votes:12,author:"Jean-Pierre Mbuyi",date:"2024-01-14"},
    {id:3,title:"Cuisine nutritionnelle",votes:8,author:"Sarah Ntumba",date:"2024-01-13"}
  ])
  const [userVotes, setUserVotes] = useState([])
  const [newProposal, setNewProposal] = useState({title:'', author:'', description:''})
  const [showProposalForm, setShowProposalForm] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(true)
  
  useEffect(() => {
    const interval = setInterval(() => setCurrentSlide((prev) => (prev + 1) % 7), 8000)
    return () => clearInterval(interval)
  }, [])
  
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode')
      document.body.classList.remove('light-mode')
    } else {
      document.body.classList.add('light-mode')
      document.body.classList.remove('dark-mode')
    }
  }, [isDarkMode])
  
  const essentialTrainings = [
    {id:1,title:"Gestion du Stress et Trauma",description:"Apprenez à gérer le stress post-traumatique",duration:"6 semaines",level:"Débutant",icon:"🧠"},
    {id:2,title:"Communication Familiale",description:"Techniques de communication au sein de la famille",duration:"4 semaines",level:"Intermédiaire",icon:"💬"},
    {id:3,title:"Éducation des Enfants",description:"Méthodes d'éducation positives et efficaces",duration:"8 semaines",level:"Tous niveaux",icon:"👨‍👩‍👧‍👦"},
    {id:4,title:"Gestion Budgétaire",description:"Planification financière pour les familles",duration:"5 semaines",level:"Débutant",icon:"💰"},
    {id:5,title:"Premiers Secours",description:"Gestes de premiers secours essentiels",duration:"3 semaines",level:"Débutant",icon:"🏥"},
    {id:6,title:"Droit Familial",description:"Droits et obligations familiaux en RDC",duration:"6 semaines",level:"Intermédiaire",icon:"⚖️"}
  ]
  
  const handleDonate = () => {
    if (donationAmount) {
      const paymentMethods = {orange:"+243 815 123 456",mpesa:"+243 975 123 456",airtel:"+243 970 123 456",bank:"RAWBANK RDC00123456789"}
      alert(`Merci pour votre don de ${donationAmount}$!\n\nVeuillez effectuer le paiement via:\n${selectedPaymentMethod.toUpperCase()}: ${paymentMethods[selectedPaymentMethod]}\n\nRéférence: FAM-${Date.now()}`)
      setDonationAmount('')
    }
  }
  
  const handleVote = (proposalId) => {
    if (!userVotes.includes(proposalId)) {
      setCommunityProposals(communityProposals.map(proposal => 
        proposal.id === proposalId ? { ...proposal, votes: proposal.votes + 1 } : proposal
      ))
      setUserVotes([...userVotes, proposalId])
    }
  }
  
  const handleNewProposal = (e) => {
    e.preventDefault()
    if (newProposal.title && newProposal.author) {
      const proposal = {
        id: Date.now(),
        title: newProposal.title,
        author: newProposal.author,
        description: newProposal.description,
        votes: 0,
        date: new Date().toISOString().split('T')[0]
      }
      setCommunityProposals([proposal, ...communityProposals])
      setNewProposal({title:'', author:'', description:''})
      setShowProposalForm(false)
      alert('Votre proposition de formation a été soumise avec succès!')
    }
  }
  
  const gallerySlides = [
    {img:"https://img.freepik.com/photos-premium/desordre-dans-rues-afrique_433905-5975.jpg",text:"🇨🇩 Enfants de Nos Héros - L'Avenir"},
    {img:"https://images.radio-canada.ca/q_auto,w_960/v1/ici-premiere/16x9/congo-famille-guerre-enfants-hdm.jpg",text:"👦👧 Fiers Enfants de Militaires"},
    {img:"https://tse3.mm.bing.net/th/id/OIP.OTB_w9fW7DRGpkCCL6st1gHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",text:"📚 Éducation - Notre Priorité"},
    {img:"https://www.makanisi.org/wp-content/uploads/2024/05/FARDC-Presidence-RDC.jpg",text:"🎓 Formation des Jeunes Générations"},
    {img:"https://lpost.be/wp-content/uploads/2024/07/Belgaimage-RDC-armee.jpg",text:"🛡️ Protection et Soutien Familial"},
    {img:"https://ds.static.rtbf.be/article/image/1920x1080/a/a/e/8d3b008de4b4e76ca9f4d5a23f5073ea-1722415799.jpg",text:"🌟 Espoir et Résilience"},
    {img:"https://tse4.mm.bing.net/th/id/OIP.2VBZgYmc6WhJqjlSXxAVtQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",text:"🕊️ Paix pour Nos Enfants"}
  ]
  
  const paymentMethods = [
    {id:'orange',name:'Orange Money',phone:'+243 815 123 456',icon:'🟠'},
    {id:'mpesa',name:'MPesa',phone:'+243 975 123 456',icon:'🟢'},
    {id:'airtel',name:'Airtel Money',phone:'+243 970 123 456',icon:'🔵'},
    {id:'bank',name:'Virement Bancaire',phone:'RAWBANK RDC00123456789',icon:'🏦'}
  ]
  
  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo-container">
            <img src="./IMIZATUMAINILOGO.png" alt="Imiza Tumaini" className="logo-image" onError={(e) => {e.target.src = '/IMIZATUMAINILOGO.png'}} />
          </div>
          <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span><span></span><span></span>
          </button>
          <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
            <button onClick={() => setActiveSection('home')}>Accueil</button>
            <button onClick={() => setActiveSection('mission')}>Mission</button>
            <button onClick={() => setActiveSection('program')}>Programme</button>
            <button onClick={() => setActiveSection('support')}>Soutien Psy</button>
            <button onClick={() => setActiveSection('training')}>Formations</button>
            <button onClick={() => setActiveSection('donation')}>Dons</button>
            <button onClick={() => setActiveSection('contact')}>Contact</button>
            <button 
              className="theme-toggle-nav" 
              onClick={() => setIsDarkMode(!isDarkMode)}
              title={isDarkMode ? "Mode clair" : "Mode sombre"}
            >
              {isDarkMode ? "☀️" : "🌙"}
            </button>
          </nav>
        </div>
      </header>

      <main className="main">
        {activeSection === 'home' && (
          <section className="section">
            <div className="hero">
              <div className="hero-content">
                <h1>Familles Militaires Congolaises</h1>
                <p>Soutien, Formation et Communauté pour nos Héros et leurs Familles</p>
                <div className="hero-buttons">
                  <button className="btn-primary" onClick={() => setActiveSection('donation')}>💝 Soutenir Nos Familles</button>
                  <button className="btn-secondary" onClick={() => setActiveSection('training')}>📚 Voir les Formations</button>
                </div>
              </div>
              <div className="hero-image">
                <div className="military-gallery">
                  {gallerySlides.map((slide, index) => (
                    <div key={index} className={`gallery-slide ${currentSlide === index ? 'active' : ''}`}>
                      <img src={slide.img} alt={`Slide ${index + 1}`} />
                      <div className="slide-overlay"><span>{slide.text}</span></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="statistics">
              <div className="stats-grid">
                <div className="stat-card"><h3>5000+</h3><p>Familles Soutenues</p></div>
                <div className="stat-card"><h3>50+</h3><p>Formations Disponibles</p></div>
                <div className="stat-card"><h3>100+</h3><p>Experts Bénévoles</p></div>
                <div className="stat-card"><h3>15+</h3><p>Années d'Expérience</p></div>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'mission' && (
          <section className="section">
            <h1>Notre Mission</h1>
            <div className="mission-content">
              <div className="mission-card">
                <h2>🎯 Vision</h2>
                <p>Devenir la référence nationale en matière de soutien aux familles militaires, en créant une communauté forte, résiliente et autonome.</p>
              </div>
              <div className="mission-card">
                <h2>🛡️ Mission Principale</h2>
                <p>Fournir un soutien complet et adapté aux familles militaires congolaises à travers des services psychologiques, des formations professionnelles et un accompagnement personnalisé.</p>
              </div>
              
              <div className="nos-valeurs-section">
                <h2>💚 Nos Valeurs Fondamentales</h2>
                <p className="valeurs-intro">Nos valeurs guident chaque action et décision, assurant que nous servons nos familles militaires avec intégrité, compassion et excellence.</p>
                
                <div className="values-grid-expanded">
                  <div className="value-item-expanded">
                    <div className="value-header">
                      <span className="value-icon">🤝</span>
                      <h3>Solidarité</h3>
                    </div>
                    <div className="value-content">
                      <p>Nous sommes là les uns pour les autres, créant un réseau de soutien inébranlable où chaque famille militaire trouve aide et réconfort.</p>
                      <ul>
                        <li>Soutien mutuel entre familles</li>
                        <li>Partage d'expériences et solutions</li>
                        <li>Entraide dans les moments difficiles</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="value-item-expanded">
                    <div className="value-header">
                      <span className="value-icon">🛡️</span>
                      <h3>Protection</h3>
                    </div>
                    <div className="value-content">
                      <p>Protéger et soutenir nos familles en garantissant leur sécurité, leur bien-être et leur dignité face aux défis de la vie militaire.</p>
                      <ul>
                        <li>Sécurité physique et émotionnelle</li>
                        <li>Défense des droits familiaux</li>
                        <li>Environnement sécurisant</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="value-item-expanded">
                    <div className="value-header">
                      <span className="value-icon">📚</span>
                      <h3>Éducation</h3>
                    </div>
                    <div className="value-content">
                      <p>Former pour autonomiser, en fournissant les connaissances et compétences nécessaires pour l'indépendance et la réussite.</p>
                      <ul>
                        <li>Accès à l'éducation de qualité</li>
                        <li>Formation professionnelle continue</li>
                        <li>Développement des compétences</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="value-item-expanded">
                    <div className="value-header">
                      <span className="value-icon">🌍</span>
                      <h3>Paix</h3>
                    </div>
                    <div className="value-content">
                      <p>Construire un avenir pacifique pour nos enfants en promouvant la réconciliation, l'harmonie et la compréhension mutuelle.</p>
                      <ul>
                        <li>Médiation familiale</li>
                        <li>Éducation à la paix</li>
                        <li>Construction de ponts communautaires</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="value-item-expanded">
                    <div className="value-header">
                      <span className="value-icon">🏆</span>
                      <h3>Excellence</h3>
                    </div>
                    <div className="value-content">
                      <p>Poursuivre l'excellence dans tous nos services, en maintenant les plus hauts standards de qualité et de professionnalisme.</p>
                      <ul>
                        <li>Services de qualité supérieure</li>
                        <li>Formation continue du personnel</li>
                        <li>Amélioration continue</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="value-item-expanded">
                    <div className="value-header">
                      <span className="value-icon">💪</span>
                      <h3>Résilience</h3>
                    </div>
                    <div className="value-content">
                      <p>Développer la force intérieure et la capacité à rebondir face aux adversités, transformant les défis en opportunités de croissance.</p>
                      <ul>
                        <li>Renforcement psychologique</li>
                        <li>Soutien dans les transitions</li>
                        <li>Cultivation de l'endurance</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'program' && (
          <section className="section">
            <h1>Nos Programmes</h1>
            <div className="programs-grid">
              <div className="program-card">
                <div className="program-icon">🧠</div>
                <h3>Santé Mentale</h3>
                <p>Soutien psychologique individuel et familial pour gérer le stress et le trauma.</p>
                <ul>
                  <li>Thérapie individuelle</li>
                  <li>Conseil familial</li>
                  <li>Groupes de soutien</li>
                </ul>
              </div>
              <div className="program-card">
                <div className="program-icon">🎓</div>
                <h3>Éducation</h3>
                <p>Programmes éducatifs pour enfants et adultes des familles militaires.</p>
                <ul>
                  <li>Soutien scolaire</li>
                  <li>Orientation professionnelle</li>
                  <li>Bourses d'études</li>
                </ul>
              </div>
              <div className="program-card">
                <div className="program-icon">💼</div>
                <h3>Développement Économique</h3>
                <p>Formation professionnelle et aide à la création d'entreprises.</p>
                <ul>
                  <li>Formations techniques</li>
                  <li>Micro-crédit</li>
                  <li>Accompagnement entrepreneurial</li>
                </ul>
              </div>
              <div className="program-card">
                <div className="program-icon">🏥</div>
                <h3>Santé et Bien-être</h3>
                <p>Accès aux soins de santé et programmes de bien-être.</p>
                <ul>
                  <li>Consultations médicales</li>
                  <li>Campagnes de vaccination</li>
                  <li>Programmes nutritionnels</li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'support' && (
          <section className="section">
            <h1>Soutien Psychologique</h1>
            <div className="support-content">
              <div className="support-intro">
                <h2>🧠 Votre Bien-être Mental est Notre Priorité</h2>
                <p>Nous offrons un soutien psychologique complet et confidentiel aux familles militaires confrontées aux défis uniques de la vie militaire.</p>
              </div>
              
              <div className="support-services">
                <div className="support-service">
                  <h3>👥 Thérapie Individuelle</h3>
                  <p>Sessions individuelles confidentielles avec des psychologues spécialisés dans les traumatismes militaires.</p>
                  <button className="btn-primary">Prendre Rendez-vous</button>
                </div>
                
                <div className="support-service">
                  <h3>👨‍👩‍👧‍👦 Thérapie Familiale</h3>
                  <p>Thérapie familiale pour renforcer les liens et améliorer la communication au sein de la famille.</p>
                  <button className="btn-primary">Prendre Rendez-vous</button>
                </div>
                
                <div className="support-service">
                  <h3>👥 Groupes de Soutien</h3>
                  <p>Groupes de parole et soutien entre familles militaires pour partager expériences et solutions.</p>
                  <button className="btn-primary">Rejoindre un Groupe</button>
                </div>
                
                <div className="support-service">
                  <h3>📞 Soutien d'Urgence</h3>
                  <p>Ligne d'écoute 24/7 pour les situations de crise et soutien immédiat.</p>
                  <button className="btn-primary">Appeler Maintenant</button>
                </div>
              </div>
              
              <div className="support-team">
                <h2>🏥 Notre Équipe de Spécialistes</h2>
                <div className="team-grid">
                  <div className="team-member">
                    <div className="member-avatar">👨‍⚕️</div>
                    <h4>Dr. Jean Mukendi</h4>
                    <p>Psychologue clinicien - 15 ans d'expérience</p>
                  </div>
                  <div className="team-member">
                    <div className="member-avatar">👩‍⚕️</div>
                    <h4>Dr. Marie Ntumba</h4>
                    <p>Thérapeute familiale - 12 ans d'expérience</p>
                  </div>
                  <div className="team-member">
                    <div className="member-avatar">👨‍⚕️</div>
                    <h4>Dr. Pierre Kabongo</h4>
                    <p>Psychiatre - 20 ans d'expérience</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'about' && (
          <section className="section">
            <h1>À Propos de Imiza Tumaini</h1>
            <p>Nous sommes une organisation dédiée au soutien des familles militaires congolaises à travers des services psychologiques, des formations et une communauté solidaire.</p>
          </section>
        )}

        {activeSection === 'training' && (
          <section className="section">
            <h1>Nos Formations</h1>
            <div className="trainings-grid">
              {essentialTrainings.map(training => (
                <div key={training.id} className="training-card">
                  <div className="training-icon">{training.icon}</div>
                  <h3>{training.title}</h3>
                  <p>{training.description}</p>
                  <div className="training-meta">
                    <span className="duration">{training.duration}</span>
                    <span className="level">{training.level}</span>
                  </div>
                  <button className="btn-primary">S'inscrire</button>
                </div>
              ))}
            </div>
            
            <div className="community-proposals">
              <div className="proposals-header">
                <h2>💡 Propositions de la Communauté</h2>
                <button className="btn-secondary" onClick={() => setShowProposalForm(!showProposalForm)}>
                  {showProposalForm ? 'Annuler' : 'Proposer une formation'}
                </button>
              </div>
              
              {showProposalForm && (
                <div className="proposal-form">
                  <h3>Proposer une nouvelle formation</h3>
                  <form onSubmit={handleNewProposal}>
                    <div className="form-group">
                      <input type="text" placeholder="Titre de la formation" value={newProposal.title} onChange={(e) => setNewProposal({...newProposal, title: e.target.value})} required />
                    </div>
                    <div className="form-group">
                      <input type="text" placeholder="Votre nom" value={newProposal.author} onChange={(e) => setNewProposal({...newProposal, author: e.target.value})} required />
                    </div>
                    <div className="form-group">
                      <textarea placeholder="Description de la formation" value={newProposal.description} onChange={(e) => setNewProposal({...newProposal, description: e.target.value})} rows="3" required />
                    </div>
                    <button type="submit" className="btn-primary">Soumettre la proposition</button>
                  </form>
                </div>
              )}
              
              <div className="proposals-grid">
                {communityProposals.map(proposal => (
                  <div key={proposal.id} className="proposal-card">
                    <h3>{proposal.title}</h3>
                    <p className="proposal-author">Par {proposal.author} • {proposal.date}</p>
                    {proposal.description && <p className="proposal-description">{proposal.description}</p>}
                    <div className="proposal-stats">
                      <span className="votes">👍 {proposal.votes} votes</span>
                      <button 
                        className={`vote-btn ${userVotes.includes(proposal.id) ? 'voted' : ''}`}
                        onClick={() => handleVote(proposal.id)}
                        disabled={userVotes.includes(proposal.id)}
                      >
                        {userVotes.includes(proposal.id) ? 'Déjà voté' : 'Voter'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeSection === 'donation' && (
          <section className="section">
            <h1>Soutenez Nos Familles</h1>
            <div className="donation-container">
              <div className="donation-form">
                <h2>Faire un Don</h2>
                <div className="amount-options">
                  {['10','25','50','100','500'].map(amount => (
                    <button key={amount} className={`amount-btn ${donationAmount === amount ? 'active' : ''}`} onClick={() => setDonationAmount(amount)}>
                      {amount}$
                    </button>
                  ))}
                </div>
                <input type="number" placeholder="Montant personnalisé" value={donationAmount} onChange={(e) => setDonationAmount(e.target.value)} />
                <div className="payment-methods">
                  {paymentMethods.map(method => (
                    <label key={method.id} className={`payment-option ${selectedPaymentMethod === method.id ? 'selected' : ''}`}>
                      <input type="radio" name="payment" value={method.id} checked={selectedPaymentMethod === method.id} onChange={(e) => setSelectedPaymentMethod(e.target.value)} />
                      <div className="payment-info">
                        <div className="payment-logo">{method.icon}</div>
                        <div>
                          <strong>{method.name}</strong>
                          <span>{method.phone}</span>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
                <button className="btn-primary" onClick={handleDonate}>Envoyer le Don</button>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'contact' && (
          <section className="section">
            <h1>Contactez-Nous</h1>
            <div className="contact-container">
              <div className="contact-form">
                <h2>Envoyez-nous un Message</h2>
                <form>
                  <div className="form-group"><input type="text" placeholder="Votre nom complet" required /></div>
                  <div className="form-group"><input type="email" placeholder="Votre email" required /></div>
                  <div className="form-group"><input type="tel" placeholder="Votre téléphone" /></div>
                  <div className="form-group">
                    <select required>
                      <option value="">Sélectionnez le type de demande</option>
                      <option value="psychological">Soutien psychologique</option>
                      <option value="training">Information sur les formations</option>
                      <option value="donation">Questions sur les dons</option>
                      <option value="other">Autre</option>
                    </select>
                  </div>
                  <div className="form-group"><textarea placeholder="Votre message" rows="5" required></textarea></div>
                  <button type="submit" className="btn-primary">Envoyer le Message</button>
                </form>
              </div>
              <div className="contact-info">
                <h2>Nos Coordonnées</h2>
                <div className="contact-block">
                  <div className="contact-header">
                    <h3>🏢 Imiza Tumaini - Familles Militaires</h3>
                    <p>Toutes nos coordonnées en un seul endroit</p>
                  </div>
                  <div className="contact-details">
                    <div className="contact-detail">
                      <span className="contact-icon">📍</span>
                      <div className="contact-text">
                        <strong>Adresse</strong>
                        <p>Avenue des Forces Armées, Kinshasa<br/>République Démocratique du Congo</p>
                      </div>
                    </div>
                    <div className="contact-detail">
                      <span className="contact-icon">📞</span>
                      <div className="contact-text">
                        <strong>Téléphone</strong>
                        <p>+243 123 456 789 (Principal)<br/>+243 987 654 321 (Urgence)</p>
                      </div>
                    </div>
                    <div className="contact-detail">
                      <span className="contact-icon">📧</span>
                      <div className="contact-text">
                        <strong>Email</strong>
                        <p>info@famillesmilitaires.cd<br/>support@famillesmilitaires.cd</p>
                      </div>
                    </div>
                    <div className="contact-detail">
                      <span className="contact-icon">⏰</span>
                      <div className="contact-text">
                        <strong>Horaires</strong>
                        <p>Lundi - Vendredi: 8h00 - 18h00<br/>Samedi: 9h00 - 16h00<br/>Urgence: 24/7</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>À Propos</h3>
            <p>Nous soutenons les familles militaires congolaises à travers des services psychologiques, des formations et une communauté solidaire.</p>
          </div>
          <div className="footer-section">
            <h3>Services</h3>
            <ul><li>Soutien Psychologique</li><li>Formations</li><li>Community</li><li>Dons</li></ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>📍 Kinshasa, RDC<br/>📞 +243 123 456 789<br/>📧 info@famillesmilitaires.cd</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Familles Militaires Congolaises. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
