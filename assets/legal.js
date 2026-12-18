document.addEventListener('DOMContentLoaded', () => {
  const legalLinksContainer = document.querySelector('[data-legal-links]');
  if (!legalLinksContainer) return;

  const links = document.createElement('nav');
  links.className = 'legal-links';
  links.setAttribute('aria-label', 'Legal information');
  links.innerHTML = `
    <button type="button" data-legal="terms">Terms of Service</button>
    <button type="button" data-legal="privacy">Privacy Policy</button>
  `;
  legalLinksContainer.appendChild(links);

  const dialog = document.createElement('dialog');
  dialog.className = 'legal-dialog';
  dialog.setAttribute('aria-labelledby', 'legal-dialog-title');
  dialog.innerHTML = `
    <div class="legal-dialog-header">
      <h2 id="legal-dialog-title"></h2>
      <button type="button" class="legal-dialog-close" aria-label="Close">&times;</button>
    </div>
    <div class="legal-dialog-content"></div>
  `;
  document.body.appendChild(dialog);

  const documents = {
    terms: {
      title: 'Terms of Service',
      content: `
        <p class="legal-draft-notice">Draft for review. The effective date and terms must be confirmed before publication.</p>
        <p>Welcome to Danao Security Services Inc.'s website. By using this website, you agree to these terms.</p>
        <h3>Website use</h3>
        <p>You may use this website for lawful purposes only. Do not misuse the website, submit false information, or attempt to disrupt its operation.</p>
        <h3>Services and inquiries</h3>
        <p>Information on this website describes our services generally and is not a binding offer. Service details, pricing, and responsibilities are subject to a separate written agreement.</p>
        <p>Submitting an inquiry or job application does not guarantee a response, service agreement, interview, or employment.</p>
        <h3>Emergencies</h3>
        <p>This website is not monitored as an emergency response channel. For an emergency, contact the appropriate local emergency services.</p>
        <h3>Intellectual property</h3>
        <p>Website content, including text, branding, and images, may not be reproduced or used commercially without permission from the relevant rights holder.</p>
        <h3>Image rights and concerns</h3>
        <p>This website may include images owned by third parties. If you believe an image is being used without authorization, please contact <a href="mailto:info@danaosecurity.com">info@danaosecurity.com</a> with a link to the page, a description of the image, and information establishing your rights. We will review the concern and take appropriate action, which may include removing the image.</p>
        <h3>Privacy</h3>
        <p>Information submitted through this website is handled in accordance with our Privacy Policy. Please avoid submitting sensitive information unless requested through an appropriate channel.</p>
        <h3>Availability and liability</h3>
        <p>We aim to keep website information accurate and available, but cannot guarantee that it will always be complete, current, or uninterrupted. Any limitations on liability are subject to applicable law.</p>
        <h3>Changes</h3>
        <p>We may update these terms and will post the revised version here with an updated effective date.</p>
        <h3>Contact</h3>
        <p>For questions about these terms, contact <a href="mailto:info@danaosecurity.com">info@danaosecurity.com</a>.</p>
      `,
    },
    privacy: {
      title: 'Privacy Policy',
      content: `
        <p class="legal-draft-notice">Draft for review. The effective date, retention periods, privacy contact, service providers, and handling practices must be confirmed before publication.</p>
        <p>Danao Security Services Inc. respects your privacy. This notice explains how we handle personal information submitted through our website.</p>
        <h3>Information we collect</h3>
        <p>When you contact us or apply for a position, you may provide your name, contact details, inquiry, application details, and any documents you choose to attach.</p>
        <h3>How we use your information</h3>
        <p>We use this information to respond to inquiries, assess job applications, communicate with you, and meet applicable legal obligations.</p>
        <h3>Sharing and confidentiality</h3>
        <p>Information you submit is intended for authorized personnel handling your inquiry or application. We use FormSubmit, a third-party service, to transmit website form submissions. Other website providers, such as hosting and font providers, may receive technical information when you visit the site.</p>
        <p>We take reasonable steps to protect personal information, but no online transmission can be guaranteed completely secure. Please avoid submitting sensitive information unless necessary.</p>
        <h3>Retention and your rights</h3>
        <p>We retain information for [insert retention periods] or as required by law. Subject to applicable law, you may request access to or correction of your personal information, or raise a privacy concern, by contacting us below.</p>
        <h3>Contact</h3>
        <p>For privacy questions or requests, contact [insert verified privacy contact].</p>
        <h3>Changes</h3>
        <p>We may update this notice and publish the revised version here.</p>
      `,
    },
  };

  links.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-legal]');
    if (!button) return;
    const documentContent = documents[button.dataset.legal];
    if (!documentContent) return;
    dialog.querySelector('#legal-dialog-title').textContent = documentContent.title;
    dialog.querySelector('.legal-dialog-content').innerHTML = documentContent.content;
    dialog.scrollTop = 0;
    dialog.showModal();
  });

  dialog.querySelector('.legal-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    }
  });
});
