"use client";

import { useState, useEffect } from "react";

interface Upgrade {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  cps: number; // cookies per second
  owned: number;
  description: string;
}

const UPGRADES: Upgrade[] = [
  {
    id: "grandma",
    name: "Grandma",
    emoji: "👵",
    cost: 15,
    cps: 1,
    owned: 0,
    description: "A nice grandma to bake cookies",
  },
  {
    id: "farm",
    name: "Cookie Farm",
    emoji: "🚜",
    cost: 100,
    cps: 8,
    owned: 0,
    description: "Grows cookie trees",
  },
  {
    id: "mine",
    name: "Cookie Mine",
    emoji: "⛏️",
    cost: 1100,
    cps: 47,
    owned: 0,
    description: "Mines cookies from the earth",
  },
  {
    id: "factory",
    name: "Cookie Factory",
    emoji: "🏭",
    cost: 12000,
    cps: 260,
    owned: 0,
    description: "Mass produces cookies",
  },
  {
    id: "bank",
    name: "Cookie Bank",
    emoji: "🏦",
    cost: 130000,
    cps: 1400,
    owned: 0,
    description: "Generates cookie interest",
  },
  {
    id: "temple",
    name: "Cookie Temple",
    emoji: "🛕",
    cost: 1400000,
    cps: 7800,
    owned: 0,
    description: "Summons cookies from beyond",
  },
];

const CookieClicker = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [cookies, setCookies] = useState(0);
  const [totalCookies, setTotalCookies] = useState(0);
  const [upgrades, setUpgrades] = useState<Upgrade[]>(UPGRADES);
  const [cookiesPerSecond, setCookiesPerSecond] = useState(0);

  // Calculate total CPS
  useEffect(() => {
    const totalCPS = upgrades.reduce((total, upgrade) => {
      return total + upgrade.cps * upgrade.owned;
    }, 0);
    setCookiesPerSecond(totalCPS);
  }, [upgrades]);

  // Auto-generate cookies
  useEffect(() => {
    if (cookiesPerSecond > 0) {
      const interval = setInterval(() => {
        setCookies((prev) => prev + cookiesPerSecond);
        setTotalCookies((prev) => prev + cookiesPerSecond);
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [cookiesPerSecond]);

  const clickCookie = () => {
    setCookies((prev) => prev + 1);
    setTotalCookies((prev) => prev + 1);
  };

  const buyUpgrade = (upgradeId: string) => {
    const upgrade = upgrades.find((u) => u.id === upgradeId);
    if (!upgrade || cookies < upgrade.cost) return;

    setCookies((prev) => prev - upgrade.cost);
    setUpgrades((prev) =>
      prev.map((u) =>
        u.id === upgradeId
          ? {
              ...u,
              owned: u.owned + 1,
              cost: Math.floor(u.cost * 1.15), // Increase cost by 15%
            }
          : u,
      ),
    );
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return Math.floor(num).toString();
  };

  return (
    <>
      {/* Trigger Button */}
      {!isVisible && (
        <button
          onClick={() => setIsVisible(true)}
          className="fixed top-6 left-6 z-40 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-black font-black px-4 py-3 text-sm border-4 border-black transform hover:scale-105 transition-all"
          style={{
            boxShadow: "6px 6px 0px #000000",
            fontFamily: "Unbounded, monospace, sans-serif",
            transform: "rotate(-3deg)",
          }}
        >
          🍪 ACCEPT COOKEZ() 🍪
        </button>
      )}

      {/* Game Window */}
      {isVisible && (
        <div
          className="fixed top-20 left-6 bg-black border-4 border-orange-500 shadow-2xl"
          style={{
            zIndex: 100000,
            boxShadow: "0 0 30px rgba(255, 165, 0, 0.3), 8px 8px 0px #000000",
            fontFamily: "Unbounded, monospace, sans-serif",
            background: "linear-gradient(145deg, #2d1810, #1a0f08)",
            width: "400px",
            maxHeight: "80vh",
          }}
        >
          {/* Title Bar */}
          <div className="bg-gradient-to-r from-orange-500 to-yellow-500 p-2 flex justify-between items-center border-b-2 border-orange-400">
            <div className="text-black font-black text-sm flex items-center">
              <span className="mr-2">🍪</span>
              ACCEPT COOKEZ() v1.337
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="bg-red-500 hover:bg-red-600 text-black font-black px-2 py-1 border-2 border-black text-xs transform hover:scale-110 transition-all"
            >
              X
            </button>
          </div>

          {/* Stats */}
          <div className="p-3 border-b-2 border-orange-500">
            <div className="text-center">
              <div className="text-orange-400 font-black text-lg">
                🍪 {formatNumber(cookies)}
              </div>
              <div className="text-orange-300 text-xs">
                per second: {formatNumber(cookiesPerSecond)}
              </div>
              <div className="text-orange-300 text-xs">
                total baked: {formatNumber(totalCookies)}
              </div>
            </div>
          </div>

          {/* Big Cookie */}
          <div className="flex items-center justify-center p-4">
            <button
              onClick={clickCookie}
              className="text-6xl hover:scale-110 active:scale-95 transition-transform duration-100 cursor-pointer select-none bg-orange-200 rounded-full p-3 border-4 border-orange-600 shadow-lg"
              style={{
                boxShadow: "0 6px 0px #d97706, 0 10px 15px rgba(0,0,0,0.3)",
                textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
              }}
            >
              🍪
            </button>
          </div>

          {/* Upgrades List */}
          <div className="p-2 max-h-60 overflow-y-auto">
            <div className="text-orange-400 font-bold text-xs mb-2 text-center">
              COOKIE GENERATORS
            </div>

            {upgrades.map((upgrade) => (
              <button
                key={upgrade.id}
                onClick={() => buyUpgrade(upgrade.id)}
                disabled={cookies < upgrade.cost}
                className={`w-full p-2 mb-1 text-left border-2 border-orange-400 text-xs ${
                  cookies >= upgrade.cost
                    ? "bg-orange-800 hover:bg-orange-700 text-orange-200"
                    : "bg-gray-700 text-gray-400 cursor-not-allowed"
                } transition-all transform hover:scale-105`}
                style={{ boxShadow: "2px 2px 0px #000000" }}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="mr-2 text-sm">{upgrade.emoji}</span>
                    <div>
                      <div className="font-bold">{upgrade.name}</div>
                      <div
                        className="text-xs opacity-75 truncate"
                        style={{ maxWidth: "120px" }}
                      >
                        {upgrade.description}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">
                      {formatNumber(upgrade.cost)}
                    </div>
                    <div className="text-xs">Own: {upgrade.owned}</div>
                  </div>
                </div>
                <div className="text-xs mt-1 opacity-75">
                  +{upgrade.cps} CPS
                </div>
              </button>
            ))}
          </div>

          {/* Bottom Status */}
          <div className="bg-gray-800 p-2 border-t-2 border-orange-400 flex justify-between items-center text-xs">
            <div className="text-orange-400 font-bold">
              STATUS:{" "}
              {totalCookies > 1000
                ? "THRIVING"
                : totalCookies > 100
                  ? "GROWING"
                  : "STARTING"}
            </div>
            <div className="text-orange-400 font-bold">
              BAKERIES: {upgrades.reduce((total, u) => total + u.owned, 0)}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CookieClicker;
