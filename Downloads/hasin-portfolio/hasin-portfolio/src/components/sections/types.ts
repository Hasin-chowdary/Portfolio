/** The parts every section shares: where it sits on the page and its heading. */
export type SectionShell = {
  id: string;
  kicker: string;
  title: string;
  lede?: string;
  /** Alternate sections get a slightly darker band. */
  tinted: boolean;
};
