import { Checkbox } from "antd";
import { observer } from "mobx-react";
import graphStore from "../../store";
import { useEffect } from "react";

function DragPanelComponent() {
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "z") {
      graphStore.setDragMode(!graphStore.isDragMode);
    }
    if (event.key === "x") {
      graphStore.setAnimation(!graphStore.isAnimateMode);
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const selectedCheckboxStyle = {
    // backgroundColor: 'rgb(110,110,110)',
    color: 'black',
    padding: '2px 8px',
    borderRadius: '4px',
    '& .ant-checkbox-inner': {
      backgroundColor: 'white',
      borderColor: 'white',
      '&::after': {
        borderColor: 'rgb(110,110,110)'
      }
    }
  };

  const normalCheckboxStyle = {
    padding: '2px 8px',
    borderRadius: '4px'
  };

  return (
    <div>
      <div className="button-group" style={{ marginTop: 5, marginRight: 22, display: 'flex' }}>
        <span> Interaction Mode: </span>
        <Checkbox
          checked={graphStore.isDragMode}
          onChange={() => graphStore.setDragMode(true)}
          style={graphStore.isDragMode ? selectedCheckboxStyle : normalCheckboxStyle}
        >Drag</Checkbox>
        <Checkbox
          checked={!graphStore.isDragMode}
          onChange={() => graphStore.setDragMode(false)}
          style={!graphStore.isDragMode ? selectedCheckboxStyle : normalCheckboxStyle}
        >
          Lasso
        </Checkbox>
      </div>

      <div className="button-group" style={{ marginTop: 5, marginBottom: 15, display: 'flex' }}>
        <span>Generation Mode: </span>
        <Checkbox
          checked={graphStore.isAnimateMode}
          onChange={() => graphStore.setAnimation(true)}
          style={graphStore.isAnimateMode ? selectedCheckboxStyle : normalCheckboxStyle}
        >
          Dynamic
        </Checkbox>
        <Checkbox
          checked={!graphStore.isAnimateMode}
          onChange={() => graphStore.setAnimation(false)}
          style={!graphStore.isAnimateMode ? selectedCheckboxStyle : normalCheckboxStyle}
        >
          Static
        </Checkbox>
      </div>
    </div>
  );
}

export default observer(DragPanelComponent);
