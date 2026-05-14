"use strict"

function solveEquation(a, b, c) {
	let arr = [];
	let d = b ** 2 - 4 * a * c;

	if (d < 0) {
		arr = [];
	}

	if (d === 0) {
		const root = -b / (2 * a);
		arr.push(root);
	}

	if (d > 0) {
		const sqrtD = Math.sqrt(d);
		const root1 = (-b + sqrtD) / (2 * a);
		const root2 = (-b - sqrtD) / (2 * a);
		arr.push(root1, root2);
	}

	return arr;
}

function calculateTotalMortgage(percent, contribution, amount, countMonths) {
	const monthlyRate = percent / 100 / 12;
	const body = amount - contribution;

	if (body <= 0) {
		return Number(contribution.toFixed(2));
	}

	let payment;

	if (monthlyRate === 0) {
		payment = body / countMonths;
	} else {
		payment = body * (monthlyRate + monthlyRate / ((1 + monthlyRate) ** countMonths - 1));
	}

	const total = contribution + payment * countMonths;

	return Number(total.toFixed(2));
}