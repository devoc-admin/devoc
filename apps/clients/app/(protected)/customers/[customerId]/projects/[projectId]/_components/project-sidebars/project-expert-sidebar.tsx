import type { getExpertsByProjectId } from "@dev-oc/data/experts";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { TD_left, TD_right, TR } from "../project-sidebars/table";

type Expert = Awaited<ReturnType<typeof getExpertsByProjectId>>[number];

export function ProjectExpertSidebar({ expert }: { expert: Expert }) {
  return (
    <Sheet>
      <SheetTrigger render={<ExpertButtonTrigger name={expert.name} />} />
      <SheetContent className="max-w-150! bg-[#FCFCFD]">
        <SheetHeader className="border-b bg-white">
          <SheetTitle className="text-xl">Référent</SheetTitle>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <DetailsTable expert={expert} />
        </div>
        <SheetFooter>
          <SheetClose
            render={
              <Button className="bg-white" variant="outline">
                Fermer
              </Button>
            }
          />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

// 📝 ==============================
function ExpertButtonTrigger({ name }: { name: string }) {
  return (
    <button className="cursor-pointer" type="button">
      {name}
    </button>
  );
}

// 🧮 ==============================
function DetailsTable({ expert }: { expert: Expert }) {
  const { name, phoneNumber, email, speciality } = expert;
  return (
    <div className="overflow-hidden rounded-lg border">
      <table className="w-full">
        <tbody>
          <TR>
            <TD_left>Nom</TD_left>
            <TD_right>{name}</TD_right>
          </TR>
          <TR>
            <TD_left>Spécialité</TD_left>
            <TD_right>{speciality || "—"}</TD_right>
          </TR>
          <TR>
            <TD_left>Email</TD_left>
            <TD_right>
              <a href={`mailto:${email}`}>{email}</a>
            </TD_right>
          </TR>
          {phoneNumber && (
            <TR>
              <TD_left>Tél.</TD_left>
              <TD_right>
                <a href={`tel:${phoneNumber}`}>{phoneNumber}</a>
              </TD_right>
            </TR>
          )}
        </tbody>
      </table>
    </div>
  );
}
