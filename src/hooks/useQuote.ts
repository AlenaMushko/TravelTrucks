import { useEffect, useState } from "react";
import { fetchQuote } from "@/utils/pricing";

export const useQuote = (truckId: string, email: string) => {
  const [quote, setQuote] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchQuote(truckId, email).then((q) => {
      setQuote(q);
      setLoading(false);
    });
  }, [truckId]);

  return { quote, loading };
};
