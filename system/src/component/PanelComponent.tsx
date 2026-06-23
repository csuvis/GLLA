import "./css/new-PanelComponet.css";
import FileSelectComponent from "./subComponent/FileSelectComponent";
import ParaSelectComponent from "./subComponent/ParaSelectComponent";
export default function PanelComponent() {
  return (
    <>
      <FileSelectComponent />
      <div className="divider" />

      <ParaSelectComponent />
      {/* <DragPanelComponent /> */}
      {/* <DownloadComponent /> */}
    </>
  );
}
