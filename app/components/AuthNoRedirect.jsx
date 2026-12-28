"use client"

import LoginFormNoRedirect from "./LoginFormNoRedirect"

export default function AuthNoRedirect({ setAuthenticated }) {
  return (
    <LoginFormNoRedirect
      setAuthenticated={setAuthenticated}
      title={"A mentéshez először jelentkezz be"}
    />
  );
}
  
