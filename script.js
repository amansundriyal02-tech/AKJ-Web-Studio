const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const enquiryForm = document.getElementById('enquiry-form');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!enquiryForm.reportValidity()) return;
    const data = new FormData(enquiryForm);
    const message = [
      'Hello AKJ Web Studio, I would like to enquire about a project.',
      '',
      'Name: ' + data.get('name'),
      'Email: ' + data.get('email'),
      'Service: ' + data.get('service'),
      'Business / industry: ' + (data.get('business') || 'Not specified'),
      'Estimated budget: ' + (data.get('budget') || 'Not specified'),
      'Preferred timeline: ' + (data.get('timeline') || 'Not specified'),
      '',
      'Project details:',
      data.get('message')
    ].join('\n');
    const whatsappUrl = 'https://wa.me/918395063041?text=' + encodeURIComponent(message);
    window.location.href = whatsappUrl;
  });
}

document.querySelectorAll('[data-package]').forEach(link => {
  link.addEventListener('click', () => {
    const service = document.querySelector('#enquiry-form select[name="service"]');
    const message = document.querySelector('#enquiry-form textarea[name="message"]');
    if (service) {
      service.value = link.dataset.package === 'Custom Solution' ? 'Web application' : (link.dataset.package.toLowerCase().includes('support') || link.dataset.package.toLowerCase().includes('care') ? 'Maintenance & support' : 'Business website');
    }
    if (message && !message.value.trim()) {
      message.value = 'I am interested in the ' + link.dataset.package + ' package. Please share the next steps and a project-specific quote.';
    }
  });
});
