import { Button } from "antd";
import graphStore from "../../store";

function DownloadComponent() {
  const onClickDownload = () => {
    graphStore.downloadGraphData();
  };
  return (
    <div
      className="download"
      style={{ display: "flex", justifyContent: "center", gap: "5px" }}
    >
      <Button type="dashed" onClick={onClickDownload}>
        Download
      </Button>
    </div>
  );
}

export default DownloadComponent;
