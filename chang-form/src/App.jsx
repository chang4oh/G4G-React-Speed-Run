import { useState } from "react";
import "./App.css";

function App() {
	const [gender, setGender] = useState("");
	const [first, setFirst] = useState("");
	const [last, setLast] = useState("");
	const [email, setEmail] = useState("");
	const [contact, setContact] = useState("");
	const [comment, setComment] = useState("");
	const [file, setFile] = useState(null);
	const [checks, setChecks] = useState({
		HTML: false,
		React: false,
		Next: false,
	});
	const [submitted, setSubmitted] = useState(false);

	const handleChecks = (sub) => {
		setChecks((prev) => ({
			...prev,
			[sub]: !prev[sub],
		}));
	};

	const handleFileChange = (e) => {
		const uploadedFile = e.target.files[0];
		setFile(uploadedFile);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		setSubmitted(true);
	};

	const handleReset = () => {
		setGender("");
		setFirst("");
		setLast("");
		setEmail("");
		setContact("");
		setComment("");
		setFile(null);
		setSubmitted(false);
		setChecks({ HTML: false, React: false, Next: false });
	};

	const seeResult = () => {
		if (!submitted)
			return <p className="message">Please fill out the form and submit.</p>;

		return (
			<div className="results">
				<h2>Submitted Data</h2>
				<p>Comment: {comment || "(No comment provided)"}</p>
				<p>Gender: {gender}</p>
				<p>First Name: {first}</p>
				<p>Last Name: {last}</p>
				<p>Email: {email}</p>
				<p>Tel: {contact}</p>
				<p>
					Skills:{" "}
					{Object.keys(checks)
						.filter((key) => checks[key])
						.join(", ") || "None"}
				</p>
				<p>
					File:{" "}
					{file ? (
						<a
							href={URL.createObjectURL(file)}
							target="_blank"
							rel="noreferrer"
						>
							{file.name}
						</a>
					) : (
						"(No file uploaded)"
					)}
				</p>
			</div>
		);
	};

	return (
		<div className="container">
			<form className="my-form" onSubmit={handleSubmit} onReset={handleReset}>
				<h1>Form in React</h1>

				<label htmlFor="file">Any files?</label>
				<input type="file" id="file" onChange={handleFileChange} />

				<label htmlFor="languages">Your skilled programs</label>
				<label>
					<input
						type="checkbox"
						checked={checks.Next}
						onChange={() => handleChecks("Next")}
					/>
					Next.js
				</label>
				<label>
					<input
						type="checkbox"
						checked={checks.React}
						onChange={() => handleChecks("React")}
					/>
					React.js
				</label>
				<label>
					<input
						type="checkbox"
						checked={checks.HTML}
						onChange={() => handleChecks("HTML")}
					/>
					HTML
				</label>

				<label htmlFor="comment">Any comment/inquiry?</label>
				<textarea
					id="comment"
					placeholder="Leave a comment here if any."
					value={comment}
					onChange={(e) => setComment(e.target.value)}
				/>

				<label htmlFor="first-name">First Name*</label>
				<input
					type="text"
					id="first-name"
					value={first}
					onChange={(e) => setFirst(e.target.value)}
					required
				/>

				<label htmlFor="last-name">Last Name*</label>
				<input
					type="text"
					id="last-name"
					value={last}
					onChange={(e) => setLast(e.target.value)}
					required
				/>

				<label htmlFor="email">Email*</label>
				<input
					type="email"
					id="email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					required
				/>

				<label htmlFor="tel">Contact*</label>
				<input
					type="tel"
					id="tel"
					value={contact}
					onChange={(e) => setContact(e.target.value)}
					required
				/>

				<label>Gender*</label>
				<div>
					<label>
						<input
							type="radio"
							name="gender"
							value="male"
							checked={gender === "male"}
							onChange={(e) => setGender(e.target.value)}
						/>
						Male
					</label>
					<label>
						<input
							type="radio"
							name="gender"
							value="female"
							checked={gender === "female"}
							onChange={(e) => setGender(e.target.value)}
						/>
						Female
					</label>
					<label>
						<input
							type="radio"
							name="gender"
							value="other"
							checked={gender === "other"}
							onChange={(e) => setGender(e.target.value)}
						/>
						Other
					</label>
				</div>

				<div className="buttons">
					<button type="submit">Submit</button>
					<button type="reset">Reset</button>
				</div>
			</form>

			{seeResult()}
		</div>
	);
}

export default App;
