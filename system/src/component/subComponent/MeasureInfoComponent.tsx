import { Statistic, Spin } from "antd";
import { observer } from "mobx-react";
import graphStore from "../../store";

function MeasureInfoComponent() {
  const renderStatisticOrSpin = (title: string, suffix?: string) => {
    const value = graphStore.runTime;
    if (value === -1) {
      return (
        <>
          <div className="ant-statistic css-dev-only-do-not-override-49qm">
            <div className="ant-statistic-title">{title}</div>
          </div>
          <Spin />
        </>
      );
    }
    return (
      <Statistic
        title={title}
        value={value / 1000}
        precision={2}
        suffix={suffix}
        valueStyle={{ fontSize: "14px" }}
      />
    );
  };

  return (
    <>
      {/* <div className="info-panel">{renderStatisticOrSpin("Run Time", "s")}</div> */}
    </>
  );
}

export default observer(MeasureInfoComponent);
