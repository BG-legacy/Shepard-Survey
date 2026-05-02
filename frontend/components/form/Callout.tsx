type Props = {
  children: React.ReactNode;
};

export function Callout({ children }: Props) {
  return <div className="shepherd-callout">{children}</div>;
}
