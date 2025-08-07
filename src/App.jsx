import { useEffect } from "react";

function App() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
    script.async = true;
    script.type = "text/javascript";
    document.body.appendChild(script);
  }, []);

  return (
    <div className="h-screen flex justify-center items-center">
      
   <div className="fixed inset-0">
  <elevenlabs-convai 
    agent-id="agent_01k0p6x683fqtt5nknwq167xcf"
    className="w-full h-full"
  ></elevenlabs-convai>
</div>


    </div>
  );
}

export default App;
