let data = {
  tpl: 'corporate',
  color: '#1e3a8a',
  personal: {},
  exp: [],
  edu: [],
  skills: []
};

let editing = null;

const demo = {
  corporate: {
    personal: { name: "Jean Dupont", title: "Directeur Commercial", email: "jean@email.com", phone: "+33 6 12 34 56 78", location: "Paris, France", summary: "Professionnel expérimenté avec 10 ans d'expertise dans la gestion commerciale et le développement stratégique. Spécialisé dans l'optimisation des processus de vente et la gestion d'équipes pluridisciplinaires." },
    exp: [
      { id: 1, role: "Directeur Commercial", org: "Entreprise SA", start: "2018-01", end: "", now: true, desc: "<ul><li>Supervision d'une équipe de 15 commerciaux</li><li>Augmentation du CA de 35% en 3 ans</li><li>Mise en place de nouveaux processus CRM</li></ul>" },
      { id: 2, role: "Responsable Ventes", org: "Startup Tech", start: "2015-03", end: "2017-12", now: false, desc: "<ul><li>Développement du marché européen</li><li>Signature de 12 nouveaux contrats majeurs</li></ul>" }
    ],
    edu: [{ id: 1, role: "MBA Marketing", org: "HEC Paris", start: "2013-09", end: "2015-06", now: false, desc: "Mention Bien" }],
    skills: ["Gestion d'équipe", "CRM", "Négociation", "Stratégie B2B", "Excel", "Leadership"]
  },
  modern: {
    personal: { name: "Marie Claire", title: "UX Designer Senior", email: "marie@email.com", phone: "+33 7 23 45 67 89", location: "Lyon, France", summary: "Designer passionnée par l'expérience utilisateur et l'innovation digitale. 6 ans d'expérience dans la conception de produits SaaS et applications mobiles." },
    exp: [
      { id: 1, role: "UX Designer Senior", org: "Agence Digitale", start: "2019-06", end: "", now: true, desc: "<ul><li>Conception UX pour 20+ projets clients</li><li>Facilitation d'ateliers design thinking</li><li>Création de design systems</li></ul>" },
      { id: 2, role: "UI Designer", org: "Studio Créatif", start: "2016-09", end: "2019-05", now: false, desc: "<ul><li>Design d'interfaces web et mobile</li><li>Prototypage interactif</li></ul>" }
    ],
    edu: [{ id: 1, role: "Master Design Interactif", org: "École de Design", start: "2014-09", end: "2016-06", now: false, desc: "" }],
    skills: ["Figma", "Sketch", "Adobe XD", "Prototypage", "User Research", "HTML/CSS"]
  },
  minimal: {
    personal: { name: "Thomas Bernard", title: "Développeur Full Stack", email: "thomas@email.com", phone: "+33 6 98 76 54 32", location: "Bordeaux, France", summary: "Développeur autonome et passionné par les nouvelles technologies. Expert React et Node.js avec une appétence pour l'architecture cloud." },
    exp: [
      { id: 1, role: "Lead Developer", org: "TechCorp", start: "2020-01", end: "", now: true, desc: "<ul><li>Architecture microservices</li><li>Mentoring équipe de 4 développeurs</li><li>Migration cloud AWS</li></ul>" },
      { id: 2, role: "Développeur Web", org: "Agence Web", start: "2017-06", end: "2019-12", now: false, desc: "<ul><li>Développement frontend React</li><li>API REST Node.js</li></ul>" }
    ],
    edu: [{ id: 1, role: "Licence Informatique", org: "Université Bordeaux", start: "2014-09", end: "2017-06", now: false, desc: "" }],
    skills: ["React", "Node.js", "TypeScript", "AWS", "Docker", "PostgreSQL"]
  },
  creative: {
    personal: { name: "Sarah Lefebvre", title: "Directrice Artistique", email: "sarah@email.com", phone: "+33 6 11 22 33 44", location: "Marseille, France", summary: "Créative visionnaire avec 8 ans d'expérience en direction artistique print et digital. Spécialisée dans l'identité visuelle et les campagnes multicanaux." },
    exp: [
      { id: 1, role: "Directrice Artistique", org: "Agence Premium", start: "2018-03", end: "", now: true, desc: "<ul><li>Direction créative 50+ campagnes</li><li>Supervision équipe de 8 graphistes</li><li>15 prix de créativité</li></ul>" },
      { id: 2, role: "Graphiste Senior", org: "Studio Paris", start: "2014-09", end: "2018-02", now: false, desc: "<ul><li>Création d'identités visuelles</li><li>Conception éditoriale</li></ul>" }
    ],
    edu: [{ id: 1, role: "DNSEP Design", org: "École des Beaux-Arts", start: "2012-09", end: "2014-06", now: false, desc: "" }],
    skills: ["Direction Artistique", "Adobe CC", "Branding", "Motion Design", "Stratégie Créative"]
  }
};

function startWith(template) {
  data.tpl = template;
  const useDemo = document.getElementById('useDemo').checked;
  
  if (useDemo) {
    const d = demo[template];
    data.personal = {...d.personal};
    data.exp = [...d.exp];
    data.edu = [...d.edu];
    data.skills = [...d.skills];
    data.color = template === 'creative' ? '#7c3aed' : template === 'modern' ? '#2563eb' : '#1e3a8a';
  } else {
    data.personal = {name:'',title:'',email:'',phone:'',location:'',summary:''};
    data.exp = []; data.edu = []; data.skills = [];
    data.color = '#1e3a8a';
  }
  
  document.getElementById('welcome').style.display = 'none';
  document.getElementById('app').style.display = 'flex';
  initEditor();
  render();
}

function initEditor() {
  document.getElementById('f-name').value = data.personal.name;
  document.getElementById('f-title').value = data.personal.title;
  document.getElementById('f-email').value = data.personal.email;
  document.getElementById('f-phone').value = data.personal.phone;
  document.getElementById('f-location').value = data.personal.location;
  document.getElementById('f-summary').innerHTML = data.personal.summary;
  document.documentElement.style.setProperty('--primary', data.color);
  document.getElementById('colorPick').value = data.color;
  renderLists();
}

function renderLists() {
  const expList = document.getElementById('exp-list');
  expList.innerHTML = data.exp.map(e => `
    <div class="item-row" onclick="editExp(${e.id})">
      <div class="title">${e.role}</div>
      <div class="sub">${e.org} | ${formatDate(e.start)} - ${e.now ? 'Present' : formatDate(e.end)}</div>
      <button class="del" onclick="event.stopPropagation();delExp(${e.id})"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');
  
  const eduList = document.getElementById('edu-list');
  eduList.innerHTML = data.edu.map(e => `
    <div class="item-row" onclick="editEdu(${e.id})">
      <div class="title">${e.role}</div>
      <div class="sub">${e.org}</div>
      <button class="del" onclick="event.stopPropagation();delEdu(${e.id})"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');
  
  const skillsBox = document.getElementById('skills-box');
  skillsBox.innerHTML = data.skills.map((s,i) => `
    <span class="skill-tag">${s} <button onclick="delSkill(${i})"><i class="fas fa-times"></i></button></span>
  `).join('');
}

function updateCV() {
  data.personal.name = document.getElementById('f-name').value;
  data.personal.title = document.getElementById('f-title').value;
  data.personal.email = document.getElementById('f-email').value;
  data.personal.phone = document.getElementById('f-phone').value;
  data.personal.location = document.getElementById('f-location').value;
  data.personal.summary = document.getElementById('f-summary').innerHTML;
  render();
}

function setColor(c) {
  data.color = c;
  document.documentElement.style.setProperty('--primary', c);
  render();
}

function render() {
  const container = document.getElementById('cv-content');
  container.className = 'cv-a4 tpl-' + data.tpl;
  container.style.color = data.tpl === 'modern' && data.tpl !== 'modern' ? '#1e293b' : 'inherit';
  
  let html = '';
  if (data.tpl === 'corporate') html = renderCorp();
  else if (data.tpl === 'modern') html = renderMod();
  else if (data.tpl === 'minimal') html = renderMin();
  else if (data.tpl === 'creative') html = renderCre();
  
  container.innerHTML = html;
  
  // Check page overflow
  setTimeout(checkOverflow, 100);
}

function checkOverflow() {
  const cv = document.getElementById('cv-content');
  const status = document.getElementById('pageStatus');
  
  // A4 height in pixels at 96 DPI = 1123px
  const maxHeight = 1123 - 80; // minus margins (20mm ~ 75px each side)
  const actualHeight = cv.scrollHeight;
  
  if (actualHeight > maxHeight) {
    status.innerHTML = '<i class="fas fa-exclamation-triangle"></i> 2 Pages!';
    status.className = 'page-status warning';
    
    // Auto-scale font to fit
    const scale = maxHeight / actualHeight;
    const currentSize = parseFloat(window.getComputedStyle(cv).fontSize);
    cv.style.fontSize = (currentSize * scale * 0.95) + 'pt';
  } else {
    status.innerHTML = '<i class="fas fa-check-circle"></i> Fits 1 Page';
    status.className = 'page-status';
    cv.style.fontSize = ''; // Reset to CSS default
  }
}

function renderCorp() {
  return `
    <header>
      <h1>${data.personal.name}</h1>
      <div class="title">${data.personal.title}</div>
      <div class="contact">${data.personal.email} | ${data.personal.phone} | ${data.personal.location}</div>
    </header>
    ${data.personal.summary ? `<section><p>${data.personal.summary}</p></section>` : ''}
    
    ${data.exp.length ? `
    <section>
      <h2>Professional Experience</h2>
      ${data.exp.map(e => `
        <div class="exp-item">
          <div class="exp-head">
            <span>${e.role}</span>
            <span>${formatDate(e.start)} - ${e.now ? 'Present' : formatDate(e.end)}</span>
          </div>
          <div class="exp-sub">${e.org}</div>
          <div class="exp-desc">${e.desc}</div>
        </div>
      `).join('')}
    </section>
    ` : ''}
    
    ${data.edu.length ? `
    <section>
      <h2>Education</h2>
      ${data.edu.map(e => `
        <div class="exp-item">
          <div class="exp-head">
            <span>${e.role}</span>
            <span>${formatDate(e.start)} - ${formatDate(e.end)}</span>
          </div>
          <div class="exp-sub">${e.org}</div>
        </div>
      `).join('')}
    </section>
    ` : ''}
    
    ${data.skills.length ? `
    <section>
      <h2>Skills</h2>
      <div class="skills">${data.skills.join(' • ')}</div>
    </section>
    ` : ''}
  `;
}

function renderMod() {
  return `
    <aside>
      <h1>${data.personal.name}</h1>
      <div class="job-title">${data.personal.title}</div>
      <div class="contact-info"><i class="fas fa-envelope"></i> ${data.personal.email}</div>
      <div class="contact-info"><i class="fas fa-phone"></i> ${data.personal.phone}</div>
      <div class="contact-info"><i class="fas fa-map-marker"></i> ${data.personal.location}</div>
      
      <h2>Skills</h2>
      <div>
        ${data.skills.map(s => `<span class="m-skill">${s}</span>`).join('')}
      </div>
    </aside>
    <main>
      ${data.personal.summary ? `
      <section>
        <h2>Profile</h2>
        <p>${data.personal.summary}</p>
      </section>
      ` : ''}
      
      ${data.exp.length ? `
      <section>
        <h2>Experience</h2>
        ${data.exp.map(e => `
          <div class="exp-item">
            <div style="display:flex; justify-content:space-between; align-items:baseline;">
              <span class="exp-title">${e.role}</span>
              <span class="exp-date">${formatDate(e.start)} - ${e.now ? 'Present' : formatDate(e.end)}</span>
            </div>
            <div class="exp-company">${e.org}</div>
            <div class="exp-desc">${e.desc}</div>
          </div>
        `).join('')}
      </section>
      ` : ''}
      
      ${data.edu.length ? `
      <section>
        <h2>Education</h2>
        ${data.edu.map(e => `
          <div class="exp-item">
            <div style="display:flex; justify-content:space-between;">
              <span class="exp-title">${e.role}</span>
              <span class="exp-date">${formatDate(e.start)} - ${formatDate(e.end)}</span>
            </div>
            <div class="exp-company">${e.org}</div>
          </div>
        `).join('')}
      </section>
      ` : ''}
    </main>
  `;
}

function renderMin() {
  return `
    <h1>${data.personal.name}</h1>
    <div class="title">${data.personal.title}</div>
    <div class="contact-bar">
      <span>${data.personal.email}</span>
      <span>•</span>
      <span>${data.personal.phone}</span>
      <span>•</span>
      <span>${data.personal.location}</span>
    </div>
    
    ${data.personal.summary ? `
    <section>
      <h2>About</h2>
      <p>${data.personal.summary}</p>
    </section>
    ` : ''}
    
    ${data.exp.length ? `
    <section>
      <h2>Experience</h2>
      ${data.exp.map(e => `
        <div class="exp-item">
          <div class="exp-date">${formatDate(e.start)}<br>${e.now ? 'Present' : formatDate(e.end)}</div>
          <div class="exp-body">
            <h3>${e.role}</h3>
            <div class="org">${e.org}</div>
            <div class="desc">${e.desc}</div>
          </div>
        </div>
      `).join('')}
    </section>
    ` : ''}
    
    ${data.edu.length ? `
    <section>
      <h2>Education</h2>
      ${data.edu.map(e => `
        <div class="exp-item">
          <div class="exp-date">${formatDate(e.start)}<br>${formatDate(e.end)}</div>
          <div class="exp-body">
            <h3>${e.role}</h3>
            <div class="org">${e.org}</div>
          </div>
        </div>
      `).join('')}
    </section>
    ` : ''}
    
    ${data.skills.length ? `
    <section>
      <h2>Skills</h2>
      <div class="skills-list">${data.skills.join(' • ')}</div>
    </section>
    ` : ''}
  `;
}

function renderCre() {
  return `
    <header>
      <h1>${data.personal.name}</h1>
      <div class="title">${data.personal.title}</div>
      <div class="contact">
        <span>${data.personal.email}</span>
        <span>${data.personal.phone}</span>
        <span>${data.personal.location}</span>
      </div>
    </header>
    
    ${data.personal.summary ? `
    <section>
      <h2>Profile</h2>
      <p>${data.personal.summary}</p>
    </section>
    ` : ''}
    
    ${data.exp.length ? `
    <section>
      <h2>Experience</h2>
      ${data.exp.map(e => `
        <div class="exp-item">
          <div class="exp-head">
            <span>${e.role}</span>
            <span>${formatDate(e.start)} - ${e.now ? 'Present' : formatDate(e.end)}</span>
          </div>
          <div class="exp-sub">${e.org}</div>
          <div class="exp-desc">${e.desc}</div>
        </div>
      `).join('')}
    </section>
    ` : ''}
    
    ${data.edu.length ? `
    <section>
      <h2>Education</h2>
      ${data.edu.map(e => `
        <div class="exp-item">
          <div class="exp-head">
            <span>${e.role}</span>
            <span>${formatDate(e.start)} - ${formatDate(e.end)}</span>
          </div>
          <div class="exp-sub">${e.org}</div>
        </div>
      `).join('')}
    </section>
    ` : ''}
    
    ${data.skills.length ? `
    <section>
      <h2>Expertise</h2>
      <div class="skills">
        ${data.skills.map(s => `<span class="skill-pill">${s}</span>`).join('')}
      </div>
    </section>
    ` : ''}
  `;
}

function formatDate(d) {
  if (!d) return '';
  const [y,m] = d.split('-');
  return `${m}/${y}`;
}

function addExp() { openModal('exp', null); }
function addEdu() { openModal('edu', null); }

function openModal(type, id) {
  editing = {type, id};
  const modal = document.getElementById('modal');
  const item = id ? (type==='exp' ? data.exp.find(x=>x.id===id) : data.edu.find(x=>x.id===id)) : null;
  
  document.getElementById('mod-title').textContent = id ? 'Edit' : 'Add';
  document.getElementById('mod-id').value = id || '';
  document.getElementById('mod-role').value = item ? item.role : '';
  document.getElementById('mod-org').value = item ? item.org : '';
  document.getElementById('mod-start').value = item ? item.start : '';
  document.getElementById('mod-end').value = item ? item.end : '';
  document.getElementById('mod-now').checked = item ? item.now : false;
  document.getElementById('mod-desc').innerHTML = item ? item.desc : '';
  
  modal.classList.add('show');
}

function closeModal() {
  document.getElementById('modal').classList.remove('show');
  editing = null;
}

function saveItem() {
  const item = {
    id: editing.id || Date.now(),
    role: document.getElementById('mod-role').value,
    org: document.getElementById('mod-org').value,
    start: document.getElementById('mod-start').value,
    end: document.getElementById('mod-end').value,
    now: document.getElementById('mod-now').checked,
    desc: document.getElementById('mod-desc').innerHTML
  };
  
  if (editing.type === 'exp') {
    if (editing.id) {
      const idx = data.exp.findIndex(e => e.id === editing.id);
      data.exp[idx] = item;
    } else {
      data.exp.push(item);
    }
  } else {
    if (editing.id) {
      const idx = data.edu.findIndex(e => e.id === editing.id);
      data.edu[idx] = item;
    } else {
      data.edu.push(item);
    }
  }
  
  closeModal();
  renderLists();
  render();
}

function editExp(id) { openModal('exp', id); }
function editEdu(id) { openModal('edu', id); }
function delExp(id) { data.exp = data.exp.filter(e => e.id !== id); renderLists(); render(); }
function delEdu(id) { data.edu = data.edu.filter(e => e.id !== id); renderLists(); render(); }

function addSkill() {
  const val = document.getElementById('f-skill').value.trim();
  if (val && !data.skills.includes(val)) {
    data.skills.push(val);
    document.getElementById('f-skill').value = '';
    renderLists();
    render();
  }
}
function delSkill(i) { data.skills.splice(i,1); renderLists(); render(); }

function fmt(cmd) {
  document.execCommand(cmd, false, null);
  document.getElementById('mod-desc').focus();
}

function resetAll() {
  if (confirm('Start over? All data will be lost.')) {
    location.reload();
  }
}

// Load saved if exists
window.onload = () => {
  const saved = localStorage.getItem('cvbuilder-v5');
  if (saved) {
    data = JSON.parse(saved);
    document.getElementById('welcome').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    initEditor();
    render();
  }
};

// Auto save
setInterval(() => {
  localStorage.setItem('cvbuilder-v5', JSON.stringify(data));
}, 3000);
// Switch template without losing data
function switchTemplate(newTemplate) {
  // Save current data first
  saveToStorage();
  
  // Update template
  data.tpl = newTemplate;
  
  // Update UI - mark active button
  document.querySelectorAll('.tpl-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.tpl === newTemplate) {
      btn.classList.add('active');
    }
  });
  
  // Re-render CV with new template
  render();
  
  // Show toast
  showToast(`Switched to ${newTemplate} template`);
}

// Helper function for toast
function showToast(message) {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    background: #1e293b;
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    font-size: 0.9rem;
    z-index: 9999;
    animation: slideUp 0.3s;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 2000);
}

// Update initEditor() to mark current template as active
function initEditor() {
  // ... existing code ...
  
  // Mark current template as active
  document.querySelectorAll('.tpl-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.tpl === data.tpl) {
      btn.classList.add('active');
    }
  });
}
