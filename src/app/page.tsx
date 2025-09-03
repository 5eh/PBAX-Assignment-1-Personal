"use client";

import { useEffect, useState } from "react";
import { dot } from "@polkadot-api/descriptors";
import { createClient } from "polkadot-api";
import { getWsProvider } from "polkadot-api/ws-provider/web";
import RandomPopups from "./components/randomComponents";
import SnakeGame from "./snek";
import AboutMe from "./components/aboutMe";
import CookieClicker from "./components/cookieClicker";

interface ValidatorData {
  address: string;
  rewardPoints: number;
  commission?: number;
  total?: bigint;
  own?: bigint;
  nominatorCount?: number;
  apy?: string;
}

export default function Home() {
  const [data, setData] = useState<Map<string, ValidatorData>>(new Map());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);
  const [selectedEra, setSelectedEra] = useState<number>(1916);
  const [availableEras, setAvailableEras] = useState<number[]>([]);
  const [visitorCount, setVisitorCount] = useState(13371337);
  const [backgroundImage, setBackgroundImage] = useState<string>("");

  // Generate eras from 1916 back 30 eras
  useEffect(() => {
    const eras = Array.from({ length: 30 }, (_, i) => 1916 - i);
    setAvailableEras(eras);
  }, []);

  const fetchValidatorData = async (era: number = selectedEra) => {
    setLoading(true);
    setError(null);

    try {
      const data = new Map<string, ValidatorData>();
      const client = createClient(getWsProvider("wss://rpc.polkadot.io"));
      const typedApi = client.getTypedApi(dot);

      // Exact same logic as your working code
      const totalPayout =
        await typedApi.query.Staking.ErasValidatorReward.getValue(era);
      const entries =
        await typedApi.query.Staking.ErasRewardPoints.getValue(era);
      const commission =
        await typedApi.query.Staking.ErasValidatorPrefs.getEntries(era);
      const stakersOverview =
        await typedApi.query.Staking.ErasStakersOverview.getEntries(era);

      entries.individual.forEach(([address, rewardPoints]) => {
        data.set(address, { address, rewardPoints });
      });

      commission.forEach((entry) => {
        const address = entry.keyArgs[1];
        if (data.has(address)) {
          const existingData = data.get(address)!;
          data.set(address, {
            ...existingData,
            commission: entry.value.commission,
          });
        }
      });

      stakersOverview.forEach((entry) => {
        const address = entry.keyArgs[1];
        if (data.has(address)) {
          const existingData = data.get(address)!;
          data.set(address, {
            ...existingData,
            total: entry.value.total,
            own: entry.value.own,
            nominatorCount: entry.value.nominator_count,
          });
        }
      });

      const totalRewardPoints = entries.total;

      // APY calculation - exact same as your working code
      if (totalPayout && totalRewardPoints) {
        data.forEach((validator, address) => {
          if (validator.total && validator.commission !== undefined) {
            const validatorShare =
              (BigInt(validator.rewardPoints) * totalPayout) /
              BigInt(totalRewardPoints);
            const commissionRate = Number(validator.commission) / 1000000000;
            const commissionAmount =
              (validatorShare *
                BigInt(Math.floor(commissionRate * 1000000000))) /
              BigInt(1000000000);
            const netRewards = validatorShare - commissionAmount;
            const stakingReturns = Number(netRewards) / Number(validator.total);
            const apy = stakingReturns * 365.24219 * 100;
            data.set(address, { ...validator, apy: apy.toFixed(3) });
          }
        });
      }

      // Sort by highest APY
      const sortedData = new Map(
        Array.from(data.entries()).sort((a, b) => {
          const apyA = parseFloat(a[1].apy || "0");
          const apyB = parseFloat(b[1].apy || "0");
          return apyB - apyA;
        }),
      );

      setData(sortedData);
      client.destroy();
    } catch (err) {
      setError(err instanceof Error ? err.message : "COMPUTER SAYS NO! 🤖");
      console.error("Error fetching validator data:", err);
    } finally {
      setLoading(false);
    }
  };

  const copyAddress = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedAddress(address);
      setTimeout(() => setCopiedAddress(null), 2000);
    } catch (err) {
      console.error("Failed to copy address:", err);
    }
  };

  const handleEraChange = (era: number) => {
    setSelectedEra(era);
    fetchValidatorData(era);
  };

  useEffect(() => {
    if (availableEras.length > 0) {
      fetchValidatorData(1916);
    }

    const interval = setInterval(() => {
      setVisitorCount((prev) => prev + Math.floor(Math.random() * 5) + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, [availableEras]);

  const handleBackgroundChange = (imagePath: string) => {
    setBackgroundImage(imagePath);
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background: backgroundImage
          ? `url(${backgroundImage}), linear-gradient(45deg, #ff69b4, #00ffff, #ff1493, #7fff00, #ffa500)`
          : "linear-gradient(45deg, #ff69b4, #00ffff, #ff1493, #7fff00, #ffa500)",
        backgroundSize: backgroundImage ? "200px auto, 400% 400%" : "400% 400%",
        backgroundRepeat: backgroundImage ? "repeat, no-repeat" : "no-repeat",
        backgroundPosition: backgroundImage ? "center, center" : "center",
        animation: backgroundImage ? "none" : "gradientShift 10s ease infinite",
        fontFamily: "Unbounded, monospace, sans-serif",
      }}
    >
      <style jsx>{`
        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        @keyframes blink {
          0%,
          50% {
            opacity: 1;
          }
          51%,
          100% {
            opacity: 0;
          }
        }
        @keyframes bounce {
          0%,
          20%,
          53%,
          80%,
          100% {
            transform: translate3d(0, 0, 0);
          }
          40%,
          43% {
            transform: translate3d(0, -30px, 0);
          }
          70% {
            transform: translate3d(0, -15px, 0);
          }
          90% {
            transform: translate3d(0, -4px, 0);
          }
        }
        .blink {
          animation: blink 2s linear infinite;
        }
        .bounce {
          animation: bounce 2s infinite;
        }
      `}</style>

      {/* Retro Header */}
      <div className="text-center py-8 px-4">
        <div
          className="inline-block p-6 mb-4 border-8 border-black bg-yellow-300"
          style={{
            boxShadow: "8px 8px 0px #000000",
            transform: "rotate(-1deg)",
          }}
        >
          <h1 className="text-6xl font-black text-purple-800 mb-2 bounce">
            🌐 POLKADOT VALIDATOR STATION 🌐
          </h1>
          <div className="text-2xl text-red-600 font-bold blink">
            ★ BLOCKCHAIN ACADEMY EDITION ★
          </div>
          <div className="text-lg text-blue-600 font-bold mt-2">
            🔥 ESTABLISHED 2024 🔥 VISITORS: {visitorCount.toLocaleString()}
          </div>
        </div>
        <RandomPopups />
        <SnakeGame />
        <CookieClicker />
        <AboutMe onBackgroundChange={handleBackgroundChange} />
      </div>

      <div className="container mx-auto px-4 max-w-7xl">
        {/* Control Panel */}
        <div
          className="bg-cyan-200 border-8 border-black p-6 mb-8"
          style={{ boxShadow: "12px 12px 0px #000000" }}
        >
          <h2 className="text-3xl font-black text-purple-800 mb-6 text-center">
            🎮 MISSION CONTROL PANEL 🎮
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div
              className="bg-yellow-300 border-4 border-black p-4"
              style={{ boxShadow: "6px 6px 0px #000000" }}
            >
              <label className="block text-xl font-black text-red-600 mb-3">
                🕰️ SELECT ERA (1916 TO 1887):
              </label>
              <select
                value={selectedEra}
                onChange={(e) => handleEraChange(Number(e.target.value))}
                disabled={loading || availableEras.length === 0}
                className="w-full p-3 text-xl font-bold border-4 border-black bg-white"
                style={{ fontFamily: "monospace" }}
              >
                {availableEras.map((era) => (
                  <option key={era} value={era}>
                    🏛️ Era {era}
                  </option>
                ))}
              </select>
            </div>

            <div
              className="bg-pink-300 border-4 border-black p-4"
              style={{ boxShadow: "6px 6px 0px #000000" }}
            >
              <div className="text-xl font-black text-blue-800 mb-3">
                📊 SELECTED ERA: {selectedEra}
              </div>
              <button
                onClick={() => fetchValidatorData(selectedEra)}
                disabled={loading}
                className="w-full p-3 text-2xl font-black border-4 border-black bg-lime-400 hover:bg-lime-500 disabled:bg-gray-400 transform hover:scale-105 transition-all"
                style={{ boxShadow: "4px 4px 0px #000000" }}
              >
                {loading ? "⏳ LOADING..." : "🔄 REFRESH DATA"}
              </button>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div
            className="bg-red-400 border-8 border-black p-6 mb-8 text-center"
            style={{ boxShadow: "8px 8px 0px #000000" }}
          >
            <div className="text-3xl font-black text-white mb-2">
              💥 SYSTEM ERROR! 💥
            </div>
            <div className="text-xl font-bold text-black">{error}</div>
            <div className="text-lg mt-2">
              😵 PLEASE TRY AGAIN OR CALL TECH SUPPORT!
            </div>
          </div>
        )}

        {/* Loading Display */}
        {loading && (
          <div
            className="bg-orange-300 border-8 border-black p-12 text-center mb-8"
            style={{ boxShadow: "8px 8px 0px #000000" }}
          >
            <div className="text-4xl font-black text-purple-800 bounce">
              ⏳ LOADING VALIDATOR DATA... ⏳
            </div>
            <div className="text-2xl font-bold text-red-600 mt-4 blink">
              PLEASE WAIT WHILE WE HACK THE BLOCKCHAIN! 💻
            </div>
          </div>
        )}

        {/* Data Table */}
        {!loading && data.size > 0 && (
          <div
            className="bg-white border-8 border-black p-6 mb-8"
            style={{ boxShadow: "12px 12px 0px #000000" }}
          >
            <div className="text-center mb-6">
              <h3 className="text-3xl font-black text-purple-800 mb-2">
                📋 VALIDATOR DATABASE - SORTED BY HIGHEST APY 📋
              </h3>
              <div className="text-xl font-bold text-red-600">
                Era {selectedEra} • {data.size} Validators Found!
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-4 border-black">
                <thead>
                  <tr className="bg-gradient-to-r from-pink-400 to-purple-400">
                    <th className="border-4 border-black p-3 text-lg font-black text-white">
                      🏠 ADDRESS
                    </th>
                    <th className="border-4 border-black p-3 text-lg font-black text-white">
                      🏆 REWARD POINTS
                    </th>
                    <th className="border-4 border-black p-3 text-lg font-black text-white">
                      💰 COMMISSION (%)
                    </th>
                    <th className="border-4 border-black p-3 text-lg font-black text-white">
                      💎 TOTAL STAKE
                    </th>
                    <th className="border-4 border-black p-3 text-lg font-black text-white">
                      👑 OWN STAKE
                    </th>
                    <th className="border-4 border-black p-3 text-lg font-black text-white">
                      👥 NOMINATORS
                    </th>
                    <th className="border-4 border-black p-3 text-lg font-black text-white">
                      🚀 APY (%)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from(data.entries()).map(
                    ([address, validator], index) => (
                      <tr
                        key={address}
                        className={
                          index % 2 === 0 ? "bg-yellow-200" : "bg-cyan-200"
                        }
                        style={{ borderBottom: "4px solid black" }}
                      >
                        <td className="border-4 border-black p-3 font-mono text-sm">
                          <button
                            onClick={() => copyAddress(address)}
                            className="bg-lime-300 border-2 border-black px-2 py-1 hover:bg-lime-400 transform hover:scale-105 transition-all text-black"
                            title={`Copy address: ${address}`}
                          >
                            {address.slice(0, 8)}...{address.slice(-8)}
                          </button>
                          {copiedAddress === address && (
                            <span className="ml-2 text-green-600 font-bold blink">
                              ✅ COPIED!
                            </span>
                          )}
                        </td>
                        <td className="border-4 border-black p-3 font-bold text-center text-black">
                          {validator.rewardPoints.toLocaleString()}
                        </td>
                        <td className="border-4 border-black p-3 font-bold text-center text-black">
                          {validator.commission !== undefined
                            ? (Number(validator.commission) / 10000000).toFixed(
                                2,
                              )
                            : "0.00 DOT"}
                        </td>
                        <td className="border-4 border-black p-3 font-bold text-center text-black">
                          {validator.total
                            ? (Number(validator.total) / 1e10).toFixed(2) +
                              " DOT"
                            : "N/A"}
                        </td>
                        <td className="border-4 border-black p-3 font-bold text-center text-black">
                          {validator.own
                            ? (Number(validator.own) / 1e10).toFixed(2) + " DOT"
                            : "0.00"}
                        </td>
                        <td className="border-4 border-black p-3 font-bold text-center text-black">
                          {validator.nominatorCount || "N/A"}
                        </td>
                        <td
                          className="border-4 border-black p-3 text-center font-bold"
                          style={{ color: "#E6007A" }}
                        >
                          {validator.apy ? `${validator.apy}%` : "N/A"}
                        </td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* No Data Display */}
        {!loading && data.size === 0 && !error && availableEras.length > 0 && (
          <div
            className="bg-purple-300 border-8 border-black p-12 text-center mb-8"
            style={{ boxShadow: "8px 8px 0px #000000" }}
          >
            <div className="text-4xl font-black text-red-600 mb-4">
              🚫 NO DATA FOUND! 🚫
            </div>
            <div className="text-2xl font-bold text-blue-800">
              THE VALIDATORS ARE HIDING! 🕵️‍♂️
            </div>
          </div>
        )}

        {/* Footer */}
        <div
          className="bg-black text-center p-6 mb-8 border-8 border-white"
          style={{ boxShadow: "8px 8px 0px #333333" }}
        >
          <div className="text-2xl font-black text-lime-400 mb-2">
            🎓 POLKADOT BLOCKCHAIN ACADEMY 🎓
          </div>
          <div className="text-lg text-yellow-300 blink">
            ★ BEST VIEWED IN NETSCAPE NAVIGATOR ★
          </div>
          <div className="text-sm text-cyan-300 mt-2">
            © 2024 • MADE WITH 💖 AND LOTS OF ☕ • GEOCITIES FOREVER!
          </div>
        </div>
      </div>
    </div>
  );
}
