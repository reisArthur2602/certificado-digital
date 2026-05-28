import { PropsWithChildren } from "react";
import { UserHeader } from "./_components/UserHeader";
import { UserFooter } from "./_components/UserFooter";

const PainelLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <UserHeader />
      {children}
      <UserFooter />
    </div>
  );
};

export default PainelLayout;
