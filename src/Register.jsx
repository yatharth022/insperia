import { useState } from "react";
import { REGISTER_URL } from "../data";
import "./Register.css";

// External registration software URL is configured via REGISTER_URL in ../data.js
export default function Register() {
  const [notice, setNotice] = useState(false);

  return (
    <section id="register" className="section register-section">
      <div className="section-inner register-center">
        <h2 className="section-title">
          Ready To <span>Register?</span>
        </h2>
        <div className="section-divider" />

        {REGISTER_URL ? (
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-gold register-only-btn"
          >
            Register Now ↗
          </a>
        ) : (
          <>
            <button
              type="button"
              className="btn-gold register-only-btn"
              onClick={() => setNotice(true)}
            >
              Register Now
            </button>
            {notice && (
              <p className="register-note" role="status">
                Registration portal is being linked — set <code>REGISTER_URL</code> in{" "}
                <code>data.js</code>.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
