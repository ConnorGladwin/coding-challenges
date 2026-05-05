const matrix = [
	[2, 1, 9, 9, 9, 4, 3, 2, 1, 0],
	[3, 9, 8, 7, 8, 9, 4, 9, 2, 1],
	[9, 8, 5, 6, 7, 8, 9, 8, 9, 2],
	[8, 7, 6, 7, 8, 9, 6, 7, 8, 9],
	[9, 8, 9, 9, 9, 6, 5, 6, 7, 8]
]

const elevationScores = []
let count = 0

for (let x = 0; x < matrix.length; x++) {
	const row = matrix[x]

	for (let y = 0; y < row.length; y++) {
		let t = 9
		let b = 9
		let l = 9
		let r = 9

		const value = matrix[x][y]
		if (x > 0) t =  matrix[x - 1][y]
		if (x < matrix.length - 1) b = matrix[x + 1][y]
		if (y > 0) l = matrix[x][y - 1]
		if (y < row.length - 1) r = matrix[x][y + 1]
		if ([t, b, l, r].every(n => n > value)) elevationScores.push(value + 1)
	}
}

const finalScore = elevationScores.reduce((a, v) => a + v, 0)
console.log(finalScore)