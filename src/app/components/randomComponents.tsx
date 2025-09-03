"use client";

import { useState, useEffect } from "react";

interface PopupContent {
  type: "text" | "image" | "video";
  content: string;
  title: string;
  size?: "small" | "medium" | "large";
}

interface Popup {
  id: string;
  content: PopupContent;
  position: {
    top: string;
    left: string;
  };
  zIndex: number;
}

const POPUP_CONTENT: PopupContent[] = [
  {
    type: "text",
    title: "🚨 URGENT BLOCKCHAIN ALERT! 🚨",
    content:
      "You have WON 1000 FREE DOT TOKENS! Click here to claim your prize! (Not a scam, we promise!) 💰",
    size: "medium",
  },
  {
    type: "text",
    title: "💻 SYSTEM MESSAGE",
    content:
      "Your computer is running low on blockchain energy! Download more RAM to increase staking rewards!",
    size: "small",
  },
  {
    type: "text",
    title: "🎉 CONGRATULATIONS!",
    content:
      "You are visitor number 1,337,420! You have been selected for our exclusive validator program!",
    size: "large",
  },
  {
    type: "image",
    title: "🖼️ POLKADOT MEME",
    content:
      "https://via.placeholder.com/300x200/E6007A/FFFFFF?text=ADD+YOUR+MEME+HERE",
    size: "medium",
  },
  {
    type: "video",
    title: "📹 BLOCKCHAIN TUTORIAL",
    content: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    size: "large",
  },
  {
    type: "text",
    title: "🔥 HOT CRYPTO TIP!",
    content:
      "EXPERTS HATE THIS ONE TRICK! Increase your APY by 420% with this simple validator selection method!",
    size: "medium",
  },
  {
    type: "text",
    title: "⚠️ WARNING! ⚠️",
    content:
      "Your DOT wallet is about to expire! Renew now for only $99.99 (originally $999.99)!",
    size: "small",
  },
  {
    type: "image",
    title: "🚀 TO THE MOON!",
    content: "/moon.jpeg",
    size: "small",
  },
  {
    type: "text",
    title: "🎯 TRADING SIGNAL",
    content:
      "BUY THE DIP! SELL THE RIP! DIAMOND HANDS FOREVER! 💎🙌 (This is financial advice)",
    size: "medium",
  },
  {
    type: "video",
    title: "🎵 BLOCKCHAIN ANTHEM",
    content: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    size: "large",
  },
];

const SPAM_CONTENT: PopupContent = {
  type: "image",
  title: "💀 SYSTEM CRASH! 💀",
  content: "/error.jpg",
  size: "small",
};

const DISABLE_CONFIRMATION_POPUPS: PopupContent[] = [
  {
    type: "text",
    title: "🤔 ARE YOU SURE?",
    content:
      "Are you REALLY sure you want to disable these amazing popups? They're bringing so much joy to your life!",
    size: "medium",
  },
  {
    type: "text",
    title: "😱 WAIT, REALLY?",
    content:
      "Think about it... without popups, how will you know about exclusive blockchain offers?",
    size: "small",
  },
  {
    type: "text",
    title: "🥺 PLEASE RECONSIDER",
    content:
      "The popups have feelings too! Don't abandon them in their time of need!",
    size: "large",
  },
  {
    type: "text",
    title: "🚨 FINAL WARNING!",
    content:
      "Disabling popups may cause severe FOMO and missed opportunities! Proceed anyway?",
    size: "medium",
  },
  {
    type: "text",
    title: "😭 BUT WHY?",
    content: "We worked so hard on these popups! At least give us a chance!",
    size: "small",
  },
];

const RandomPopups = () => {
  const [popups, setPopups] = useState<Popup[]>([]);
  const [popupCount, setPopupCount] = useState(0);
  const [isSpamming, setIsSpamming] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [dragState, setDragState] = useState<{
    isDragging: boolean;
    dragId: string | null;
    dragOffset: { x: number; y: number };
  }>({
    isDragging: false,
    dragId: null,
    dragOffset: { x: 0, y: 0 },
  });

  const getRandomPosition = () => {
    const positions = [
      { top: "10%", left: "10%" },
      { top: "15%", left: "70%" },
      { top: "20%", left: "30%" },
      { top: "25%", left: "80%" },
      { top: "40%", left: "5%" },
      { top: "45%", left: "85%" },
      { top: "50%", left: "15%" },
      { top: "55%", left: "75%" },
      { top: "70%", left: "20%" },
      { top: "75%", left: "60%" },
      { top: "80%", left: "40%" },
      { top: "85%", left: "10%" },
    ];

    return positions[Math.floor(Math.random() * positions.length)];
  };

  const createPopup = (content?: PopupContent) => {
    const selectedContent =
      content ||
      POPUP_CONTENT[Math.floor(Math.random() * POPUP_CONTENT.length)];
    const newPopup: Popup = {
      id: Math.random().toString(36).substr(2, 9),
      content: selectedContent,
      position: getRandomPosition(),
      zIndex: 9999 + popups.length,
    };

    setPopups((prev) => [...prev, newPopup]);
    setPopupCount((prev) => prev + 1);
  };

  const createConfirmationPopup = () => {
    const confirmationContent =
      DISABLE_CONFIRMATION_POPUPS[
        Math.floor(Math.random() * DISABLE_CONFIRMATION_POPUPS.length)
      ];
    const newPopup: Popup = {
      id: Math.random().toString(36).substr(2, 9),
      content: confirmationContent,
      position: getRandomPosition(),
      zIndex: 99999, // High z-index for confirmation popups
    };

    setPopups((prev) => [...prev, newPopup]);
  };

  const closePopup = (id: string) => {
    setPopups((prev) => prev.filter((popup) => popup.id !== id));
  };

  const disablePopups = () => {
    // Clear all existing popups
    setPopups([]);
    setIsSpamming(false);
    setIsDisabled(true);

    // Start the trolling confirmation popups
    setTimeout(() => createConfirmationPopup(), 500);
  };

  const handleMouseDown = (e: React.MouseEvent, popupId: string) => {
    const popup = popups.find((p) => p.id === popupId);
    if (!popup) return;

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;

    setDragState({
      isDragging: true,
      dragId: popupId,
      dragOffset: { x: offsetX, y: offsetY },
    });

    e.preventDefault();
  };

  const startSpamMode = () => {
    if (isDisabled) return; // Don't spam if disabled

    setIsSpamming(true);
    const spamCount = Math.floor(Math.random() * 11) + 8;

    for (let i = 0; i < spamCount; i++) {
      setTimeout(() => {
        createPopup(SPAM_CONTENT);
      }, i * 100);
    }

    setTimeout(() => {
      setIsSpamming(false);
    }, 6000);
  };

  // Add global mouse event listeners for dragging
  useEffect(() => {
    if (dragState.isDragging) {
      const handleMouseMove = (e: MouseEvent) => {
        if (!dragState.isDragging || !dragState.dragId) return;

        const newX = e.clientX - dragState.dragOffset.x;
        const newY = e.clientY - dragState.dragOffset.y;

        const maxX = window.innerWidth - 400;
        const maxY = window.innerHeight - 300;
        const constrainedX = Math.max(0, Math.min(newX, maxX));
        const constrainedY = Math.max(0, Math.min(newY, maxY));

        setPopups((prev) =>
          prev.map((popup) =>
            popup.id === dragState.dragId
              ? {
                  ...popup,
                  position: {
                    left: `${constrainedX}px`,
                    top: `${constrainedY}px`,
                  },
                }
              : popup,
          ),
        );
      };

      const handleMouseUp = () => {
        setDragState({
          isDragging: false,
          dragId: null,
          dragOffset: { x: 0, y: 0 },
        });
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [dragState.isDragging, dragState.dragId, dragState.dragOffset]);

  useEffect(() => {
    // Check if we should trigger spam mode (only if not disabled)
    if (popupCount > 0 && popupCount % 5 === 0 && !isSpamming && !isDisabled) {
      setTimeout(() => {
        startSpamMode();
      }, 1000);
    }
  }, [popupCount, isSpamming, isDisabled]);

  useEffect(() => {
    if (!isDisabled) {
      // Create an immediate popup when component mounts
      setTimeout(() => {
        createPopup();
      }, 1000);
    }
  }, [isDisabled]);

  useEffect(() => {
    if (isDisabled) {
      // In disabled mode, create confirmation popups every 2-8 seconds
      const interval = setInterval(
        () => {
          if (popups.length < 2) {
            // Keep it reasonable but persistent
            createConfirmationPopup();
          }
        },
        Math.random() * 6000 + 2000,
      );

      return () => clearInterval(interval);
    } else if (popups.length > 0) {
      // Normal popup creation mode
      const interval = setInterval(
        () => {
          if (!isSpamming && popups.length < 5) {
            createPopup();
          }
        },
        Math.random() * 3000 + 2000,
      );

      return () => clearInterval(interval);
    }
  }, [popups.length, isSpamming, isDisabled]);

  const getSizeStyles = (size?: string) => {
    switch (size) {
      case "small":
        return { width: "250px", minHeight: "150px" };
      case "large":
        return { width: "450px", minHeight: "300px" };
      default:
        return { width: "350px", minHeight: "200px" };
    }
  };

  const renderContent = (content: PopupContent) => {
    switch (content.type) {
      case "text":
        return (
          <div className="p-4 text-black font-bold text-lg">
            {content.content}
          </div>
        );

      case "image":
        return (
          <div className="p-2">
            <img
              src={content.content}
              alt="Popup content"
              className="w-full h-auto border-2 border-black"
              style={{ maxHeight: "200px", objectFit: "cover" }}
            />
          </div>
        );

      case "video":
        return (
          <div className="p-2">
            <iframe
              src={content.content}
              className="w-full border-2 border-black"
              style={{ height: "200px" }}
              frameBorder="0"
              allowFullScreen
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <style jsx>{`
        @keyframes popupBounce {
          0% {
            transform: scale(0.3) rotate(-10deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.1) rotate(5deg);
            opacity: 1;
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }
        @keyframes popupShake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px) rotate(-1deg);
          }
          75% {
            transform: translateX(5px) rotate(1deg);
          }
        }
        @keyframes spamPulse {
          0%,
          100% {
            transform: scale(1);
            border-color: #ff0000;
          }
          50% {
            transform: scale(1.05);
            border-color: #ffff00;
          }
        }
        @keyframes trollBlink {
          0%,
          50% {
            opacity: 1;
            border-color: #ff1493;
          }
          51%,
          100% {
            opacity: 0.8;
            border-color: #00ffff;
          }
        }
        .popup-enter {
          animation: popupBounce 0.6s ease-out;
        }
        .popup-shake {
          animation: popupShake 0.5s ease-in-out infinite;
        }
        .spam-popup {
          animation: spamPulse 0.3s ease-in-out infinite;
        }
        .troll-popup {
          animation: trollBlink 1s ease-in-out infinite;
        }
      `}</style>

      {/* Disable Button - Fixed position at bottom center */}
      {!isDisabled && (
        <button
          onClick={disablePopups}
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white font-black px-6 py-3 text-xl border-4 border-black shadow-lg"
          style={{
            boxShadow: "8px 8px 0px #000000",
            fontFamily: "Unbounded, monospace, sans-serif",
            transform: "translateX(-50%) rotate(-2deg)",
          }}
        >
          🚫 DISABLE POPUPS 🚫
        </button>
      )}

      {popups.map((popup) => (
        <div
          key={popup.id}
          className={`fixed bg-gradient-to-br from-yellow-300 to-pink-300 border-8 border-black popup-enter ${
            popup.content.title.includes("CRASH")
              ? "spam-popup"
              : popup.content.title.includes("SURE") ||
                  popup.content.title.includes("WHY") ||
                  popup.content.title.includes("WAIT")
                ? "troll-popup"
                : "popup-shake"
          } ${dragState.dragId === popup.id ? "cursor-grabbing" : ""}`}
          style={{
            ...popup.position,
            zIndex: dragState.dragId === popup.id ? 99999 : popup.zIndex,
            boxShadow: "12px 12px 0px #000000",
            transform:
              dragState.dragId === popup.id
                ? "rotate(0deg)"
                : "rotate(" + (Math.random() * 6 - 3) + "deg)",
            fontFamily: "Unbounded, monospace, sans-serif",
            userSelect: "none",
            ...getSizeStyles(popup.content.size),
          }}
        >
          {/* Title Bar - DRAGGABLE */}
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 flex justify-between items-center border-b-4 border-black cursor-grab active:cursor-grabbing"
            onMouseDown={(e) => handleMouseDown(e, popup.id)}
          >
            <div className="text-white font-black text-sm flex items-center pointer-events-none">
              <span className="mr-2">🪟</span>
              {popup.content.title}
            </div>
            <button
              onClick={() => closePopup(popup.id)}
              className="bg-red-500 hover:bg-red-600 text-black font-black px-3 py-1 border-2 border-black text-xs transform hover:scale-110 transition-all pointer-events-auto"
              style={{ fontFamily: "monospace" }}
            >
              X
            </button>
          </div>

          {/* Content */}
          <div
            className="bg-gradient-to-br from-cyan-200 to-lime-200 cursor-pointer"
            onClick={() => closePopup(popup.id)}
          >
            <div onClick={(e) => e.stopPropagation()}>
              {renderContent(popup.content)}
            </div>
          </div>

          {/* Bottom Bar - DRAGGABLE TOO */}
          <div
            className="bg-gray-300 p-2 border-t-4 border-black flex justify-between items-center cursor-grab active:cursor-grabbing"
            onMouseDown={(e) => handleMouseDown(e, popup.id)}
          >
            <div className="text-xs text-black font-bold pointer-events-none">
              💻 POLKADOT SYSTEM v2.0
            </div>
            <div className="text-xs text-black font-bold pointer-events-none">
              🕐 {new Date().toLocaleTimeString()}
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default RandomPopups;
