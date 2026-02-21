import { useEffect, useState } from "react";
import { WelcomeData } from "../../domain/models/WelcomeData";
import { fetchWelcomeData } from "../../application/services/apiService";
import { formatDate, add, LOG_PREFIX } from "@login-template/shared";

export const HomePage = () => {
  const [data, setData] = useState<WelcomeData | null>(null);

  useEffect(() => {
    fetchWelcomeData(import.meta.env.VITE_API_URL || "http://localhost:3000")
      .then(setData)
      .catch(console.error);
  }, []);

  return (
    <div>
      <h1>Modern Fullstack Boilerplate</h1>
      <p>Log Prefix from Shared: {LOG_PREFIX}</p>
      <p>Current Date: {formatDate(new Date())}</p>
      <p>2 + 3 = {add(2, 3)}</p>

      <h2>Backend Data:</h2>
      {data ? <pre>{JSON.stringify(data, null, 2)}</pre> : <p>Loading...</p>}
    </div>
  );
};
