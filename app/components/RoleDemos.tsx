import {
  FileCode2,
  GitBranch,
  Terminal,
  Check,
  Boxes,
  MousePointer2,
  ArrowRight,
  Wifi,
  Layers,
} from "lucide-react";
import "./role-demos.css";

export function ReactEditor() {
  return (
    <div className="editor">
      <header>
        <i />
        <i />
        <i />
        <span>
          <FileCode2 /> Dashboard.tsx
        </span>
      </header>
      <div className="sourceLines">
        <div>
          <b>export function</b> <em>Dashboard</em>() {"{"}
        </div>
        <div>
          {"  "}
          <b>const</b> rows = <em>useSelector</em>(
        </div>
        <div>
          {"    "}state =&gt; state.<strong>reports</strong>
        </div>
        <div>{"  );"}</div>
        <div>
          {"  "}
          <b>return</b> &lt;<em>Table</em> data={"{"}rows{"}"} /&gt;
        </div>
        <div>{"}"}</div>
        <div>
          {"// "}
          <strong>Reports connected</strong>
          <i />
        </div>
      </div>
      <div className="editorStatus">
        <GitBranch /> main <span>TypeScript · React</span>
      </div>
    </div>
  );
}

export function MobileBuild() {
  return (
    <div className="buildDemo">
      <div className="buildConsole">
        <div>
          <Terminal /> Metro
        </div>
        <div className="shellLine">$ npx expo start</div>
        <div className="buildMeter" />
        <div className="shellLine">✓ Bundle ready</div>
        <div className="shellLine">GET /api/tasks</div>
        <div className="shellLine">
          200 OK <i />
        </div>
      </div>
      <div className="appDevice">
        <div className="deviceBar">
          9:41 <Wifi />
        </div>
        <div className="deviceTitle">Today</div>
        {["Design", "Develop", "Review"].map((text, i) => (
          <div key={text} className="taskRow">
            <span>{i < 2 && <Check />}</span>
            {text}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ComponentLab() {
  return (
    <div className="editor labDemo">
      <header>
        <Boxes /> UI Kit <span>Button.tsx</span>
      </header>
      <div className="labGrid">
        <div className="labList">
          {["Card", "Button", "Badge"].map((name) => (
            <div key={name}>
              <Layers />
              {name}
            </div>
          ))}
        </div>
        <div className="labCanvas">
          <div className="labButton">
            Continue <ArrowRight />
          </div>
          <MousePointer2 className="labCursor" fill="#ffb14e" />
        </div>
      </div>
      <div className="labCode">
        &lt;<b>Button</b> variant=<em>&quot;primary&quot;</em> /&gt;
      </div>
    </div>
  );
}
