import { useState } from "react";

import { useAuth } from "../context/AuthContext";
import AuthModal from "./AuthModal";

type Props = {
  currentSection: string;
};

export default function GlassNavbar({
  currentSection,
}: Props) {
  const {
    isAuthenticated,
    logout,
  } = useAuth();

    const [
    loggingOut,
    setLoggingOut,
  ] = useState(false);
  const [showAuth, setShowAuth] =
    useState(false);

  const links = [
  "Home",
  "Projects",
  "About",
  "Experience",
  "Skills",
  "Contact",
  "Testimonials",
];

  const scrollToSection = (
    sectionName: string
  ) => {
    const section =
      document.querySelector(
        `[data-section="${sectionName}"]`
      );

    if (!section) return;

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };
  async function handleLogout() {

  setLoggingOut(true);

  await new Promise((resolve) =>
    setTimeout(resolve, 1500)
  );

  logout();

  setShowAuth(false);

  setLoggingOut(false);

}
  return (
    <>
      <div
        className="
        fixed
        top-4
        left-1/2
        z-50
        -translate-x-1/2
        rounded-full
        bg-black/30
        px-10
py-3
        backdrop-blur-3xl
        "
      >
        <div
  className="
  flex
  items-center
  gap-10
  "
>
          {links.map((link) => {
            const active =
              currentSection === link;

            return (
              <button
                key={link}
                onClick={() =>
                  scrollToSection(link)
                }
                className={`
  relative
  flex
  items-center
  justify-center
  h-8
  text-sm
  font-medium
                  ${
                    active
                      ? "text-white"
                      : "text-white/50 hover:text-white"
                  }
                `}
              >
                {link}

                {active && (
  <div
    className="
    absolute
    left-1/2
    -bottom-1
    h-[3px]
    w-7
    -translate-x-1/2
    rounded-full
    bg-white
    transition-all
    duration-300
    "
  />
)}
              </button>
            );
          })}
          {!isAuthenticated && (
  <button
    onClick={() =>
      setShowAuth(true)
    }
    className="
    relative
    text-sm
    font-medium
    tracking-wide
    transition-all
    duration-300
    text-white/50
    hover:text-white
    "
  >
    Sign In
  </button>
)}
          {isAuthenticated && (

  <button
    onClick={handleLogout}
    disabled={loggingOut}
    className="
    rounded-full
    border
    border-red-500/40
    px-5
    py-2
    text-red-400
    transition
    hover:bg-red-500/10
    disabled:opacity-70
    flex
    items-center
    gap-2
    "
  >

    {loggingOut ? (

      <>
        <div
          className="
          h-4
          w-4
          animate-spin
          rounded-full
          border-2
          border-red-400
          border-t-transparent
          "
        />

        Logging Out...

      </>

    ) : (

      "Logout"

    )}

  </button>

)}
        </div>
        {loggingOut && (

<div
className="
fixed
inset-0
z-[9999]
flex
items-center
justify-center
bg-black
"
>

<div
className="
flex
flex-col
items-center
gap-8
"
>

<div
className="
h-20
w-20
rounded-full
border-[6px]
border-white/20
border-t-white
animate-spin
"
/>

<p
className="
text-2xl
font-semibold
tracking-wide
animate-pulse
"
>

Logging you out...

</p>

</div>

</div>

)}
      </div>

      <AuthModal
        open={showAuth}
        onClose={() =>
          setShowAuth(false)
        }
      />
    </>
  );
}