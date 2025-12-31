
import React, { useState, useRef, useCallback } from 'react';
import Header from './components/Header';
import LetterCard from './components/LetterCard';
import LetterForm from './components/LetterForm';
import LetterPreview from './components/LetterPreview';
import { LetterType, LetterData, INITIAL_DATA } from './types';

const App: React.FC = () => {
  const [selectedType, setSelectedType] = useState<LetterType>(LetterType.OFFER_IT);
  const [formData, setFormData] = useState<LetterData>(INITIAL_DATA);
  const [isGenerating, setIsGenerating] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleDataChange = useCallback((newData: Partial<LetterData>) => {
    setFormData(prev => ({ ...prev, ...newData }));
  }, []);

  const handleTypeSelect = (type: LetterType) => {
    setSelectedType(type);
    if (type === LetterType.EXPERIENCE) {
      setFormData(prev => ({ ...prev, endDate: new Date().toISOString().split('T')[0] }));
    }
  };

  const downloadPDF = async () => {
    if (!previewRef.current) return;
    setIsGenerating(true);

    try {
      const element = previewRef.current;
      const canvas = await (window as any).html2canvas(element, {
        scale: 3, // Higher scale for better print quality
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const { jsPDF } = (window as any).jspdf;
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${formData.employeeName.replace(/\s+/g, '_')}_${selectedType.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <Header />

      <main className="flex-grow p-4 md:p-8 max-w-7xl mx-auto w-full">
        {/* Step 1: Select Type */}
        <section className="mb-16 no-print">
          <div className="flex flex-col items-center text-center mb-10">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Generate Official HR Letters</h2>
            <p className="text-slate-500 mt-3 text-lg max-w-2xl">Streamline your hiring and documentation process with our professional, ready-to-use templates.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <LetterCard 
              type={LetterType.OFFER_IT}
              isSelected={selectedType === LetterType.OFFER_IT}
              onSelect={handleTypeSelect}
              description="Offer for Tech & Digital roles."
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>}
            />
            <LetterCard 
              type={LetterType.OFFER_SALES}
              isSelected={selectedType === LetterType.OFFER_SALES}
              onSelect={handleTypeSelect}
              description="Offer for Sales & Revenue roles."
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
            />
            <LetterCard 
              type={LetterType.INTERNSHIP}
              isSelected={selectedType === LetterType.INTERNSHIP}
              onSelect={handleTypeSelect}
              description="Onboard new interns."
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>}
            />
            <LetterCard 
              type={LetterType.JOINING}
              isSelected={selectedType === LetterType.JOINING}
              onSelect={handleTypeSelect}
              description="Formal joining invitation."
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
            />
            <LetterCard 
              type={LetterType.EXPERIENCE}
              isSelected={selectedType === LetterType.EXPERIENCE}
              onSelect={handleTypeSelect}
              description="Proof of service certificate."
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
            />
          </div>
        </section>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-8 sticky top-24">
            <LetterForm 
              type={selectedType} 
              data={formData} 
              onChange={handleDataChange} 
            />
            
            <div className="bg-indigo-600 p-8 rounded-2xl shadow-xl shadow-indigo-600/20 no-print group">
              <div className="mb-6">
                <h3 className="text-white font-black text-lg mb-1">Generate PDF</h3>
                <p className="text-indigo-100 text-sm opacity-80">Export this document as a high-quality A4 PDF for official use.</p>
              </div>
              <button
                onClick={downloadPDF}
                disabled={isGenerating}
                className="w-full bg-white text-indigo-600 font-black py-4 px-6 rounded-xl hover:bg-indigo-50 transition-all active:scale-[0.98] flex items-center justify-center space-x-3 disabled:opacity-50 shadow-lg shadow-indigo-900/20"
              >
                {isGenerating ? (
                   <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                   </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                )}
                <span>{isGenerating ? 'Processing...' : 'Download Document'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 overflow-x-auto rounded-2xl">
            <div className="mb-6 flex items-center justify-between no-print px-2">
               <h2 className="text-xl font-black text-slate-800 flex items-center uppercase tracking-tight">
                <span className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-lg flex items-center justify-center mr-3 text-sm font-black shadow-inner">
                  P
                </span>
                Document Preview
              </h2>
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
              </div>
            </div>
            <div className="scale-[0.9] origin-top md:scale-100">
              <LetterPreview type={selectedType} data={formData} previewRef={previewRef} />
            </div>
          </div>
        </div>
      </main>

      <footer className="py-12 bg-white border-t border-slate-100 text-center text-slate-400 text-xs no-print mt-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 uppercase tracking-widest font-black">
          <p>&copy; {new Date().getFullYear()} Branding Height Corporate</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Security</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
          </div>
          <p>Version 2.2.0-Release</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
