// A small coloured label for a status, used by several pages
export default function StatusBadge({ value }) {
  // the class name decides the colour, for example "badge Paid"
  return <span className={"badge " + value}>{value}</span>;
}
