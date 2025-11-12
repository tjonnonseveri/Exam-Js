function isUsernameValid(username) {
	if (
		username !== "" &&
		username !== "root" &&
		username !== "Dan" &&
		username !== " Wiliam"
	) {
		return true;
	} else {
		return false;
	}
}

console.log(isUsernameValid("")); // false
console.log(isUsernameValid("Matsara")); // true
console.log(isUsernameValid("root")); // false
console.log(isUsernameValid("Dan")); // false
console.log(isUsernameValid("John")); // true
console.log(isUsernameValid(" Wiliam")); // false
