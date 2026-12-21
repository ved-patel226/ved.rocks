import { useEffect, useState } from "react"
import "./App.css"
import Bar from "./components/Bar"
import HomePage from "./pages/HomePage"
import TravelPage from "./pages/TravelPage"

function currentPath() {
  const path = window.location.pathname.replace(/\/+$/, "")
  return path === "" ? "/" : path
}

export default function App() {
  const [path, setPath] = useState(currentPath)

  useEffect(() => {
    const onPop = () => setPath(currentPath())
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])

  return (
    <>
      <Bar path={path} />
      {path === "/travel" ? <TravelPage /> : <HomePage />}
    </>
  )
}
