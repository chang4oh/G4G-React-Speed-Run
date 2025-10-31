import { useState } from "react";

const App = () => {
	const [submitted, setSubmitted] = useState(false);
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [email, setEmail] = useState("");
	const [contact, setContact] = useState("");
	const [comment, setComment] = useState("");
	const [resume, setResume] = useState(null);
	const [languages, setLanguages] = useState({
		React: false,
		Next: false,
		Python: false,
	});

	// ✅ Fix: Correct method name is preventDefault (case-sensitive)
	const handleSubmit = (e) => {
		e.preventDefault();
		setSubmitted(true);
	};

	const handleReset = () => {
		setSubmitted(false);
		setFirstName("");
		setLastName("");
		setEmail("");
		setContact("");
		setComment("");
		setResume(null);
		setLanguages({ React: false, Next: false, Python: false });
	};

	const handleFileChange = (e) => {
		setResume(e.target.files[0]);
	};

	const handleLanguageChange = (lang) => {
		setLanguages((prev) => ({
			...prev,
			[lang]: !prev[lang],
		}));
	};

	return (
		<div className="container block p-4">
			<h1 className="text-3xl font-bold text-green-600 mb-4">Form in React</h1>

			{/* ✅ Fix: Don’t call handleSubmit() directly — pass the function */}
			<form
				onSubmit={handleSubmit}
				onReset={handleReset}
				className="flex flex-col gap-3"
			>
				<label>
					First Name:
					<input
						type="text"
						value={firstName}
						onChange={(e) => setFirstName(e.target.value)}
						required
					/>
				</label>

				<label>
					Last Name:
					<input
						type="text"
						value={lastName}
						onChange={(e) => setLastName(e.target.value)}
						required
					/>
				</label>

				<label>
					Email:
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
					/>
				</label>

				<label>
					Telephone:
					<input
						type="tel"
						value={contact}
						onChange={(e) => setContact(e.target.value)}
					/>
				</label>

				<label>
					Leave comments here:
					<textarea
						value={comment}
						onChange={(e) => setComment(e.target.value)}
						rows="3"
					></textarea>
				</label>

				<label>
					Upload your resume:
					<input type="file" onChange={handleFileChange} />
				</label>

				<label>
					Select programming language preferences:
					<div>
						<label>
							<input
								type="checkbox"
								checked={languages.React}
								onChange={() => handleLanguageChange("React")}
							/>
							React.js
						</label>
						<label>
							<input
								type="checkbox"
								checked={languages.Next}
								onChange={() => handleLanguageChange("Next")}
							/>
							Next.js
						</label>
						<label>
							<input
								type="checkbox"
								checked={languages.Python}
								onChange={() => handleLanguageChange("Python")}
							/>
							Python
						</label>
					</div>
				</label>

				<div className="flex gap-2 mt-3">
					<button type="submit">Submit</button>
					<button type="reset">Reset</button>
				</div>
			</form>

			{/* ✅ Display results after submit */}
			{submitted && (
				<div className="mt-5">
					<h2 className="font-bold text-xl">Submitted Data</h2>
					<p>First Name: {firstName}</p>
					<p>Last Name: {lastName}</p>
					<p>Email: {email}</p>
					<p>Contact: {contact}</p>
					<p>Comment: {comment || "(No comment)"}</p>
					<p>
						Resume:{" "}
						{resume ? (
							<a
								href={URL.createObjectURL(resume)}
								target="_blank"
								rel="noreferrer"
							>
								{resume.name}
							</a>
						) : (
							"(No file uploaded)"
						)}
					</p>
					<p>
						Languages:{" "}
						{Object.keys(languages)
							.filter((key) => languages[key])
							.join(", ") || "None"}
					</p>
				</div>
			)}
		</div>
	);
};

export default App;
