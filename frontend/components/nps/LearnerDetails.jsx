import { useState } from "react";

// Dial codes are stored as digits only (e.g. "91") so the combined value fits the
// existing mobile_number column (VARCHAR(15), the E.164 maximum) with no schema change.
const COUNTRIES = [
  { code: "91", flag: "🇮🇳", name: "India" },
  { code: "1", flag: "🇺🇸", name: "United States / Canada" },
  { code: "44", flag: "🇬🇧", name: "United Kingdom" },
  { code: "971", flag: "🇦🇪", name: "UAE" },
  { code: "966", flag: "🇸🇦", name: "Saudi Arabia" },
  { code: "61", flag: "🇦🇺", name: "Australia" },
  { code: "65", flag: "🇸🇬", name: "Singapore" },
  { code: "60", flag: "🇲🇾", name: "Malaysia" },
  { code: "64", flag: "🇳🇿", name: "New Zealand" },
  { code: "49", flag: "🇩🇪", name: "Germany" },
  { code: "33", flag: "🇫🇷", name: "France" },
  { code: "31", flag: "🇳🇱", name: "Netherlands" },
  { code: "34", flag: "🇪🇸", name: "Spain" },
  { code: "39", flag: "🇮🇹", name: "Italy" },
  { code: "41", flag: "🇨🇭", name: "Switzerland" },
  { code: "46", flag: "🇸🇪", name: "Sweden" },
  { code: "47", flag: "🇳🇴", name: "Norway" },
  { code: "45", flag: "🇩🇰", name: "Denmark" },
  { code: "353", flag: "🇮🇪", name: "Ireland" },
  { code: "351", flag: "🇵🇹", name: "Portugal" },
  { code: "48", flag: "🇵🇱", name: "Poland" },
  { code: "7", flag: "🇷🇺", name: "Russia" },
  { code: "90", flag: "🇹🇷", name: "Turkey" },
  { code: "27", flag: "🇿🇦", name: "South Africa" },
  { code: "234", flag: "🇳🇬", name: "Nigeria" },
  { code: "254", flag: "🇰🇪", name: "Kenya" },
  { code: "20", flag: "🇪🇬", name: "Egypt" },
  { code: "55", flag: "🇧🇷", name: "Brazil" },
  { code: "52", flag: "🇲🇽", name: "Mexico" },
  { code: "54", flag: "🇦🇷", name: "Argentina" },
  { code: "92", flag: "🇵🇰", name: "Pakistan" },
  { code: "880", flag: "🇧🇩", name: "Bangladesh" },
  { code: "94", flag: "🇱🇰", name: "Sri Lanka" },
  { code: "977", flag: "🇳🇵", name: "Nepal" },
  { code: "975", flag: "🇧🇹", name: "Bhutan" },
  { code: "62", flag: "🇮🇩", name: "Indonesia" },
  { code: "63", flag: "🇵🇭", name: "Philippines" },
  { code: "66", flag: "🇹🇭", name: "Thailand" },
  { code: "84", flag: "🇻🇳", name: "Vietnam" },
  { code: "81", flag: "🇯🇵", name: "Japan" },
  { code: "82", flag: "🇰🇷", name: "South Korea" },
  { code: "86", flag: "🇨🇳", name: "China" },
  { code: "852", flag: "🇭🇰", name: "Hong Kong" },
  { code: "972", flag: "🇮🇱", name: "Israel" },
  { code: "98", flag: "🇮🇷", name: "Iran" },
  { code: "964", flag: "🇮🇶", name: "Iraq" },
  { code: "974", flag: "🇶🇦", name: "Qatar" },
  { code: "965", flag: "🇰🇼", name: "Kuwait" },
  { code: "968", flag: "🇴🇲", name: "Oman" },
  { code: "973", flag: "🇧🇭", name: "Bahrain" },
];

// Columns are unique per dial code + name; the duplicated flag (US/Canada share
// +1) is intentional and harmless.
function countryLabel(c) {
  return `${c.flag} +${c.code} ${c.name}`;
}

export default function LearnerDetails({ formData, handleChange }) {
  const initial = (formData.mobile_number || "").replace(/\D/g, "");
  // Default to India (the current audience), but any country can be picked.
  const [dial, setDial] = useState("91");
  const [local, setLocal] = useState(initial);

  // Emits the combined digits-only value in the existing mobile_number field, so
  // the backend contract, duplicate check, and VARCHAR(15) column stay untouched.
  const emit = (nextDial, nextLocal) => {
    const digits = nextLocal.replace(/\D/g, "");
    handleChange({
      target: { name: "mobile_number", value: digits ? nextDial + digits : "" },
    });
  };

  const handleDialChange = (e) => {
    const next = e.target.value;
    setDial(next);
    emit(next, local);
  };

  const handleLocalChange = (e) => {
    const next = e.target.value.replace(/\D/g, "");
    setLocal(next);
    emit(dial, next);
  };

  return (
    <div className="grid">
      <div className="field">
        <div className="inputWrap">
          <span className="icon">👤</span>
          <input
            type="text"
            name="learner_name"
            value={formData.learner_name}
            onChange={handleChange}
            className="input"
            placeholder="Full Name *"
            required
          />
        </div>
      </div>

      <div className="field">
        <div className="inputWrap">
          <span className="icon">✉️</span>
          <input
            type="email"
            name="learner_email"
            value={formData.learner_email}
            onChange={handleChange}
            className="input"
            placeholder="Email Address *"
            required
          />
        </div>
      </div>

      {/* Full-width row so the dial code has room on every screen. */}
      <div className="field phoneField">
        <div className="inputWrap">
          <span className="icon">📱</span>
          <select
            aria-label="Country code"
            className="select"
            value={dial}
            onChange={handleDialChange}
          >
            {COUNTRIES.map((c, i) => (
              <option key={`${c.code}-${c.name}-${i}`} value={c.code}>
                {countryLabel(c)}
              </option>
            ))}
          </select>
          <input
            type="tel"
            inputMode="numeric"
            name="mobile_number"
            value={local}
            onChange={handleLocalChange}
            maxLength={15 - dial.length}
            className="input phoneInput"
            placeholder="Phone Number *"
            required
          />
        </div>
      </div>

      <style jsx>{`
        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        @media (max-width: 480px) {
          .grid {
            grid-template-columns: 1fr;
          }
        }

        .phoneField {
          grid-column: 1 / -1;
        }

        .inputWrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .icon {
          position: absolute;
          left: 14px;
          font-size: 14px;
          opacity: 0.7;
          pointer-events: none;
          z-index: 1;
        }

        .select {
          box-sizing: border-box;
          border: 1.5px solid #334155;
          border-right: none;
          background: #1a2032;
          color: #f1f5f9;
          border-radius: 10px 0 0 10px;
          padding: 13px 10px 13px 36px;
          font-size: 14px;
          font-family: inherit;
          outline: none;
          max-width: 190px;
          cursor: pointer;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .select:focus {
          border-color: #facc15;
          box-shadow: 0 0 0 3px rgba(250, 204, 21, 0.2);
        }

        .input {
          width: 100%;
          box-sizing: border-box;
          border: 1.5px solid #334155;
          background: #1a2032;
          color: #f1f5f9;
          border-radius: 10px;
          padding: 13px 14px 13px 38px;
          font-size: 14px;
          font-family: inherit;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .phoneInput {
          border-radius: 0 10px 10px 0;
          padding-left: 14px;
        }

        .input::placeholder {
          color: #64748b;
        }

        .input:focus {
          border-color: #facc15;
          box-shadow: 0 0 0 3px rgba(250, 204, 21, 0.2);
        }
      `}</style>
    </div>
  );
}
