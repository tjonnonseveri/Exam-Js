function gradeMe(grade) {
	if (grade < 33 / 100) {
		return "NA";
	} else if (grade >= 33 / 100 && grade < 66 / 100) {
		return "EC";
	} else if (grade >= 66 / 100 && grade < 75 / 100) {
		return "A1";
	} else if (grade >= 75 / 100) {
		return "A2";
	}
}

console.log(gradeMe(0.2)); // "NA"
console.log(gradeMe(0.75)); // "A2"
console.log(gradeMe(0.66)); // "A1"
console.log(gradeMe(0.33)); // "EC"
