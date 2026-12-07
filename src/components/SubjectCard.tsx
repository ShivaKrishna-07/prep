import { slugify } from "@/lib/utils";
import { drive_v3 } from "googleapis";
import { ChevronRight, Notebook, NotebookPenIcon, NotepadTextIcon } from "lucide-react";
import Link from "next/link";

export type SubjectCardProps = {
  folder: drive_v3.Schema$File;
  branch: string;
};

const SubjectCard: React.FC<SubjectCardProps> = ({ folder, branch }) => {
  const slugifiedName = slugify(folder.name);

  const path =
    branch == "all-branches"
      ? `${branch}/${slugifiedName}`
      : `${slugifiedName}`;

  return (
    <Link href={{ pathname: path, query: { folderId: folder.id } }} className="surface-link group">
      <div className="px-5 py-4 md:px-6 md:py-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center space-x-4 min-w-0">
            <div className="icon-box h-12 w-12 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground">
              <NotebookPenIcon className={`w-6 h-6`} strokeWidth={1.9} />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm md:text-lg font-semibold tracking-snug text-foreground">
                {folder.name}
              </h3>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 shrink-0 text-faint transform group-hover:text-foreground group-hover:translate-x-1 transition-all duration-300 ease-glide" />
        </div>
      </div>
    </Link>
  );
};

export default SubjectCard;
