import React from 'react';

export default function ShopifySection() {
  const tableData = [
    "Fullstore Customization",
    "Custom Theme Development",
    "Complex Theme Configuration",
    "Headless Commerce Development",
    "Integration Specialist",
    "Performance Optimization",
    "Advanced Troubleshooting"
  ];

  return (
    <main className="w-full bg-[#050b11] text-white">
      {/* TOP SECTION: Radial Gradient Background */}
      <section className="relative w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#245b54] via-[#091e1f] to-[#050b11] pt-20 pb-12 flex flex-col items-center">
        
        {/* Main Headline (Serif font like the image) */}
        <h1 className="text-center font-serif text-[2.5rem] md:text-[3.2rem] leading-[1.15] max-w-3xl mb-8 text-[#e2e8f0]">
          Build a High Converting Shopify<br />Stores Across Your Brand
        </h1>

        {/* Copper/Brown Button */}
        <button className="bg-[#bd8762] hover:bg-[#a67451] text-white font-medium text-sm px-10 py-3 rounded-full mb-16 tracking-wide transition-colors">
          Start a Project
        </button>

        {/* Large Shopify Logo & Text */}
        <div className="flex items-center gap-4 mb-8">
          {/* Shopify Bag Icon */}
          <svg viewBox="0 0 448 512" className="w-14 h-14 text-[#95bf47]" fill="currentColor">
            <path d="M388.3 126.9l-38.3-88.6C345 27.2 334.6 20.3 322.9 20.3H125.1c-11.7 0-22.1 6.9-27.1 18l-38.3 88.6c-4.3 9.9-3.7 21.3 1.6 30.7s14.4 15.2 25.5 15.2h374.6c11.1 0 20.3-5.8 25.5-15.2 5.2-9.5 5.8-20.9 1.4-30.7zM113.1 152.8l27.1-62.7c1.3-3.1 4.3-5.1 7.7-5.1h152.2c3.4 0 6.4 2 7.7 5.1l27.1 62.7H113.1zM422.5 192.8H25.5C11.4 192.8 0 204.2 0 218.3v247.2c0 14.1 11.4 25.5 25.5 25.5h397.1c14.1 0 25.5-11.4 25.5-25.5V218.3c-.1-14.1-11.5-25.5-25.6-25.5zM358 358.4c-12 11.2-27.3 17.1-43.2 17.1-15.9 0-31.2-5.9-43.2-17.1-12-11.2-18.9-26.6-18.9-43.2 0-16.6 6.9-32 18.9-43.2 12-11.2 27.3-17.1 43.2-17.1 15.9 0 31.2 5.9 43.2 17.1 12 11.2 18.9 26.6 18.9 43.2 0 16.6-6.9 32-18.9 43.2z"/>
          </svg>
          <span className="text-white text-[3.5rem] font-bold tracking-tighter italic lowercase pr-4">
            shopify
          </span>
        </div>
      </section>

      {/* BOTTOM SECTION: Table */}
      <section className="w-full bg-[#050b11] flex justify-center pb-24 px-6 relative z-10">
        <div className="w-full max-w-4xl relative">
          
          {/* Highlighted Column Background (Absolute position for exact layering) */}
          <div className="absolute right-0 top-0 bottom-0 w-[140px] bg-[#143231] rounded-2xl z-0 shadow-lg"></div>

          <div className="relative z-10 grid grid-cols-[1fr_140px_140px] w-full">
            
            {/* --- TABLE HEADERS --- */}
            <div className="pb-8"></div> {/* Empty Top Left */}
            
            {/* Standard Header */}
            <div className="flex justify-center items-center gap-2 pb-8">
              <ShopifyMiniIcon />
              <span className="font-semibold text-white text-base italic lowercase">shopify</span>
            </div>
            
            {/* Highlighted Header */}
            <div className="flex justify-center items-center gap-2 pb-8 pt-4">
              <ShopifyMiniIcon />
              <span className="font-semibold text-white text-base italic lowercase">shopify</span>
            </div>

            {/* --- TABLE ROWS --- */}
            {tableData.map((item, index) => (
              <React.Fragment key={index}>
                {/* Left Text: Using cursive/stylized font to match image */}
                <div className="py-4 border-b border-[#1f2d38] font-[cursive] text-[15px] text-[#cbd5e1] tracking-wide">
                  {item}
                </div>
                
                {/* Middle Checkmark */}
                <div className="py-4 flex justify-center border-b border-[#1f2d38]">
                  <CheckIcon />
                </div>
                
                {/* Right Checkmark (Inside highlighted column, border blends in) */}
                <div className="py-4 flex justify-center border-b border-[#1f3a38]">
                  <CheckIcon />
                </div>
              </React.Fragment>
            ))}

            {/* --- TABLE FOOTER --- */}
            <div className="pt-6">
              <a href="#" className="text-[#94a3b8] text-sm hover:text-white transition-colors flex items-center font-sans">
                Read more <span className="ml-2 text-[10px]">➔</span>
              </a>
            </div>
            <div></div> {/* Empty Bottom Middle */}
            <div></div> {/* Empty Bottom Right */}

          </div>
        </div>
      </section>
    </main>
  );
}

// Mini Shopify Icon for table headers
function ShopifyMiniIcon() {
  return (
    <svg viewBox="0 0 448 512" className="w-4 h-4 text-[#95bf47]" fill="currentColor">
      <path d="M388.3 126.9l-38.3-88.6C345 27.2 334.6 20.3 322.9 20.3H125.1c-11.7 0-22.1 6.9-27.1 18l-38.3 88.6c-4.3 9.9-3.7 21.3 1.6 30.7s14.4 15.2 25.5 15.2h374.6c11.1 0 20.3-5.8 25.5-15.2 5.2-9.5 5.8-20.9 1.4-30.7zM113.1 152.8l27.1-62.7c1.3-3.1 4.3-5.1 7.7-5.1h152.2c3.4 0 6.4 2 7.7 5.1l27.1 62.7H113.1zM422.5 192.8H25.5C11.4 192.8 0 204.2 0 218.3v247.2c0 14.1 11.4 25.5 25.5 25.5h397.1c14.1 0 25.5-11.4 25.5-25.5V218.3c-.1-14.1-11.5-25.5-25.6-25.5zM358 358.4c-12 11.2-27.3 17.1-43.2 17.1-15.9 0-31.2-5.9-43.2-17.1-12-11.2-18.9-26.6-18.9-43.2 0-16.6 6.9-32 18.9-43.2 12-11.2 27.3-17.1 43.2-17.1 15.9 0 31.2 5.9 43.2 17.1 12 11.2 18.9 26.6 18.9 43.2 0 16.6-6.9 32-18.9 43.2z"/>
    </svg>
  );
}

// Thin Check Icon
function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#cbd5e1]">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
}