import "./App.css";
import { useState } from "react";

function App() {
	const [text, setText] = useState("");

	const reversed = text.split("").reverse().join("") 

	return (
		<div>
			<input value={text} onChange={e => setText(e.target.value)}  />
			<p>{text.reverse}</p>
		</div>
	)
}

export default App