type Props = React.InputHTMLAttributes<HTMLInputElement>;

export function TextInput(props: Props) {
  return <input type="text" {...props} className={`shepherd-input ${props.className ?? ""}`} />;
}
