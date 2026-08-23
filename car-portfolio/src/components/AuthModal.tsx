import { useEffect, useState } from "react";
import useAuth from "./hooks/useAuth";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AuthModal({
  open,
  onClose,
}: Props) {
  const {
  login,
  register,
  loading,
} = useAuth();

  const [isLogin, setIsLogin] =
    useState(true);

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");
    useEffect(() => {
  if (!open) {
    setIsLogin(true);
    setName("");
    setEmail("");
    setPassword("");
  }
}, [open]);

  if (!open) return null;

  async function handleSubmit(
  e: React.FormEvent
) {
  e.preventDefault();

  let success = false;

  if (isLogin) {
    success = await login(
      email,
      password
    );
  } else {
    success = await register(
      name,
      email,
      password
    );
  }

  if (success) {
    setName("");
    setEmail("");
    setPassword("");

    onClose();
  } else {
    alert(
      isLogin
        ? "Invalid email or password."
        : "Registration failed."
    );
  }
}

  return (
    <div
      className="
      fixed
      inset-0
      z-[999]
      flex
      items-center
      justify-center
      bg-black/70
      backdrop-blur-md
      "
    >
      <div
        className="
        w-[420px]
        rounded-3xl
        border
        border-white/10
        bg-[#101010]
        p-8
        "
      >
        <h2
          className="
          mb-8
          text-center
          text-3xl
          font-bold
          text-white
          "
        >
          {isLogin
            ? "Sign In"
            : "Create Account"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="
          flex
          flex-col
          gap-5
          "
        >
          {!isLogin && (
            <input
              value={name}
              disabled={loading}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="Full Name"
              className="
              rounded-xl
              border
              border-white/10
              bg-black/40
              p-4
              text-white
              outline-none
              "
              required
            />
          )}

          <input
            type="email"
            value={email}
            disabled={loading}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            placeholder="Email"
            className="
            rounded-xl
            border
            border-white/10
            bg-black/40
            p-4
            text-white
            outline-none
            "
            required
          />

          <input
            type="password"
            value={password}
            disabled={loading}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            placeholder="Password"
            className="
            rounded-xl
            border
            border-white/10
            bg-black/40
            p-4
            text-white
            outline-none
            "
            required
          />

          <button
  type="submit"
  disabled={loading}
  className="
  rounded-xl
  bg-white
  py-4
  font-semibold
  text-black
  transition
  hover:scale-[1.02]
  disabled:cursor-not-allowed
  disabled:opacity-70
  flex
  items-center
  justify-center
  gap-3
  "
>
  {loading ? (
    <>
      <div
        className="
        h-5
        w-5
        animate-spin
        rounded-full
        border-2
        border-black
        border-t-transparent
        "
      />

      {isLogin
        ? "Signing In..."
        : "Creating Account..."}
    </>
  ) : (
    isLogin
      ? "Sign In"
      : "Sign Up"
  )}
</button>
        </form>

        <button
  disabled={loading}
  onClick={() =>
    setIsLogin(
      !isLogin
    )
  }
          className="
          mt-6
          w-full
          text-sm
          text-white/60
          transition
          hover:text-white
          disabled:opacity-50
          "
        >
          {isLogin
            ? "Don't have an account? Sign Up"
            : "Already have an account? Sign In"}
        </button>

        <button
  disabled={loading}
  onClick={onClose}
          className="
          mt-3
          w-full
          text-sm
          text-red-400
          disabled:opacity-50
          "
        >
          Close
        </button>
      </div>
    </div>
  );
}