import { useState } from "react";
import { Card } from "./components/Card";
import { ColorPicker } from "./components/ColorPicker";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { Slider } from "./components/Slider";
import { StrudelEditor } from "./components/StrudelEditor";
function App() {
  const [code, setCode] = useState("");
  const [codeUpdate, setCodeUpdate] = useState(false);
  const [room, setRoom] = useState(1);

  const handleColorPicker = (color: string) => {
    setCodeUpdate(true);
    setCode(color);
  };

  const handleClear = () => {
    setCodeUpdate(true);
    setCode("");
  };
  return (
    <Layout className="flex flex-col gap-4 px-4 bg-stone-950">
      <Header
        className="-mx-4 text-stone-400 font-[Clubland]"
        background="bg-neutral-800"
        title={"hexchord"}
        icon={"src/assets/code.png"}
      />
      <Card>
        <StrudelEditor
          needsUpdate={codeUpdate}
          code={code}
          onCodeUpdated={() => setCodeUpdate(false)}
          room={room}
          onClear={handleClear}
        />
      </Card>
      <ColorPicker
        className="bg-neutral-800 text-gray-200"
        onChange={handleColorPicker}
      />
      <Card className="bg-neutral-800">
        <Slider
          className="text-white"
          step={0.1}
          value={room}
          onChange={(r: number) => {
            setCode("");
            setRoom(r);
            setCodeUpdate(true);
          }}
        />
      </Card>
    </Layout>
  );
}

export default App;
