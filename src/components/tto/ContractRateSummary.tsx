type RateTerms = {
  pay_rate: number | string;
  bill_rate: number | string | null;
  currency: string;
};

export function ContractRateSummary({ terms }: { terms: RateTerms }) {
  return <dl className="grid gap-4 border-y py-4 text-sm sm:grid-cols-2">
    <div><dt className="text-muted-foreground">Worker hourly pay</dt><dd className="font-mono">{Number(terms.pay_rate).toFixed(2)} {terms.currency}/h</dd></div>
    <div><dt className="text-muted-foreground">Client hourly bill</dt><dd className="font-mono">{terms.bill_rate == null ? "Not agreed" : `${Number(terms.bill_rate).toFixed(2)} ${terms.currency}/h`}</dd></div>
  </dl>;
}