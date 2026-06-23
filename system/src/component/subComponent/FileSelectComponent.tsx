import { Select } from "antd";
import { useEffect, useState } from "react";
import graphStore from "../../store";

export default function FileSelectComponent() {
  const [totalData, setTotalData] =
    useState<{ label: string; value: string }[]>();
  const [fileNameWithXY, setFileNameWithXY] = useState<string>();

  const handleDatasetChange = (e: string) => {
    graphStore.clearAllConstraints();
    graphStore.setDataset(e);
    if (fileNameWithXY && fileNameWithXY.includes(e)) {
      graphStore.setDatasetWithXY();
    }
  };

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/allDatasets.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch JSON file");
        }
        return response.json();
      })
      .then((jsonData) => {
        const defaultData = jsonData["AllDatasets"].map((item: string) => ({
          label: item,
          value: item,
        }));
        const withXYData = jsonData["DatasetsWithXY"].map((item: string) => ({
          label: item,
          value: item,
        }));
        setTotalData(withXYData.concat(defaultData));
        setFileNameWithXY(jsonData["DatasetsWithXY"]);
      })
      .catch((error) => console.error("Error loading JSON:", error));
  }, []);

  return (
    <div className="panel-section">
      <div className="para-title">Select a Dataset</div>
      <Select
        showSearch
        style={{ width: 200, marginTop: 10 }}
        placeholder="please select"
        optionFilterProp="label"
        filterSort={(optionA, optionB) =>
          (optionA?.label ?? "")
            .toLowerCase()
            .localeCompare((optionB?.label ?? "").toLowerCase())
        }
        options={totalData}
        defaultActiveFirstOption={true}
        onChange={handleDatasetChange}
        defaultOpen={true}
        // defaultValue={"Select a dataset"}
        autoFocus={true}
      />
    </div>
  );
}
