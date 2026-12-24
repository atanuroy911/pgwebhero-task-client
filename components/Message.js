// A box for loading, empty, error and success texts
export default function Message({ type, text }) {
  // show nothing when there is no text
  if (!text) {
    return null;
  }
  // type can be "error" or "success", empty means normal
  return <p className={"message " + (type || "")}>{text}</p>;
}
