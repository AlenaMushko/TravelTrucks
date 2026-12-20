import { useQuote } from "@/hooks/useQuote";

export const QuoteNote = ({ truckId, email }: { truckId: string; email: string }) => {
  const { quote, loading } = useQuote(truckId, email);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h3>Your quote: {quote.total} UAH</h3>
      <div dangerouslySetInnerHTML={{ __html: quote.note }} />
    </div>
  );
};
