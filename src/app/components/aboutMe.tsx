"use client";

import { useState } from "react";

interface AboutMeProps {
  onBackgroundChange: (imagePath: string) => void;
}

const AboutMe: React.FC<AboutMeProps> = ({ onBackgroundChange }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [backgroundChanged, setBackgroundChanged] = useState(false);

  const handleBackgroundChange = () => {
    onBackgroundChange("/watson-bg.jpeg");
    setBackgroundChanged(true);

    setTimeout(() => {
      setBackgroundChanged(false);
    }, 3000);
  };

  const closeModal = () => {
    setIsVisible(false);
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsVisible(true)}
        className="fixed top-6 right-6 z-40 bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white font-black px-4 py-3 text-sm border-4 border-black transform hover:scale-105 transition-all"
        style={{
          boxShadow: "6px 6px 0px #000000",
          fontFamily: "Unbounded, monospace, sans-serif",
          transform: "rotate(2deg)",
        }}
      >
        📖 ABOUT THE LEGEND 📖
      </button>

      {/* Modal */}
      {isVisible && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center"
          style={{ zIndex: 100001 }}
          onClick={closeModal}
        >
          {/* Disclaimer */}
          <div
            className="mb-4 bg-yellow-300 border-4 border-black px-6 py-2 font-black text-black text-lg"
            style={{
              boxShadow: "4px 4px 0px #000000",
              fontFamily: "Unbounded, monospace, sans-serif",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            ⚠️ AI GLAZED THIS INTRODUCTION, I DID NOT PERSONALLY WRITE IT :) ⚠️
          </div>

          {/* Main Popup */}
          <div
            className="bg-gradient-to-br from-yellow-300 to-pink-300 border-8 border-black p-6 max-w-2xl max-h-[80vh] overflow-y-auto"
            style={{
              boxShadow: "20px 20px 0px #000000",
              fontFamily: "Unbounded, monospace, sans-serif",
              transform: "rotate(-1deg)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Title Bar */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 flex justify-between items-center border-4 border-black mb-6 -m-6 mb-4">
              <div className="text-white font-black text-lg flex items-center">
                <span className="mr-2">👨‍💻</span>
                WATSON LEWIS-RODRIGUEZ BIO v2.0
              </div>
              <button
                onClick={closeModal}
                className="bg-red-500 hover:bg-red-600 text-black font-black px-3 py-1 border-2 border-black text-sm transform hover:scale-110 transition-all"
              >
                X
              </button>
            </div>

            {/* Content */}
            <div className="space-y-6">
              {/* Header */}
              <div className="text-center">
                <h2 className="text-3xl font-black text-purple-800 mb-2">
                  🚀 WATSON LEWIS-RODRIGUEZ 🚀
                </h2>
                <div className="text-xl text-red-600 font-bold">
                  ⚡ BLOCKCHAIN WIZARD & ENTREPRENEUR EXTRAORDINAIRE ⚡
                </div>
              </div>

              {/* Bio Sections */}
              <div className="bg-cyan-200 border-4 border-black p-4">
                <h3 className="text-xl font-black text-blue-800 mb-2">
                  🌍 THE GLOBAL NOMAD
                </h3>
                <p className="text-black font-bold">
                  Born in Chicago, raised in Nebraska, lived half his life in
                  England, and currently building in Austin, Texas! This
                  legendary developer has traveled the world creating
                  world-changing applications! 🌎✈️
                </p>
              </div>

              <div className="bg-lime-200 border-4 border-black p-4">
                <h3 className="text-xl font-black text-green-800 mb-2">
                  🏢 CURRENT VENTURES
                </h3>
                <ul className="text-black font-bold space-y-1">
                  <li>
                    🔥 <strong>ARTHUR LABS</strong> - Revolutionary Web2/Web3
                    marketplace platform
                  </li>
                  <li>
                    💼 <strong>YOU SHOULD MEET</strong> - Networking for
                    entrepreneurs
                  </li>
                  <li>
                    🏛️ <strong>Zirio DAO</strong> - Blockchain governance
                    pioneer
                  </li>
                  <li>
                    📊 <strong>Polkadot Validator</strong> - Contributing to
                    decentralized future!
                  </li>
                </ul>
              </div>

              <div className="bg-pink-200 border-4 border-black p-4">
                <h3 className="text-xl font-black text-purple-800 mb-2">
                  💪 SUPERPOWERS
                </h3>
                <div className="grid grid-cols-2 gap-2 text-black font-bold">
                  <div>⚡ Frontend Developer</div>
                  <div>🚀 Business Creator</div>
                  <div>🥊 Self-Proclaimed Boxer</div>
                  <div>🌐 Global Entrepreneur</div>
                  <div>📈 Web3 Pioneer</div>
                  <div>🎯 Marketplace Wizard</div>
                </div>
              </div>

              <div className="bg-orange-200 border-4 border-black p-4">
                <h3 className="text-xl font-black text-orange-800 mb-2">
                  🏆 EPIC ACHIEVEMENTS
                </h3>
                <ul className="text-black font-bold space-y-1">
                  <li>
                    🚀 Reduces marketplace development from 6 months to 1 week!
                  </li>
                  <li>📺 Boosts media exposure for entrepreneurs by 500%!</li>
                  <li>⚡ Cuts manual replication time by 80%!</li>
                  <li>🌍 Enabling global entrepreneurship through Web3!</li>
                  <li>🔗 Building immutable, on-chain portfolios!</li>
                </ul>
              </div>

              <div className="bg-yellow-200 border-4 border-black p-4">
                <h3 className="text-xl font-black text-yellow-800 mb-2">
                  🎓 EDUCATION & NETWORK
                </h3>
                <p className="text-black font-bold">
                  📚 Metropolitan Community College graduate
                  <br />
                  🤝 307+ LinkedIn connections
                  <br />
                  🏛️ Texas Blockchain community leader
                  <br />
                  🌍 Web3 Foundation collaborator
                  <br />
                  🔥 Featured in VoyageDenver, Bold Journey, and Canvas Rebel!
                </p>
              </div>

              {/* Background Change Button */}
              <div className="text-center">
                <button
                  onClick={handleBackgroundChange}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-black px-8 py-4 text-xl border-4 border-black transform hover:scale-105 transition-all bounce"
                  style={{
                    boxShadow: "8px 8px 0px #000000",
                    animation: "bounce 2s infinite",
                  }}
                >
                  {backgroundChanged
                    ? "✨ MUCH WOW APPLIED! ✨"
                    : "🌟 SO BEAUTIFUL MUCH WOW 🌟"}
                </button>
                {backgroundChanged && (
                  <div className="mt-2 text-green-700 font-black text-lg animate-pulse">
                    BACKGROUND CHANGED! WATSON IS NOW EVERYWHERE! 🎉
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="bg-black text-center p-4 border-4 border-white">
                <div className="text-lime-400 font-black text-lg">
                  🎯 CURRENTLY BUILDING THE FUTURE OF BLOCKCHAIN! 🎯
                </div>
                <div className="text-cyan-300 text-sm mt-2">
                  ⭐ Connect with this legend on LinkedIn, Medium, and beyond!
                  ⭐
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AboutMe;
