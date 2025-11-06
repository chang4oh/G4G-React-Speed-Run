import { useState, useCallback } from "react";
import "./RollDice.css";
import Die from "./Die";

const RollDice = ({
	sides = ["one", "two", "three", "four", "five", "six"],
}) => {
	const [die1, setDie1] = useState("one");
	const [die2, setDie2] = useState("one");
	const [rolling, setRolling] = useState(false);

	const roll = useCallback(() => {
		setRolling(true);
		setDie1(sides[Math.floor(Math.random() * sides.length)]);
		setDie2(sides[Math.floor(Math.random() * sides.length)]);

		setTimeout(() => {
			setRolling(false);
		}, 1000);
	}, [sides]);

	return (
		<div className="RollDice">
			<div className="RollDice-container">
				<Die face={die1} rolling={rolling} />
				<Die face={die2} rolling={rolling} />
			</div>
			<button
				className={rolling ? "RollDice-rolling" : ""}
				disabled={rolling}
				onClick={roll}
			>
				{rolling ? "Rolling..." : "Roll Dice!"}
			</button>
		</div>
	);
};

export default RollDice;
