// ===========================
// Accordion Module for Why Marsmind Section
// ===========================

function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    if (accordionHeaders.length === 0) return;
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordionItem = this.closest('.accordion-item');
            const accordionContent = accordionItem.querySelector('.accordion-content');
            const accordionIcon = this.querySelector('.accordion-icon');
            const isActive = accordionItem.classList.contains('active');
            
            // Close all other accordion items
            document.querySelectorAll('.accordion-item').forEach(item => {
                if (item !== accordionItem) {
                    item.classList.remove('active');
                    const content = item.querySelector('.accordion-content');
                    const icon = item.querySelector('.accordion-icon');
                    if (content) {
                        content.classList.remove('show');
                    }
                    if (icon) {
                        icon.textContent = '+';
                    }
                }
            });
            
            // Toggle current accordion item
            if (!isActive) {
                accordionItem.classList.add('active');
                accordionContent.classList.add('show');
                accordionIcon.textContent = '−';
            } else {
                accordionItem.classList.remove('active');
                accordionContent.classList.remove('show');
                accordionIcon.textContent = '+';
            }
        });
    });
    
    // Optional: Auto-rotate through accordion items
    let currentIndex = 0;
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    function autoRotate() {
        if (document.hidden || accordionItems.length === 0) return;
        
        // Click the next accordion header
        currentIndex = (currentIndex + 1) % accordionItems.length;
        const header = accordionItems[currentIndex].querySelector('.accordion-header');
        if (header) {
            header.click();
        }
    }
    
    // Start auto-rotation every 6 seconds
    let rotationInterval = setInterval(autoRotate, 6000);
    
    // Pause rotation on hover
    const accordionSection = document.querySelector('.accordion-section');
    if (accordionSection) {
        accordionSection.addEventListener('mouseenter', () => {
            clearInterval(rotationInterval);
        });
        
        accordionSection.addEventListener('mouseleave', () => {
            clearInterval(rotationInterval);
            rotationInterval = setInterval(autoRotate, 6000);
        });
    }
    
    // Pause rotation when page is hidden
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            clearInterval(rotationInterval);
        } else {
            clearInterval(rotationInterval);
            rotationInterval = setInterval(autoRotate, 6000);
        }
    });
}

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = initAccordion;
}