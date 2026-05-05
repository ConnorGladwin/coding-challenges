const input = 'mjqjpqmgbljsphdztnvjfqwrcgsmlb'
const split = input.split('')

const codeLen = 4
let startingIndex = 0
let output

while (true) {
	let slice = split.slice(startingIndex, startingIndex + codeLen)
	let dataset = new Set(slice)
	if (dataset.size == codeLen) {
		output = startingIndex + codeLen
		console.log(output);
		return false
	}
	startingIndex++
}
