import React, { useState } from 'react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  const handleAccept = () => {
    setIsVisible(false);
    // TODO: Implement cookie consent logic
  };

  return (
    <>
      {isVisible && (
        <div className="fixed bottom-0 left-0 right-0 bg-glassBg border-t border-glassBorder p-4 flex justify-between items-center">
          <span className="text-ink">
            Diese Website verwendet Cookies, um Ihnen die bestmögliche Erfahrung zu bieten.
          </span>
          <button
            onClick={handleAccept}
            className="bg-accent text-white px-4 py-2 rounded"
          >
            Akzeptieren
          </button>
        </div>
      )}
    </>
  );
};

export default CookieConsent;