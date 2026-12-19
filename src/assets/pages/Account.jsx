import { useEffect, useState } from "react";

import AnnouncementBar from "../../components/AnnouncementBar";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import "./Account.css";

const PROFILE_STORAGE_KEY = "kohinoor-profile";
const emptyProfile = { name: "", email: "" };

function readProfile() {
  try {
    const savedProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!savedProfile) {
      return emptyProfile;
    }

    const profile = JSON.parse(savedProfile);
    if (
      !profile ||
      typeof profile.name !== "string" ||
      typeof profile.email !== "string"
    ) {
      throw new TypeError("Saved profile data is invalid.");
    }

    return { name: profile.name, email: profile.email };
  } catch (error) {
    console.error("Unable to read the saved Kohinoor profile.", error);
    return emptyProfile;
  }
}

export default function Account({ cartCount = 0 }) {
  const [profile, setProfile] = useState(readProfile);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    document.title = "Your Profile | Kohinoor Watches";
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextProfile = {
      name: profile.name.trim(),
      email: profile.email.trim(),
    };

    try {
      window.localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify(nextProfile)
      );
      setProfile(nextProfile);
      setStatus({
        type: "success",
        message: "Your profile has been saved on this device.",
      });
    } catch (error) {
      console.error("Unable to save the Kohinoor profile.", error);
      setStatus({
        type: "error",
        message: "Your profile could not be saved in this browser.",
      });
    }
  };

  return (
    <div className="account-page">
      <AnnouncementBar />
      <Navbar cartCount={cartCount} isAccountPage isInnerPage />

      <main>
        <header className="account-hero">
          <span className="account-eyebrow">YOUR KOHINOOR ACCOUNT</span>
          <h1>Your Profile</h1>
          <p>Keep your contact details close at hand.</p>
        </header>

        <section className="account-content" aria-labelledby="profile-title">
          <div className="account-panel">
            <div className="account-avatar" aria-hidden="true">
              {profile.name.trim().charAt(0).toUpperCase() || "K"}
            </div>
            <div className="account-panel-heading">
              <span className="account-section-eyebrow">PERSONAL DETAILS</span>
              <h2 id="profile-title">
                {profile.name ? `Welcome, ${profile.name}` : "Set up your profile"}
              </h2>
              <p>
                Your details are saved only in this browser. This demo does not
                use a sign-in service or sync data between devices.
              </p>
            </div>

            <form className="account-form" onSubmit={handleSubmit}>
              <label className="account-field">
                <span>Full name</span>
                <input
                  autoComplete="name"
                  name="name"
                  value={profile.name}
                  onChange={(event) =>
                    setProfile((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Your name"
                  required
                />
              </label>

              <label className="account-field">
                <span>Email address</span>
                <input
                  autoComplete="email"
                  name="email"
                  type="email"
                  value={profile.email}
                  onChange={(event) =>
                    setProfile((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  placeholder="you@example.com"
                  required
                />
              </label>

              <button className="account-save-button" type="submit">
                SAVE PROFILE <span aria-hidden="true">→</span>
              </button>

              {status && (
                <p
                  className={`account-status is-${status.type}`}
                  role={status.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <Footer isInnerPage />
    </div>
  );
}
