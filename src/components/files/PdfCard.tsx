import React from "react";
import { Download, FileText, Eye } from "lucide-react";
import { removePdfExtension } from "@/lib/utils";

export interface PdfCardProps {
  name: string;
  webViewLink: string; // Pass the complete Google Drive link here
}

const PdfCard: React.FC<PdfCardProps> = ({ name, webViewLink }) => {
  name = removePdfExtension(name);

  const handleDownload = () => {
    // Extract file ID from the webViewLink
    const fileIdMatch = webViewLink.match(/\/d\/(.*?)\//);
    const fileId = fileIdMatch ? fileIdMatch[1] : null;

    if (fileId) {
      const downloadUrl = `https://drive.google.com/uc?id=${fileId}&export=download`;

      // Triggering file download
      const anchor = document.createElement("a");
      anchor.href = downloadUrl;
      anchor.target = "_blank";
      anchor.download = `${name}.pdf`; // Set the file name dynamically
      anchor.click();
    } else {
      alert("Invalid Google Drive link.");
    }
  };

  return (
    <div className="surface rounded-[12px] px-4 py-3.5 md:px-5 md:py-4 transition-[transform,box-shadow,border-color] duration-300 ease-glide hover:-translate-y-0.5 hover:shadow-hover hover:border-foreground/10 group">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center space-x-4 min-w-0">
          <div className="icon-box h-12 w-12">
            <FileText className="w-6 h-6" strokeWidth={1.9} />
          </div>
          <h3 className="text-[15px] md:text-lg font-semibold tracking-snug text-foreground break-words min-w-0">{name}</h3>
        </div>
        <div className="flex gap-2 shrink-0">
          {/* View Button */}
          <a
            href={webViewLink}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-box h-10 w-10 text-muted transition-[transform,background-color,border-color,color] duration-200 ease-spring hover:bg-primary hover:border-primary hover:text-primary-foreground active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            title="View PDF"
          >
            <Eye className="w-[18px] h-[18px]" strokeWidth={1.9} />
          </a>

          {/* Download Button */}
          <button
            onClick={handleDownload}
            className="icon-box h-10 w-10 text-muted transition-[transform,background-color,border-color,color] duration-200 ease-spring hover:bg-primary hover:border-primary hover:text-primary-foreground active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            title="Download PDF"
          >
            <Download className="w-[18px] h-[18px]" strokeWidth={1.9} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PdfCard;
