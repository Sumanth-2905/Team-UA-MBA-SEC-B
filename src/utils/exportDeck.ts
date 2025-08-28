import { slides } from "../constants/slides";

export const handleExportDeck = async () => {
  // Create a new window for printing all slides
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  // Build HTML content with all slides
  let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>AI Planning Presentation Deck - Unexpected Allies</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: 'Inter', -apple-system, system-ui, sans-serif;
          background: #0a0a0f;
          color: #e0e6ff;
          line-height: 1.6;
        }
        .slide-page { 
          width: 100vw; 
          height: 100vh; 
          page-break-after: always; 
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          position: relative;
          background: linear-gradient(135deg, #0a0a0f 0%, #111127 50%, #0f3460 100%);
        }
        .slide-page:last-child { page-break-after: avoid; }
        .slide-header {
          position: absolute;
          top: 20px;
          left: 20px;
          right: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12px;
          color: #00d4ff;
          font-weight: 500;
        }
        .slide-content {
          max-width: 90%;
          text-align: center;
          z-index: 10;
        }
        .slide-title {
          font-size: 3rem;
          font-weight: bold;
          color: #00d4ff;
          margin-bottom: 2rem;
          text-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
        }
        .slide-subtitle {
          font-size: 1.5rem;
          color: #64ffda;
          margin-bottom: 1rem;
        }
        .slide-text {
          font-size: 1.1rem;
          color: #e0e6ff;
          margin-bottom: 1rem;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
        }
        @media print {
          .slide-page { 
            width: 210mm; 
            height: 297mm; 
            page-break-after: always;
          }
        }
        .cyber-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
          opacity: 0.3;
        }
      </style>
    </head>
    <body>
  `;

  // Add each slide as a page
  slides.forEach((slide, index) => {
    htmlContent += `
      <div class="slide-page">
        <div class="cyber-grid"></div>
        <div class="slide-header">
          <div>Unexpected Allies - AI Planning Presentation</div>
          <div>${index + 1} / ${slides.length}</div>
        </div>
        <div class="slide-content">
          <h1 class="slide-title">${slide.title}</h1>
          <div class="slide-subtitle">Application of AI in Planning</div>
          <div class="slide-text">
            ${index === 0 ? 'Team Introduction - MBA Section B' : ''}
            ${index === 1 ? 'The Predictive Enterprise: Leveraging AI for Strategic Advantage in Management Planning' : ''}
            ${index === 2 ? 'Understanding the Modern Planning Challenge' : ''}
            ${index === 3 ? 'Traditional Planning Methods and Limitations' : ''}
            ${index === 4 ? 'Real-world Case Study Analysis' : ''}
            ${index === 5 ? 'AI-Powered Solution Framework' : ''}
            ${index === 6 ? 'Four Pillars of AI-Driven Planning' : ''}
            ${index === 7 ? 'Implementation Phase 1: Foundation' : ''}
            ${index === 8 ? 'Implementation Phase 2: Integration' : ''}
            ${index === 9 ? 'Competitive Advantage Through AI' : ''}
            ${index === 10 ? 'Strategic Recommendations' : ''}
            ${index === 11 ? 'Team Credits and Acknowledgments' : ''}
          </div>
        </div>
      </div>
    `;
  });

  htmlContent += '</body></html>';
  
  printWindow.document.write(htmlContent);
  printWindow.document.close();
  
  // Wait for content to load then print
  setTimeout(() => {
    printWindow.focus();
    printWindow.print();
  }, 1000);
};