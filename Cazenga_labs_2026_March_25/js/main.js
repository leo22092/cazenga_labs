document.addEventListener("DOMContentLoaded", () => {
    // Inject Email links
    document.querySelectorAll('[data-inject="email"]').forEach(el => {
        if (el.tagName === 'A') {
            el.href = `mailto:${siteData.contact.email}`;
            el.innerHTML = `📧 ${siteData.contact.email}`;
        }
    });
        document.querySelectorAll('[data-inject="emailtwo"]').forEach(el => {
        if (el.tagName === 'A') {
            el.href = `mailto:${siteData.contact.emailtwo}`;
            el.innerHTML = `📧 ${siteData.contact.emailtwo}`;
        }
    });

    // Inject Phone links
    document.querySelectorAll('[data-inject="phone"]').forEach(el => {
        if (el.tagName === 'A') {
            const cleanPhone = siteData.contact.phone.replace(/[^0-9+]/g, '');
            el.href = `tel:${cleanPhone}`;
            el.innerHTML = `📞 ${siteData.contact.phone}`;
        }
    });

    // Inject LinkedIn links
    document.querySelectorAll('[data-inject="linkedin"]').forEach(el => el.href = siteData.contact.linkedin);

    // Inject WhatsApp links
    document.querySelectorAll('[data-inject="whatsapp"]').forEach(el => el.href = siteData.contact.whatsapp);

    // Inject Facebook links
    document.querySelectorAll('[data-inject="facebook"]').forEach(el => el.href = siteData.contact.facebook);

    // Inject Text Content
    const injectText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = text;
    };
    injectText('about-intro', siteData.companyTexts.aboutIntro);
    injectText('about-detailed', siteData.companyTexts.aboutDetailed);
    injectText('vision-text', siteData.companyTexts.vision);
    injectText('mission-text', siteData.companyTexts.mission);
    
    injectText('company-name', siteData.companyTexts.companyDetails.name);
    injectText('company-gst', siteData.companyTexts.companyDetails.gst);
    injectText('company-pan', siteData.companyTexts.companyDetails.pan);

    // Inject Addresses
    const formatAddress = (addrObj) => addrObj.lines.join('<br>');
    injectText('corp-address', formatAddress(siteData.addresses.corporate));
    injectText('disp-address', formatAddress(siteData.addresses.dispatch));

    // Inject Products
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
        let cards = '';
        siteData.products.forEach(p => {
            cards += `
                <div class="product-tile fade-in">
                    <span class="product-category">${p.category}</span>
                    <h3>${p.name}</h3>
                    <p class="product-short">${p.shortDesc}</p>
                    <div class="product-details" id="detail-${p.id}">
                        <p>${p.details}</p>
                    </div>
                    <button class="know-more-btn" onclick="toggleProduct('${p.id}')">Know More</button>
                </div>
            `;
        });
        productGrid.innerHTML = cards;
    }

    // Inject Jobs
    const jobGrid = document.getElementById('job-grid');
    if (jobGrid) {
        let jobsHtml = '';
        siteData.jobs.forEach(job => {
            jobsHtml += `
                <div class="career-card fade-in">
                    <img src="${job.image}" alt="${job.title}">
                    <div class="career-content">
                        <h3>${job.title}</h3>
                        <p><strong>Department:</strong> ${job.department}</p>
                        <p><strong>Location:</strong> ${job.location}</p>
                        <a href="${siteData.contact.linkedin}" target="_blank" class="apply-btn">Apply Now</a>
                    </div>
                </div>
            `;
        });
        jobGrid.innerHTML = jobsHtml;
    }

    // Inject Open Positions list
    const openPositionsList = document.getElementById('open-positions-list');
    if (openPositionsList) {
        let positionsHtml = '';
        siteData.openPositions.forEach(pos => positionsHtml += `<li>${pos}</li>`);
        openPositionsList.innerHTML = positionsHtml;
    }

    // Inject Specialties
    const specialtyGrid = document.getElementById('specialty-grid');
    if (specialtyGrid) {
        let specHtml = '';
        siteData.specialties.forEach(s => {
            specHtml += `
                <div class="specialty-tile fade-in">
                    <div class="specialty-icon">${s.icon}</div>
                    <h3>${s.name}</h3>
                    <p class="specialty-desc">${s.desc}</p>
                </div>
            `;
        });
        specialtyGrid.innerHTML = specHtml;
    }
});

// Global function for toggle product details
window.toggleProduct = function(id) {
    const detailDiv = document.getElementById(`detail-${id}`);
    const btn = detailDiv.nextElementSibling;
    if (detailDiv.style.display === 'block') {
        detailDiv.style.display = 'none';
        btn.innerText = 'Know More';
    } else {
        detailDiv.style.display = 'block';
        btn.innerText = 'Show Less';
    }
};
