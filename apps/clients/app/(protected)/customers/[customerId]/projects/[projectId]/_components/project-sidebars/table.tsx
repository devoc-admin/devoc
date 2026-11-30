export function TR({ children }: { children: React.ReactNode }) {
  return <tr className="h-12 not-last-of-type:border-b">{children}</tr>;
}

export function TD_left({ children }: { children: React.ReactNode }) {
  return (
    <td className="border-r bg-[#F9F9FB] px-4 text-nowrap text-[#60646c]">
      {children}
    </td>
  );
}

export function TD_right({ children }: { children: React.ReactNode }) {
  return <td className="w-full bg-white px-4">{children}</td>;
}
