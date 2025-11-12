function rankUpElo(level, isWin) {
	if (isWin == true) {
		return level + (level * 20) / 100;
	} else if (isWin == false) {
		return level - (level * 25) / 100;
	}
}

console.log(rankUpElo(10, false)); // 7.5
console.log(rankUpElo(5, true)); // 6
